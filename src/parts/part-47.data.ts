import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-47.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 47,
  "slug": "chat-history-page",
  "title": "ประวัติรวมกับข้อความสด",
  "language": "th",
  "slideCount": 13
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
