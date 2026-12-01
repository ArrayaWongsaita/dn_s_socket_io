import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-44.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 44,
  "slug": "chat-send",
  "title": "ส่งข้อความเข้าห้อง",
  "language": "th",
  "slideCount": 14
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
