import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-28.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 28,
  "slug": "emit-with-ack",
  "title": "client ถามแล้วรอคำตอบ",
  "language": "th",
  "slideCount": 15
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
