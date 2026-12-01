import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-27.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 27,
  "slug": "ack-return",
  "title": "ack: server ตอบด้วย return",
  "language": "th",
  "slideCount": 13
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
