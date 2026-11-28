const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const dependencies = path.join(process.env.USERPROFILE, '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules');
const { chromium } = require(path.join(dependencies, 'playwright'));
const sharp = require(path.join(dependencies, 'sharp'));
const design = require('./system.cjs');
const { colors, icons, screens, system } = design;
const workspace = path.resolve(__dirname, '..');
const output = path.join(workspace, 'MARtech Design');
const assetsDir = path.join(output, 'Assets');
const temp = path.join(__dirname, 'render');

const photoNames = { hero: 'villa-dusk.jpg', engineering: 'engineering-concept.jpg' };
const genFolder = path.join(process.env.USERPROFILE, '.codex/generated_images/01a21fad-a115-7f91-b895-6d26a54dbebb');
const photos = {
  hero: path.join(genFolder, 'exec-6175c387-4e77-4a2d-a447-4bc602077199.png'),
  engineering: path.join(genFolder, 'exec-f281eb27-f5cc-4c3b-a930-5f987e6efdcd.png'),
};
const paths = {};

async function prepareAssets() {
  await Promise.all([fs.mkdir(temp, { recursive: true }), fs.mkdir(assetsDir, { recursive: true })]);
  const logoSource = path.join(process.env.USERPROFILE, 'Downloads/MAR without bg.svg');
  await fs.copyFile(logoSource, path.join(assetsDir, 'MAR.tech.svg'));
  const originalLogo = await sharp(logoSource, { density: 120 }).ensureAlpha().png().toBuffer();
  const logo = await sharp(originalLogo).trim({ threshold: 7 }).resize({ width: 1024 }).ensureAlpha().png().toBuffer();
  const { data, info } = await sharp(logo).raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    if (data[i] < 125 && data[i + 2] >= data[i] - 14) {
      data[i] = 246;
      data[i + 1] = 242;
      data[i + 2] = 235;
    }
  }
  const inverse = await sharp(data, { raw: info }).png().toBuffer();
  paths.logo = path.join(temp, 'logo.png');
  paths.logoInverse = path.join(temp, 'logo-inverse.png');
  await Promise.all([
    fs.writeFile(paths.logo, logo), fs.writeFile(paths.logoInverse, inverse),
    ...Object.entries(photos).map(async ([key, source]) => {
      paths[key] = path.join(assetsDir, photoNames[key]);
      await sharp(source).resize({ width: 1536, withoutEnlargement: true }).jpeg({ quality: 90, mozjpeg: true }).toFile(paths[key]);
    }),
  ]);
  const walk = async (node) => {
    if (node.kind === 'image' && photos[node.asset]) {
      const key = `${node.asset}-${node.w}x${node.h}`;
      if (!paths[key]) {
        paths[key] = path.join(temp, `${key}.jpg`);
        await sharp(paths[node.asset]).resize({ width: Math.round(node.w * 1.5), height: Math.round(node.h * 1.5), fit: 'cover' })
          .jpeg({ quality: 90, mozjpeg: true }).toFile(paths[key]);
      }
      node.asset = key;
    }
    for (const child of node.children || []) await walk(child);
  };
  for (const screen of screens) await walk(screen);
  return paths;
}

const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fontUrl = (name) => pathToFileURL(path.join(__dirname, 'fonts', name)).href;
const grad = (gradient) => `linear-gradient(${gradient.angle}deg,${gradient.stops.map(([p, tone, a]) => {
  const n = parseInt(colors[tone].slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a}) ${p * 100}%`;
}).join(',')})`;

function draw(node, origin = false) {
  const pos = `left:${origin ? 0 : node.x}px;top:${origin ? 0 : node.y}px;width:${node.w}px;`;
  const css = pos + (node.h === undefined ? '' : `height:${node.h}px;`) +
    (node.fill ? `background-color:${colors[node.fill]};` : '') +
    (node.gradient ? `background-image:${grad(node.gradient)};` : '') +
    (node.radius ? `border-radius:${node.radius}px;` : '') +
    (node.stroke ? `box-shadow:inset 0 0 0 ${node.strokeWidth || 1}px ${colors[node.stroke]};` : '') +
    (node.clip ? 'overflow:hidden;' : '');
  const label = escape(node.name);
  if (node.kind === 'text') {
    const font = node.style.startsWith('Mono') ? 'Plex Mono' : 'Cairo';
    return `<div class="layer copy" dir="${node.latin ? 'ltr' : 'rtl'}" data-layer="${label}" style="${css}color:${colors[node.tone]};font:${node.weight} ${node.size}px/${node.line}px '${font}';text-align:${node.align || 'right'}">${escape(node.value)}</div>`;
  }
  if (node.kind === 'icon') {
    return `<div class="layer" data-layer="${label}" style="${css}"><svg viewBox="0 0 24 24" fill="none" width="100%" height="100%" stroke="${colors[node.tone]}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[node.symbol]}</svg></div>`;
  }
  if (node.kind === 'image') {
    return `<img class="layer" data-layer="${label}" style="${css}object-fit:${node.contain ? 'contain' : 'cover'}" src="${pathToFileURL(paths[node.asset]).href}" alt="${label}">`;
  }
  return `<div class="layer" data-layer="${label}" style="${css}">${(node.children || []).map((child) => draw(child)).join('')}</div>`;
}

