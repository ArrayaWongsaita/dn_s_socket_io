import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-13.playground';

export const meta: PartMeta = {
  "course": "socketio",
  "part": 13,
  "slug": "namespaces",
  "title": "Namespaces",
  "language": "th",
  "slideCount": 35
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
