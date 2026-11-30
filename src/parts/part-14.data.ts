import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-14.playground';

export const meta: PartMeta = {
  "course": "socketio",
  "part": 14,
  "slug": "handshake-auth",
  "title": "ระบุตัวตนตอน handshake",
  "language": "th",
  "slideCount": 38
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