const doc = (width, height, body) => `<!doctype html><html lang="ar"><head><meta charset="utf-8"><style>
@font-face{font-family:'Cairo';font-style:normal;font-weight:200 1000;src:url('${fontUrl('Cairo.ttf')}')}
@font-face{font-family:'Plex Mono';font-style:normal;font-weight:500;src:url('${fontUrl('mono-Medium.ttf')}')}
*{box-sizing:border-box}html,body{margin:0;width:${width}px;height:${height}px;overflow:hidden;print-color-adjust:exact;-webkit-print-color-adjust:exact}
.layer{position:absolute}.copy{white-space:pre-wrap;unicode-bidi:plaintext}
@page{size:${width}px ${height}px;margin:0}
</style></head><body>${body}</body></html>`;

function crop(screen, start, end) {
  const height = end - start;
  return `<div style="position:absolute;width:${screen.w}px;height:${height}px;overflow:hidden"><div style="position:absolute;top:${-start}px">${draw(screen, true)}</div></div>`;
}

function cover() {
  const art = pathToFileURL(paths.hero).href;
  const logotype = pathToFileURL(paths.logoInverse).href;
  const desktop = crop(screens[0], 0, 728);
  const mobile = crop(screens[2], 0, 803);
  return `<div style="position:absolute;inset:0;background:${colors.deep}">
    <div style="position:absolute;inset:0;background:linear-gradient(90deg,#0C162400,#0C1624AA 62%,#0C1624),url('${art}') center 53%/cover;opacity:.27"></div>
    <div style="position:absolute;right:86px;top:73px;width:370px;text-align:right;direction:rtl;font-family:'Cairo';color:white">
      <img src="${logotype}" style="width:210px;height:auto;margin-bottom:109px" alt="MAR.tech">
      <div style="color:${colors.brass};font-size:18px;font-weight:500;margin-bottom:26px">تصميم للمراجعة</div>
      <div style="font-size:60px;line-height:1.25;font-weight:600">صفحة MAR.tech<br>التعريفية</div>
      <div style="font-size:20px;line-height:1.75;color:${colors.soft};margin-top:31px">تصميم عربي لخدمات المنزل الذكي، مع واجهات متجاوبة ونظام تصميم موحّد.</div>
    </div>
    <div style="position:absolute;left:69px;top:175px;width:756px;height:390px;overflow:hidden;border-radius:13px;outline:1px solid #FFFFFF36;box-shadow:0 30px 64px #0009">
      <div style="position:absolute;transform:scale(.525);transform-origin:top left">${desktop}</div>
    </div>
    <div style="position:absolute;left:689px;top:395px;width:178px;height:365px;overflow:hidden;border:5px solid ${colors.nightSurface};border-radius:22px;box-shadow:0 24px 55px #0009">
      <div style="position:absolute;transform:scale(.432);transform-origin:top left">${mobile}</div>
    </div>
    <div style="position:absolute;bottom:64px;right:86px;left:86px;padding-top:17px;border-top:1px solid #FFFFFF2D;color:${colors.soft};font:500 13px/1.4 'Plex Mono'">MAR.TECH &nbsp; / &nbsp; LANDING PAGE &nbsp; / &nbsp; DESIGN REVIEW</div>
  </div>`;
}

function responsiveReview() {
  const views = [
    { screen: screens[0], x: 61, y: 230, scale: .39, title: 'Desktop · 1440 px', height: 970 },
    { screen: screens[1], x: 660, y: 230, scale: .53, title: 'Tablet · 834 px', height: 1002 },
    { screen: screens[2], x: 1142, y: 230, scale: .60, title: 'Mobile · 390 px', height: 1060 },
  ];
  return `<div style="position:absolute;inset:0;background:${colors.paper};color:${colors.ink}">
    <div style="position:absolute;right:62px;top:51px;left:62px;text-align:right;direction:rtl;font-family:Cairo">
      <div style="font-size:44px;line-height:1.4;font-weight:600">الواجهة على المقاسات الثلاثة</div>
      <div style="font-size:19px;line-height:1.7;color:${colors.muted};margin-top:12px">نفس المحتوى والهوية البصرية، بتوزيع يناسب كل شاشة.</div>
    </div>
    ${views.map(({ screen, x, y, scale, title, height }) => `<div style="position:absolute;left:${x}px;top:${y - 38}px;font:500 13px/20px 'Plex Mono';color:${colors.muted}">${title}</div>
      <div style="position:absolute;left:${x}px;top:${y}px;width:${screen.w * scale}px;height:${height * scale}px;overflow:hidden;border-radius:10px;outline:1px solid ${colors.line};box-shadow:0 18px 28px #17263B12">
        <div style="position:absolute;transform:scale(${scale});transform-origin:top left">${crop(screen, 0, height)}</div>
      </div>`).join('')}
    <div style="position:absolute;bottom:51px;right:62px;left:62px;border-top:1px solid ${colors.line};padding-top:16px;font:500 12px/1.4 'Plex Mono';color:${colors.muted}">MAR.TECH &nbsp; / &nbsp; RESPONSIVE LAYOUTS</div>
  </div>`;
}

