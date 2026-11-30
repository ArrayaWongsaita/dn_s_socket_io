import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-08.playground';

export const meta: PartMeta = {
  "course": "socketio",
  "part": 8,
  "slug": "server-to-client",
  "title": "Server ส่งหา Client",
  "language": "th",
  "slideCount": 40
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
