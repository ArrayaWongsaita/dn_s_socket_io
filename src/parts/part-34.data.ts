import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-34.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 34,
  "slug": "server-emit",
  "title": "server ส่งหาทุกคน",
  "language": "th",
  "slideCount": 11
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};

export const outputs: Record<string, Block> = { ...playgroundOutputs };
