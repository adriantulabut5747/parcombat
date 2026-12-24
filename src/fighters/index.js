import { withBake, applyTune } from './kit.js';
import tune from '../gen/tune.json';
import gen from '../gen/hits.json';
import kalpe from './kalpe.js';
import shade from './shade.js';
import mae from './mae.js';
import bourbon from './bourbon.js';
import emman from './emman.js';
import ken from './ken.js';
import harry from './harry.js';
import william from './william.js';
import calli from './calli.js';
import sniper from './sniper.js';
import henry from './henry.js';
export const ALL = { kalpe, shade, mae, bourbon, emman, ken, harry, william, calli, sniper, henry };
for (const k in ALL) if (gen[k]) { withBake(ALL[k], gen[k]); applyTune(ALL[k], tune[k]); }
// only finished fighters are offered
export const ORDER = ['kalpe', 'shade', 'mae', 'bourbon', 'emman', 'ken', 'harry', 'william', 'calli', 'sniper', 'henry'].filter((k) => ALL[k]);
