// node tools/build.mjs [dev]  bundles src/ into game/ (and the dev pages into dev/)
import { createRequire } from 'node:module'; import { existsSync } from 'node:fs'; import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..'); const req = createRequire(existsSync(path.join(root, 'node_modules')) ? root + '/x.js' : process.env.PC_TOOLS + '/x.js');
const esbuild = req('esbuild'); const dev = process.argv.includes('dev');
const three = req.resolve('three').replace(/three\.cjs$/, 'three.module.js');
const base = { bundle: true, format: 'esm', target: 'es2022', alias: { three }, logLevel: 'error', loader: { '.glsl': 'text' }, legalComments: 'none' };
for (const d of ['view', 'strip', 'port']) if (existsSync(`${root}/src/dev-${d}.js`)) await esbuild.build({ ...base, entryPoints: [`${root}/src/dev-${d}.js`], outfile: `${root}/dev/${d}.js` });
if (!dev && existsSync(root + '/src/main.js')) await esbuild.build({ ...base, entryPoints: [root + '/src/main.js'], outfile: root + '/game/parcombat.js', minify: true });
