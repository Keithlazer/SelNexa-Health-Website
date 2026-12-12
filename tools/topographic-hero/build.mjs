// Builds /js/vendor/topographic-flow.js from entry.ts:
//   REACTDROPS_TOPO_DIR=<Platform repo>/frontend/src/vendor/reactdrops/topographic-flow node tools/topographic-hero/build.mjs
// Default: a Platform checkout next to this repository (../SelNexa-Health-Platform).
import { build } from 'esbuild';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const engine =
  process.env.REACTDROPS_TOPO_DIR ??
  path.join(here, '..', '..', '..', 'SelNexa-Health-Platform', 'frontend', 'src', 'vendor', 'reactdrops', 'topographic-flow');
if (!existsSync(path.join(engine, 'topographic-renderer.ts'))) {
  console.error(`Topographic Flow source not found at ${engine}. Set REACTDROPS_TOPO_DIR.`);
  process.exit(1);
}
await build({
  alias: { 'reactdrops-topographic': engine },
  entryPoints: [path.join(here, 'entry.ts')],
  outfile: path.join(here, '..', '..', 'js', 'vendor', 'topographic-flow.js'),
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2020'],
  legalComments: 'eof',
  banner: { js: '/* SelNexa home hero contours. Engine: ReactDrops Topographic Flow, ReactDrops Component License 1.0 (tools/topographic-hero/vendor/LICENSE). */' },
});
