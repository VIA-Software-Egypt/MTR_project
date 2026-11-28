const page = await figma.getNodeByIdAsync(input.pageId);
await figma.setCurrentPageAsync(page);
const tone = Object.fromEntries(Object.entries(input.tokens.tones).map(([k, id]) => [k, $fig.getVar(id)]));
const radius = Object.fromEntries(Object.entries(input.tokens.radii).map(([k, id]) => [k, $fig.getVar(id)]));
const space = Object.fromEntries(Object.entries(input.tokens.sizes).map(([k, id]) => [k, $fig.getVar(id)]));
const styles = Object.fromEntries(Object.entries(input.tokens.styles).map(([k, id]) => [k, $fig.getStyle(id)]));
const images = {};
for (const [key, id] of Object.entries(input.assets || {})) {
  const asset = await figma.getNodeByIdAsync(id);
  const paint = asset.fills.find((fill) => fill.type === 'IMAGE');
  if (!paint) throw new Error('Image pending: ' + key);
  images[key] = paint.imageHash;
}

const rgb = (key) => {
  const n = parseInt(input.colors[key].slice(1), 16);
  return { r: (n >> 16) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
};
const solid = (key) => ({ type: 'SOLID', color: tone[key] });
const paint = (key) => key ? [solid(key)] : [];
const svg = (symbol, size, color) => '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="'+input.colors[color]+'" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+input.icons[symbol]+'</svg>';
const iconTints = [];
const actionNodes = [];
const anchors = {};
const built = [];

function decorate(node, spec) {
  if (spec.id) anchors[spec.id] = node;
  if (spec.action) actionNodes.push({ action: spec.action, node });
  return node;
}

function frameOptions(spec) {
  return { name: spec.name, x: spec.x, y: spec.y, width: spec.w, height: spec.h,
    fills: paint(spec.fill), clipsContent: Boolean(spec.clip),
    ...(spec.radius ? { cornerRadius: radius[spec.radius] || spec.radius } : {}),
    ...(spec.stroke ? { strokes: paint(spec.stroke), strokeWeight: spec.strokeWidth || 1, strokeAlign: 'INSIDE' } : {}),
    ...(spec.constraints ? { constraints: spec.constraints } : {}),
  };
}

function inkGlyph(spec) {
  const iconId = input.iconIds?.[spec.symbol];
  if (!iconId) return $fig.svg(svg(spec.symbol, spec.w, spec.tone), { name: spec.name, x: spec.x, y: spec.y, width: spec.w, height: spec.h,
    ...(spec.constraints ? { constraints: spec.constraints } : {}) });
  const node = $fig.instance(iconId, { name: spec.name, x: spec.x, y: spec.y,
    ...(spec.constraints ? { constraints: spec.constraints } : {}) });
  iconTints.push({ node, spec });
  return node;
}

function matchingComponent(spec) {
  const ids = input.masters || {};
  const children = spec.children || [];
  if (spec.name.startsWith('Button /')) {
    const [, variant, state] = spec.name.split(' / ');
    const key = `button-${variant}-${state}-${children[1] ? 'icon' : 'plain'}`;
    return ids[key] ? { id: ids[key], props: { Label: children[0].value }, iconSymbol: children[1]?.symbol } : null;
  }
  if (spec.name.startsWith('Field /')) {
    const [, role, state] = spec.name.split(' / ');
    const key = `field-${role === 'select' ? 'select' : 'text'}-${state}`;
    return ids[key] ? { id: ids[key], props: { Label: children[0].value, Placeholder: children[2].value } } : null;
  }
  if (spec.name.startsWith('Solution /')) {
    const key = spec.h < 157 ? 'solution-Compact' : 'solution-Regular';
    return ids[key] ? { id: ids[key], props: { Title: children[2].value, Description: children[3].value }, iconSymbol: children[1].symbol } : null;
  }
  if (spec.name.startsWith('FAQ /')) {
    const key = `faq-${children[0].style === 'Label / 17' ? 'Compact' : 'Regular'}-${spec.open ? 'Expanded' : 'Collapsed'}`;
    return ids[key] ? { id: ids[key], props: { Question: children[0].value, Answer: children[3]?.value || input.answers?.[children[0].value] || '' } } : null;
  }
  if (spec.name.startsWith('Technology /')) {
    const key = spec.h > 160 ? 'tech-Compact' : 'tech-Regular';
    return ids[key] ? { id: ids[key], props: { Category: children[0].value, Name: children[1].value, Description: children[2].value } } : null;
  }
  if (spec.name.startsWith('Step ')) {
    const key = spec.h < 140 ? 'step-Compact' : 'step-Regular';
    return ids[key] ? { id: ids[key], props: { Number: children[2].value, Title: children[3].value, Description: children[4].value } } : null;
  }
  return null;
}

const overrides = [];
const rectOptions = (spec) => {
  const { clipsContent, ...options } = frameOptions(spec);
  return options;
};

function build(spec, master = false) {
  let node;
  if (spec.kind === 'text') {
    const settings = { name: spec.layerName || spec.name, x: spec.x, y: spec.y, width: spec.w, textAutoResize: 'HEIGHT',
      characters: spec.value, textStyle: styles[spec.style],
      textAlignHorizontal: (spec.align || 'right').toUpperCase(), fills: paint(spec.tone),
      ...(spec.visible === false ? { visible: false } : {}),
      ...(spec.constraints ? { constraints: spec.constraints } : {}) };
    node = $fig.text(settings);
    if (spec.prop) node.textProp(spec.prop);
    if (spec.action) {
      node.set({ x: 0, y: 0 });
      node = $fig.frame({ name: spec.name, x: spec.x, y: spec.y, width: spec.w, height: Math.max(28, spec.line), fills: [] }, [node]);
    }
  } else if (spec.kind === 'icon') {
    node = inkGlyph(spec);
    if (spec.prop) node.instanceSwapProp(spec.prop);
  } else if (spec.kind === 'image') {
    const assetKey = spec.asset.split('-')[0];
    const hash = images[assetKey];
    if (!hash) throw new Error('No uploaded asset for ' + assetKey);
    node = $fig.rectangle({ ...rectOptions(spec), fills: [{ type: 'IMAGE', imageHash: hash, scaleMode: spec.contain ? 'FIT' : 'FILL' }] });
  } else if (spec.kind === 'box') {
    node = $fig.rectangle(rectOptions(spec));
    if (spec.gradient) {
      const gradientTransform = spec.gradient.angle === 90 ? [[1, 0, 0], [0, 1, 0]] : [[0, 1, 0], [-1, 0, 1]];
      const gradientStops = spec.gradient.stops.map(([position, key, a]) => ({ position, color: { ...rgb(key), a } }));
      node.set({ fills: [{ type: 'GRADIENT_LINEAR', gradientTransform, gradientStops }] });
    }
  } else {
    const match = !master && matchingComponent(spec);
    if (match) {
      node = $fig.instance(match.id, { name: spec.name, x: spec.x, y: spec.y, width: spec.w, height: spec.h });
      overrides.push({ node, match, spec });
    } else if (spec.stack) {
      const settings = frameOptions(spec);
      delete settings.height;
      node = $fig.autoLayout({ ...settings, layoutMode: 'VERTICAL', itemSpacing: space[spec.gap] || spec.gap || 0,
        primaryAxisSizingMode: 'AUTO', counterAxisSizingMode: 'FIXED' }, spec.children.map((child) => build(child)));
    } else if (spec.flexible) {
      const body = spec.children[spec.children.length - 1];
      const settings = frameOptions(spec);
      delete settings.height;
      const decoration = spec.children.slice(0, -1).map((child) => build(child));
      node = $fig.autoLayout({ ...settings, layoutMode: 'VERTICAL', primaryAxisSizingMode: 'AUTO', counterAxisSizingMode: 'FIXED',
        paddingTop: space[body.y] || body.y, paddingBottom: space[spec.h - body.y - body.h] || spec.h - body.y - body.h,
        paddingLeft: space[body.x] || body.x }, [build({ ...body, x: 0, y: 0 }), ...decoration]);
      for (const [i, child] of decoration.entries()) child.set({ layoutPositioning: 'ABSOLUTE', x: spec.children[i].x, y: spec.children[i].y });
    } else {
      const children = spec.children.map((child) => build(child));
      node = master ? $fig.component({ ...frameOptions(spec), description: spec.description || '' }, children) : $fig.frame(frameOptions(spec), children);
    }
  }
  built.push(node);
  return decorate(node, spec);
}

function variablePaint(paints, variable) {
  return paints.map((fill) => fill.type === 'SOLID' ? figma.variables.setBoundVariableForPaint(fill, 'color', variable) : fill);
}

function tintIcon(node, key) {
  const variable = tone[key].variable;
  for (const shape of node.findAll((child) => ['VECTOR','ELLIPSE','LINE','RECTANGLE'].includes(child.type))) {
    if (shape.strokes.length) shape.strokes = variablePaint(shape.strokes, variable);
    if (Array.isArray(shape.fills) && shape.fills.length) shape.fills = variablePaint(shape.fills, variable);
  }
}

function boundsAudit(node) {
  const nodes = node.findAll(() => true);
  const types = {};
  for (const child of nodes) types[child.type] = (types[child.type] || 0) + 1;
  const textNodes = nodes.filter((child) => child.type === 'TEXT');
  const cut = textNodes.filter((child) => child.visible && child.y + child.height > child.parent.height + 2).map((child) => child.name).slice(0, 15);
  const assets = nodes.filter((child) => Array.isArray(child.fills) && child.fills.some((p) => p.type === 'IMAGE'))
    .map((child) => ({ name: child.name, id: child.id, width: child.width, height: child.height }));
  return { id: node.id, name: node.name, width: node.width, height: node.height, types, assets, cut,
    fonts: [...new Set(textNodes.map((n) => n.fontName?.family))], styled: textNodes.filter((n) => n.textStyleId).length };
}

async function applyOverrides() {
  for (const { node, spec } of iconTints) {
    if (spec.w !== 24) node.node.rescale(spec.w / 24);
    if (spec.tone !== 'ink') tintIcon(node.node, spec.tone);
  }
  for (const { node, match, spec } of overrides) {
    const instance = node.node;
    const props = {};
    for (const [key, descriptor] of Object.entries(instance.componentProperties)) {
      const prop = key.split('#')[0];
      if (descriptor.type === 'TEXT' && Object.hasOwn(match.props, prop) && match.props[prop] !== undefined) props[key] = match.props[prop];
      if (descriptor.type === 'INSTANCE_SWAP' && match.iconSymbol && input.iconIds?.[match.iconSymbol]) props[key] = input.iconIds[match.iconSymbol];
    }
    if (Object.keys(props).length) instance.setProperties(props);
    if (Math.abs(instance.width - spec.w) > 0.05 || Math.abs(instance.height - spec.h) > 0.05) instance.resize(spec.w, spec.h);
  }
}

const noDuplicates = (names) => {
  const exists = page.children.find((node) => names.includes(node.name));
  if (exists) throw new Error('Already exists: ' + exists.name);
};

if (input.phase === 'icons') {
  const label = '05 · Vector icon masters';
  noDuplicates([label]);
  const icons = Object.fromEntries(Object.keys(input.icons).map((name, i) => [name, $fig.svgComponent(svg(name, 24, 'ink'),
    { name: 'Icon / ' + name, x: 29 + i % 11 * 54, y: 28 + Math.floor(i / 11) * 57, width: 24, height: 24 })]));
  const board = $fig.frame({ name: label, x: 1516, y: 1530, width: 640, height: 170, fills: paint('white'), cornerRadius: radius[12] }, Object.values(icons));
  await $fig.done();
  for (const icon of Object.values(icons)) tintIcon(icon.node, 'ink');
  return { board: board.id, icons: Object.fromEntries(Object.entries(icons).map(([k, v]) => [k, v.id])) };
}

if (input.phase === 'masters') {
  const label = '06 · Component masters';
  noDuplicates([label]);
  const groups = [];
  const ids = {};
  for (const group of input.groups) {
    const variants = group.specs.map((master) => {
      const node = build(master.spec, true);
      ids[master.key] = node;
      return node;
    });
    const parent = variants.length > 1 ? $fig.variants({ name: group.name }, variants) : variants[0];
    parent.set({ x: group.x, y: group.y });
    groups.push({ parent, variants, group });
  }
  const board = $fig.frame({ name: label, x: 2250, y: 1530, width: 1892, height: 1650, fills: paint('white'), cornerRadius: radius[12] }, groups.map((g) => g.parent));
  await $fig.done();
  await applyOverrides();
  const variantSets = {};
  for (const { parent, variants, group } of groups) {
    if (variants.length === 1) continue;
    const set = parent.node;
    set.description = group.description;
    variantSets[group.name] = { id: set.id, count: set.children.length };
    let y = 16;
    for (const variant of variants) { variant.node.x = 16; variant.node.y = y; y += variant.node.height + 12; }
    set.resize(Math.max(...variants.map((v) => v.node.width)) + 32, y + 4);
    set.x = group.x;
    set.y = group.y;
    if (group.name.startsWith('FAQ') && variants.length === 2) {
      for (let i = 0; i < 2; i++) await variants[i].node.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [
        { type: 'NODE', navigation: 'CHANGE_TO', destinationId: variants[1-i].id, transition: null },
      ] }]);
    }
  }
  return { board: board.id, components: Object.fromEntries(Object.entries(ids).map(([k,v]) => [k,v.id])), variantSets };
}

