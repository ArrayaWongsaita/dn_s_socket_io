import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-18.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 18,
  "slug": "server-disconnect",
  "title": "ให้ server ตัดสาย",
  "language": "th",
  "slideCount": 14
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
