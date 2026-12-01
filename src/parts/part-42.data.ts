import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-42.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 42,
  "slug": "socket-data",
  "title": "socket.data และ connect_error",
  "language": "th",
  "slideCount": 15
};

export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
