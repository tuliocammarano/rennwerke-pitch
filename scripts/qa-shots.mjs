import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const baseUrl = (process.env.PITCH_URL ?? 'http://localhost:5178').replace(/\/$/, '');
const outDir = path.join(root, 'qa-shots');

async function probeMotion(page) {
  return page.evaluate(async () => {
    const scene = document.querySelector('.scene');
    const isVisible = (el) =>
      el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true, opacityProperty: true, visibilityProperty: true });

    const loops = scene.getAnimations({ subtree: true }).filter((animation) => {
      const target = animation.effect?.target;
      if (!target || target === scene || animation.playState !== 'running') return false;
      return animation.effect.getComputedTiming().iterations === Infinity && isVisible(target);
    });
    if (loops.length) {
      return { kind: 'css', count: loops.length, headOnly: loops.every((a) => a.effect.target.closest('.head')) };
    }
    return { kind: 'css', count: 0, headOnly: false };
  });
}

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text());
});

await page.goto(`${baseUrl}/#/1/0`);
await page.waitForSelector('.progress__label');
const sceneCount = Number((await page.textContent('.progress__label')).split('/')[1].split(' ')[0]);

const shots = [];
const frozen = [];
for (let scene = 1; scene <= sceneCount; scene += 1) {
  for (let step = 0; ; step += 1) {
    await page.goto(`${baseUrl}/#/${scene}/${step}`);
    await page.reload();
    await page.waitForSelector('.scene');
    await page.waitForTimeout(150);
    const hash = await page.evaluate(() => window.location.hash);
    if (hash !== `#/${scene}/${step}`) break;
    await page.waitForTimeout(1800);
    const name = `s${String(scene).padStart(2, '0')}-step${String(step).padStart(2, '0')}.jpg`;
    await page.screenshot({ path: path.join(outDir, name), type: 'jpeg', quality: 82 });
    shots.push({ name, label: `cena ${scene} · passo ${step}` });

    const motion = await probeMotion(page);
    if (motion.count === 0 || (motion.headOnly && step > 0)) {
      frozen.push(name);
      console.log(`✗ ${name}  frozen`);
    } else {
      console.log(`✓ ${name}  loops: ${motion.count} CSS`);
    }
  }
}

await browser.close();
console.log(`\n${shots.length} screenshots in qa-shots/`);
if (frozen.length) {
  console.error(`✗ ${frozen.length} frozen step(s): ${frozen.join(', ')}`);
  process.exitCode = 1;
}
if (errors.length) {
  console.error(`✗ ${errors.length} console/page error(s): ${errors.join('; ')}`);
  process.exitCode = 1;
}
