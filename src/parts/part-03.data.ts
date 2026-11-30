import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-03.playground';

export const meta: PartMeta = {
  "course": "socketio",
  "part": 3,
  "slug": "raw-ws-limits",
  "title": "ข้อจำกัดของ WebSocket ดิบ",
  "language": "th",
  "slideCount": 80
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
