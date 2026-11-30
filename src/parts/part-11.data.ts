import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-11.playground';

export const meta: PartMeta = {
  "course": "socketio",
  "part": 11,
  "slug": "broadcast",
  "title": "ทุกคน / ทุกคนยกเว้นฉัน",
  "language": "th",
  "slideCount": 32
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
