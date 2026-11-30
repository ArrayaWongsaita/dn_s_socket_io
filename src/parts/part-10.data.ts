import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-10.playground';

export const meta: PartMeta = {
  "course": "socketio",
  "part": 10,
  "slug": "validation-errors",
  "title": "ข้อมูลผิดและ error",
  "language": "th",
  "slideCount": 41
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
