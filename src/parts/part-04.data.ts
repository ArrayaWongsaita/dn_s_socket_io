import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-04.playground';

export const meta: PartMeta = {
  "course": "socketio",
  "part": 4,
  "slug": "what-is-socketio",
  "title": "Socket.IO คืออะไร",
  "language": "th",
  "slideCount": 100
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
