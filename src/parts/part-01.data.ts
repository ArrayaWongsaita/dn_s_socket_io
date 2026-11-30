import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-01.playground';

export const meta: PartMeta = {
  "course": "",
  "part": 1,
  "slug": "http-polling",
  "title": "HTTP กับ polling",
  "language": "th",
  "slideCount": 80
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
