import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-43.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 43,
  "slug": "room-join",
  "title": "เข้าห้องแชทพร้อม ack",
  "language": "th",
  "slideCount": 14
};

export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
