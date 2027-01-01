/* Copies the results of finished full versions into the portfolio.
   Usage: node scripts/sync.js <folder with the projects> <slug> [slug...]
   Name only projects whose tests were run again from a clean copy. */
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const [from, ...slugs] = process.argv.slice(2), root = new URL('..', import.meta.url).pathname;
if (!from || !slugs.length) { console.error('usage: node scripts/sync.js <folder> <slug> [slug...]'); process.exit(2); }
const out = slugs.map(slug => {
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('bad name: ' + slug);
  const r = JSON.parse(readFileSync(join(from, slug, 'REPORT.json'), 'utf8'));
  if (r.slug !== slug || r.tests?.all_passing !== true) throw new Error(slug + ': report does not say that all tests pass');
  const dir = join(root, 'img/full', slug); rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
  const shots = r.screenshots.slice(0, 4).map((s, i) => {
    const src = `img/full/${slug}/${i + 1}.webp`, file = join(root, src);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', join(from, slug, s), '-vf', "scale='min(1280,iw)':-2,crop=iw:'min(ih,iw*2.2)':0:0", '-quality', '82', file]);
    const [w, h] = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', file], { encoding: 'utf8' }).trim().split(',').map(Number);
    return { src, w, h };
  });
  const { unit = 0, integration = 0, e2e = 0 } = r.tests;
  return { slug, tests: { unit, integration, e2e }, shots };
});
writeFileSync(join(root, 'data/builds.json'), JSON.stringify(out, null, 1) + '\n');
console.log(out.length + ' full versions written');
