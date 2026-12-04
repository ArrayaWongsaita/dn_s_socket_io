import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-33.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 33,
  "slug": "ack-or-error",
  "title": "client รอทั้ง ack และ error",
  "language": "th",
  "slideCount": 12
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
