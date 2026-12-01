import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-16.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 16,
  "slug": "handle-disconnect",
  "title": "server รู้ว่าใครออก",
  "language": "th",
  "slideCount": 15
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
