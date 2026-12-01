import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-50.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 50,
  "slug": "chat-rejoin",
  "title": "กลับมาเข้าห้องเดิมหลัง reconnect",
  "language": "th",
  "slideCount": 13
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
