import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-05.playground';

export const meta: PartMeta = {
  "course": "socketio",
  "part": 5,
  "slug": "connect-disconnect",
  "title": "เชื่อมต่อ ตัดการเชื่อมต่อ และ reconnect",
  "language": "th",
  "slideCount": 51
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
