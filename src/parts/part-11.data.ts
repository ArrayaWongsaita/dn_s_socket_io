import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-11.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 11,
  "slug": "subscribe-message",
  "title": "รับ event ด้วย @SubscribeMessage",
  "language": "th",
  "slideCount": 13
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
