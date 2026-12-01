import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-26.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 26,
  "slug": "socket-on",
  "title": "client ฟัง event ด้วย socket.on",
  "language": "th",
  "slideCount": 13
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
