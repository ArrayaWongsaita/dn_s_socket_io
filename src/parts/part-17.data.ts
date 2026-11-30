import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-17.playground';

export const meta: PartMeta = {
  "course": "socketio",
  "part": 17,
  "slug": "members-reconnect",
  "title": "สมาชิกในห้องและการกลับมา",
  "language": "th",
  "slideCount": 43
};

// Code the slides show, with its real output: name -> listing, name -> output.
export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
