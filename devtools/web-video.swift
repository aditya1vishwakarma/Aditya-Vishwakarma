// Re-encodes a screen recording for a gallery on the site, ready to upload to R2.
//
//   swift devtools/web-video.swift <in.mp4|.mov> <out.mp4> [width=828] [bitsPerSecond=3000000] [fps=30]
//
// Why this exists: an iPhone's screen recordings are HEVC (H.265), with their index at the end of the file. Safari
// plays them; many Chrome, Firefox and Android setups draw nothing, and every browser has to fetch the end of the
// file before it can show a frame. This writes H.264, which every browser plays, with the index up front, scaled
// down, at 30fps and without the sound (the galleries play videos muted). The Spatial Album Art recordings went from
// 44 MB to 7 MB with no visible loss. It uses AVFoundation, so it needs nothing installed beyond macOS.
//
// Upload under a new name rather than over an old file: Cloudflare keeps serving its cached copy of the old one.
import AVFoundation
import Foundation

let args = CommandLine.arguments
let width = args.count > 3 ? Int(args[3]) : 828
let bitrate = args.count > 4 ? Int(args[4]) : 3_000_000
let fps = args.count > 5 ? Int32(args[5]) : 30
guard (3...6).contains(args.count), let width, let bitrate, let fps else {
    FileHandle.standardError.write("usage: swift devtools/web-video.swift <in> <out.mp4> [width] [bps] [fps]\n".data(using: .utf8)!)
    exit(2)
}
let src = URL(fileURLWithPath: args[1])
let dst = URL(fileURLWithPath: args[2])
try? FileManager.default.removeItem(at: dst)

let asset = AVURLAsset(url: src)
guard let track = try await asset.loadTracks(withMediaType: .video).first else { fatalError("no video track") }
let natural = try await track.load(.naturalSize)
let duration = try await asset.load(.duration)
let scale = CGFloat(width) / natural.width
let height = Int((natural.height * scale / 2).rounded()) * 2

// Scaling and the frame rate, done by a video composition as the frames are read.
let composition = AVMutableVideoComposition()
composition.renderSize = CGSize(width: width, height: height)
composition.frameDuration = CMTime(value: 1, timescale: fps)
composition.colorPrimaries = AVVideoColorPrimaries_ITU_R_709_2
composition.colorTransferFunction = AVVideoTransferFunction_ITU_R_709_2
composition.colorYCbCrMatrix = AVVideoYCbCrMatrix_ITU_R_709_2
let instruction = AVMutableVideoCompositionInstruction()
instruction.timeRange = CMTimeRange(start: .zero, duration: duration)
let layer = AVMutableVideoCompositionLayerInstruction(assetTrack: track)
layer.setTransform(CGAffineTransform(scaleX: scale, y: scale), at: .zero)
instruction.layerInstructions = [layer]
composition.instructions = [instruction]

let reader = try AVAssetReader(asset: asset)
let output = AVAssetReaderVideoCompositionOutput(
    videoTracks: [track],
    videoSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange]
)
output.videoComposition = composition
output.alwaysCopiesSampleData = false
reader.add(output)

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
        AVVideoExpectedSourceFrameRateKey: Int(fps),
        AVVideoAllowFrameReorderingKey: true,
    ],
])
input.expectsMediaDataInRealTime = false
writer.add(input)

guard reader.startReading() else { fatalError("reader: \(String(describing: reader.error))") }
guard writer.startWriting() else { fatalError("writer: \(String(describing: writer.error))") }
writer.startSession(atSourceTime: .zero)

let queue = DispatchQueue(label: "transcode")
await withCheckedContinuation { (done: CheckedContinuation<Void, Never>) in
    input.requestMediaDataWhenReady(on: queue) {
        while input.isReadyForMoreMediaData {
            if let sample = output.copyNextSampleBuffer() {
                input.append(sample)
            } else {
                input.markAsFinished()
                writer.finishWriting { done.resume() }
                return
            }
        }
    }
}
if writer.status != .completed { fatalError("failed: \(String(describing: writer.error))") }
let bytes = (try FileManager.default.attributesOfItem(atPath: dst.path)[.size] as? Int) ?? 0
print("\(dst.lastPathComponent): \(width)x\(height) @ \(fps)fps, \(bitrate / 1000) kbps, \(String(format: "%.2f", Double(bytes) / 1_000_000)) MB")
