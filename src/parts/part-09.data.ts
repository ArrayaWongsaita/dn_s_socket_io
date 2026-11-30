import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-09.playground';

export const meta: PartMeta = {
  "course": "socketio",
  "part": 9,
  "slug": "acknowledgement",
  "title": "Acknowledgement",
  "language": "th",
  "slideCount": 37
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
