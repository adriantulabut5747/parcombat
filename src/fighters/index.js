import { withBake } from './kit.js';
import gen from '../gen/hits.json';
import kalpe from './kalpe.js';
import shade from './shade.js';
export const ALL = { kalpe, shade };
for (const k in ALL) if (gen[k]) withBake(ALL[k], gen[k]);
export const ORDER = Object.keys(ALL);
