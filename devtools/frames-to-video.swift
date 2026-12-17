// Encodes a folder of frames (from devtools/card-loop.mjs) as a short H.264 loop, ready to upload to R2.
//
//   swift devtools/frames-to-video.swift <frames-folder> <out.mp4> [width=300] [bitsPerSecond=900000] [fps=30]
//
// The frames are taken in name order, one each 1/fps, and scaled to `width` (the height kept in proportion, to an
// even number). Written as web-video.swift writes: H.264, which every browser plays, BT.709, the index up front so a
// browser can start it before it has the whole file, and no sound. It uses AVFoundation, so it needs nothing
// installed beyond macOS.
//
// Upload under a new name rather than over an old file: Cloudflare keeps serving its cached copy of the old one.
import AVFoundation
import AppKit
import Foundation

let args = CommandLine.arguments
let width = args.count > 3 ? Int(args[3]) : 300
let bitrate = args.count > 4 ? Int(args[4]) : 900_000
let fps = args.count > 5 ? Int32(args[5]) : 30
guard (3...6).contains(args.count), let width, let bitrate, let fps, width % 2 == 0 else {
    FileHandle.standardError.write("usage: swift devtools/frames-to-video.swift <frames-folder> <out.mp4> [even width] [bps] [fps]\n".data(using: .utf8)!)
    exit(2)
}
let folder = URL(fileURLWithPath: args[1])
let dst = URL(fileURLWithPath: args[2])
try? FileManager.default.removeItem(at: dst)

let names = try FileManager.default.contentsOfDirectory(atPath: folder.path)
    .filter { ["jpg", "jpeg", "png"].contains(($0 as NSString).pathExtension.lowercased()) }
    .sorted()
guard let first = names.first, let firstImage = NSImage(contentsOf: folder.appendingPathComponent(first)),
      let firstCG = firstImage.cgImage(forProposedRect: nil, context: nil, hints: nil) else { fatalError("no frames in \(folder.path)") }
let height = Int((Double(firstCG.height) * Double(width) / Double(firstCG.width) / 2).rounded()) * 2

let writer = try AVAssetWriter(outputURL: dst, fileType: .mp4)
writer.shouldOptimizeForNetworkUse = true
let input = AVAssetWriterInput(mediaType: .video, outputSettings: [
    AVVideoCodecKey: AVVideoCodecType.h264,
    AVVideoWidthKey: width,
    AVVideoHeightKey: height,
    AVVideoColorPropertiesKey: [
        AVVideoColorPrimariesKey: AVVideoColorPrimaries_ITU_R_709_2,
        AVVideoTransferFunctionKey: AVVideoTransferFunction_ITU_R_709_2,
        AVVideoYCbCrMatrixKey: AVVideoYCbCrMatrix_ITU_R_709_2,
    ],
    AVVideoCompressionPropertiesKey: [
        AVVideoAverageBitRateKey: bitrate,
        AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
        AVVideoMaxKeyFrameIntervalKey: Int(fps) * 2,
    ],
])
input.expectsMediaDataInRealTime = false
let adaptor = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: input, sourcePixelBufferAttributes: [
    kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
    kCVPixelBufferWidthKey as String: width,
    kCVPixelBufferHeightKey as String: height,
])
writer.add(input)
writer.startWriting()
writer.startSession(atSourceTime: .zero)

for (i, name) in names.enumerated() {
    guard let image = NSImage(contentsOf: folder.appendingPathComponent(name)),
          let cg = image.cgImage(forProposedRect: nil, context: nil, hints: nil) else { fatalError("can't read \(name)") }
    var buffer: CVPixelBuffer?
    CVPixelBufferPoolCreatePixelBuffer(nil, adaptor.pixelBufferPool!, &buffer)
    guard let buffer else { fatalError("no pixel buffer") }
    CVPixelBufferLockBaseAddress(buffer, [])
    let context = CGContext(
        data: CVPixelBufferGetBaseAddress(buffer), width: width, height: height, bitsPerComponent: 8,
        bytesPerRow: CVPixelBufferGetBytesPerRow(buffer), space: CGColorSpace(name: CGColorSpace.sRGB)!,
        bitmapInfo: CGImageAlphaInfo.premultipliedFirst.rawValue | CGBitmapInfo.byteOrder32Little.rawValue
    )!
    context.interpolationQuality = .high
    context.draw(cg, in: CGRect(x: 0, y: 0, width: width, height: height))
    CVPixelBufferUnlockBaseAddress(buffer, [])
    while !input.isReadyForMoreMediaData { usleep(2000) }
    adaptor.append(buffer, withPresentationTime: CMTime(value: CMTimeValue(i), timescale: fps))
}
input.markAsFinished()
let done = DispatchSemaphore(value: 0)
writer.finishWriting { done.signal() }
done.wait()
guard writer.status == .completed else { fatalError("writing failed: \(String(describing: writer.error))") }
let bytes = (try FileManager.default.attributesOfItem(atPath: dst.path)[.size] as? Int) ?? 0
print("\(dst.lastPathComponent): \(names.count) frames, \(width)×\(height), \(String(format: "%.1f", Double(names.count) / Double(fps)))s, \(bytes / 1024) KB")
