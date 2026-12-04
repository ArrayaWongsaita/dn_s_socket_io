import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-15.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 15,
  "slug": "handle-connection",
  "title": "server รู้ว่าใครเข้า",
  "language": "th",
  "slideCount": 15
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
