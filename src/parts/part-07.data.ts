import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-07.playground';

export const meta: PartMeta = {
  "course": "socketio",
  "part": 7,
  "slug": "client-to-server",
  "title": "Client ส่งหา Server",
  "language": "th",
  "slideCount": 37
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
