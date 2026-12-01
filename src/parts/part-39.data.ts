import type { Block, Listing, PartMeta } from '../components/types';
import { playgroundListings, playgroundOutputs } from './part-39.playground';

export const meta: PartMeta = {
  "course": "socketio-50",
  "part": 39,
  "slug": "namespace-option",
  "title": "แยกช่องด้วย namespace",
  "language": "th",
  "slideCount": 13
};

export const listings: Record<string, Listing> = { ...playgroundListings };
export const outputs: Record<string, Block> = { ...playgroundOutputs };
