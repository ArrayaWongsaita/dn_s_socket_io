import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-02.playground';

export const meta: PartMeta = {
  "course": "socketio",
  "part": 2,
  "slug": "raw-websocket",
  "title": "WebSocket ดิบ",
  "language": "th",
  "slideCount": 71
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
