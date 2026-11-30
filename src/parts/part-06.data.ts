import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-06.playground';

export const meta: PartMeta = {
  "course": "socketio",
  "part": 6,
  "slug": "socket-in-react",
  "title": "Socket ใน React",
  "language": "th",
  "slideCount": 32
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
