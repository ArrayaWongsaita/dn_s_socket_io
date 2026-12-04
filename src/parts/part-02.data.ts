import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-02.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 2,
  "slug": "polling",
  "title": "Polling: ถามซ้ำทุก N วินาที",
  "language": "th",
  "slideCount": 22
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
