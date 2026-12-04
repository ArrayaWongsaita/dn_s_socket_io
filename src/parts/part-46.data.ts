import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-46.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 46,
  "slug": "chat-save",
  "title": "บันทึกข้อความลงฐานข้อมูล",
  "language": "th",
  "slideCount": 17
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = {
  ...playgroundListings,
};
export const outputs: Record<string, Block> = { ...playgroundOutputs };