if (input.phase === 'scene') {
  noDuplicates(input.specs.map((spec) => spec.name));
  const fixed = [];
  for (const id of input.repairCuts || []) {
    const screen = await figma.getNodeByIdAsync(id);
    const clipped = screen.findAll((node) => node.type === 'TEXT' && node.characters === 'التصميم الهندسي' && node.y + node.height > node.parent.height + 2);
    for (const label of clipped) {
      await figma.loadFontAsync(label.fontName);
      label.characters = 'التصميم';
      fixed.push(label.id);
    }
  }
  if (input.repairMasterStyles) {
    const masterBoard = await figma.getNodeByIdAsync(input.repairMasterStyles);
    const allStyles = await figma.getLocalTextStylesAsync();
    const signature = (node) => [node.fontName.family,node.fontName.style,node.fontSize,node.lineHeight.value].join('|');
    const styleBySignature = Object.fromEntries(allStyles.filter((style) => style.name.startsWith('MAR.tech / ')).map((style) => [signature(style), style.id]));
    await Promise.all(masterBoard.findAll((node) => node.type === 'TEXT').map(async (node) => {
      const styleId = styleBySignature[signature(node)];
      if (styleId) await node.setTextStyleIdAsync(styleId);
    }));
  }
  const roots = input.specs.map((spec) => build(spec));
  await $fig.done();
  await applyOverrides();
  for (const [i, spec] of input.specs.entries()) {
    if (!spec.grid) continue;
    roots[i].node.layoutGrids = [{ pattern: 'COLUMNS', alignment: 'STRETCH', count: spec.grid.count, gutterSize: spec.grid.gutter,
      offset: spec.grid.offset, visible: false, color: { ...rgb('gold'), a: 0.12 } }];
  }
  const ids = [...new Set(built.map((node) => node.id))];
  return { roots: roots.map((root) => boundsAudit(root.node)), ids, fixed,
    actions: actionNodes.map(({ action, node }) => ({ action, id: node.id })),
    anchors: Object.fromEntries(Object.entries(anchors).map(([key, node]) => [key, node.id])) };
}

throw new Error('Unknown design phase: ' + input.phase);
