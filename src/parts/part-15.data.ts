import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-15.playground';

export const meta: PartMeta = {
  "course": "socketio",
  "part": 15,
  "slug": "chat-rooms",
  "title": "ห้องแชท",
  "language": "th",
  "slideCount": 42
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
