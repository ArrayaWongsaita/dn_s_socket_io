import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-17.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 17,
  "slug": "disconnect-reason",
  "title": "client เห็นว่าสายหลุดเพราะอะไร",
  "language": "th",
  "slideCount": 12
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
