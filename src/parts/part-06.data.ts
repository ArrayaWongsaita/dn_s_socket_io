import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-06.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 6,
  "slug": "ws-json",
  "title": "ข้อความในสายเป็นแค่ string",
  "language": "th",
  "slideCount": 16
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