async function openDoc(page, filename, width, height, markup) {
  const fullPath = path.join(temp, `${filename}.html`);
  await fs.writeFile(fullPath, doc(width, height, markup));
  await page.setViewportSize({ width, height: Math.min(height, 2000) });
  await page.goto(pathToFileURL(fullPath).href);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((img) => img.decode()));
  });
  const fonts = await page.evaluate(() => [...document.fonts].filter((font) => font.status === 'loaded').map((font) => font.family));
  if (!fonts.includes('Cairo')) throw new Error(`Arabic font failed to load for ${filename}`);
}

async function inspectBounds(page, filename) {
  const issues = await page.evaluate(() => [...document.querySelectorAll('.copy')].flatMap((node) => {
    const layer = node.parentElement;
    const a = node.getBoundingClientRect();
    const b = layer.getBoundingClientRect();
    const actual = document.createRange();
    actual.selectNodeContents(node);
    const glyphs = actual.getBoundingClientRect();
    const errors = [];
    if (a.bottom > b.bottom + 1) errors.push(`vertical overflow: ${Math.round(a.bottom - b.bottom)} px`);
    if (glyphs.left < a.left - 2 || glyphs.right > a.right + 2) errors.push('horizontal text overflow');
    return errors.map((error) => `${layer.dataset.layer} / ${node.dataset.layer}: ${error}`);
  }));
  return issues.map((issue) => `${filename}: ${issue}`);
}

async function render() {
  await prepareAssets();
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--allow-file-access-from-files', '--disable-dev-shm-usage'] });
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  const issues = [];
  try {
    await openDoc(page, 'cover', 1440, 900, cover());
    await page.screenshot({ path: path.join(output, 'MARtech Design Preview.png') });
    await page.pdf({ path: path.join(temp, '01-cover.pdf'), printBackground: true, preferCSSPageSize: true });
    for (const [i, screen] of screens.entries()) {
      const name = ['Desktop', 'Tablet', 'Mobile'][i];
      await openDoc(page, name, screen.w, screen.h, draw(screen, true));
      issues.push(...await inspectBounds(page, name));
      await page.setViewportSize({ width: screen.w, height: screen.h });
      await page.screenshot({ path: path.join(output, `MARtech ${name}.png`) });
    }
    const desktop = screens[0];
    const ranges = [[0, 2], [2, 4], [4, 6], [6, 8], [8, 10]];
    for (const [i, [from, to]] of ranges.entries()) {
      const start = desktop.children[from].y;
      const end = to < desktop.children.length ? desktop.children[to].y : desktop.h;
      const filename = `0${i + 2}-landing`;
      await openDoc(page, filename, desktop.w, end - start, crop(desktop, start, end));
      await page.pdf({ path: path.join(temp, `${filename}.pdf`), printBackground: true, preferCSSPageSize: true });
    }
    await openDoc(page, '07-responsive', 1440, 970, responsiveReview());
    await page.pdf({ path: path.join(temp, '07-responsive.pdf'), printBackground: true, preferCSSPageSize: true });
    for (const [i, board] of system.entries()) {
      const filename = `${String(i + 8).padStart(2, '0')}-system`;
      await openDoc(page, filename, board.w, board.h, draw(board, true));
      issues.push(...await inspectBounds(page, board.name));
      await page.screenshot({ path: path.join(temp, `${filename}.png`), fullPage: true });
      await page.pdf({ path: path.join(temp, `${filename}.pdf`), printBackground: true, preferCSSPageSize: true });
    }
    const bundle = { ...design, paths, menu: design.menuPanel(), success: [design.successPanel(480), design.successPanel(350)] };
    await fs.writeFile(path.join(temp, 'design.json'), JSON.stringify(bundle));
  } finally {
    await browser.close();
  }
  if (issues.length) console.log(issues.join('\n'));
  console.log(`Rendered ${screens.length} screens, ${system.length} system boards, and 10 PDF pages.`);
}

render().catch((error) => { console.error(error); process.exitCode = 1; });
