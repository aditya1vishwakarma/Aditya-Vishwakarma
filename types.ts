
export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  imageUrl: string;
  date: string;
  role: string;
  tools?: string[]; // What it was made with, one to a line in the piece's details
  path: string; // Added to match Blog structure
  isRedirect?: boolean; // Card that links elsewhere on the site, not a project itself
  isSelected?: boolean; // Listed under Selected Works on /works
  // A selected work in a room (`SelectedCard` in components/Home/sections.tsx). Places in its picture are shares of
  // the picture's width and height; devtools/work-fields.mjs reads them, and `field`, off the picture.
  // - `field`: the background its picture was made on: the frame's colour while the picture loads.
  // - `art`: where what's pictured is (left, top, right, foot). The picture's drawn larger than its frame so this
  //   fills it, but for a margin.
  // - `live`: a recording of the work, a muted H.264 loop (devtools/card-loop.mjs, frames-to-video.swift,
  //   web-video.swift), and the phone's screen in the picture it plays in (left, top, width, height). Pointed at, that
  //   phone plays it, in place, starting on the screen the picture shows.
  // - `facts`: what it is, where it lives, and the part I played, in that order, in a line under its name.
  field?: string;
  art?: [number, number, number, number];
  live?: { src: string; screen: [number, number, number, number] };
  facts?: string[];
  // An un-selected work's card in a room (`UnselectedCard` in components/Home/sections.tsx): its own colour, and on it
  // the work in its own shape.
  // - `field`: the card's colour, or a CSS gradient.
  // - `phones`: a phone's screen each, left to right: a still of the recording's first frame, and the recording, a
  //   muted H.264 loop that starts on that frame (pointed at, they play together).
  // - `window`: a Mac's window, its picture cut to the window's edges (1440 by 1024).
  preview?: {
    field: string;
    phones?: { still: string; loop?: string; alt: string }[];
    window?: { src: string; alt: string };
  };
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  category: string;
  tools?: string[]; // What it was made with, one to a line in the post's details
  path: string;
  content: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface MoodBoardItem {
  id: string;
  title: string;
  imageUrl: string;
  tags: string[];
  description: string;
  link?: string;
  orientation?: 'landscape' | 'portrait';
  cols?: number;
}
