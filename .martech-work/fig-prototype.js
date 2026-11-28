const page = await figma.getNodeByIdAsync(input.pageId);
await figma.setCurrentPageAsync(page);
const wrappers = [];
const get = (id) => figma.getNodeByIdAsync(id);
const pageBefore = page.children.map((node) => node.name);
const white = await figma.variables.getVariableByIdAsync(input.white);
const retinted = [];

function pathFrom(root, node) {
  const positions = [];
  for (let child = node; child && child.id !== root.id; child = child.parent) {
    if (!child.parent || child.parent.type === 'PAGE') throw new Error('Node is outside its responsive screen: ' + node.name);
    positions.unshift(child.parent.children.findIndex((n) => n.id === child.id));
  }
  return positions;
}

function at(root, path) {
  return path.reduce((node, position) => node.children[position], root);
}

const byClick = (actions) => [{ trigger: { type: 'ON_CLICK' }, actions }];
const to = (navigation, id) => ({ type: 'NODE', navigation, destinationId: id, transition: null });

for (const summary of input.views) {
  const source = await get(summary.root.id);
  const name = 'Prototype · ' + summary.device;
  if (pageBefore.includes(name)) throw new Error('Prototype frame already exists: ' + name);
  const links = await Promise.all(summary.actions.map(async (link) => ({ action: link.action, path: pathFrom(source, await get(link.id)) })));
  const targets = Object.fromEntries(await Promise.all(Object.entries(summary.anchors).map(async ([key, id]) => [key, pathFrom(source, await get(id))])));
  for (const button of source.findAll((node) => node.type === 'INSTANCE' && node.name === 'Button / navy / Default')) {
    const glyph = button.children.find((node) => node.type === 'INSTANCE');
    if (!glyph) continue;
    for (const shape of glyph.findAll((node) => node.type === 'VECTOR')) {
      if (!shape.strokes.length) continue;
      shape.strokes = shape.strokes.map((item) => item.type === 'SOLID' ? figma.variables.setBoundVariableForPaint(item, 'color', white) : item);
      retinted.push(shape.id);
    }
  }
  const view = $fig.frame({ name, x: source.x, y: -summary.viewport - 155, width: source.width, height: summary.viewport,
    clipsContent: true, overflowDirection: 'VERTICAL', fills: [{ type: 'SOLID', color: $fig.getVar(input.paper) }] });
  const content = $fig.clone(source.id, { name: 'Landing page content', x: 0, y: 0 });
  view.append(content);
  wrappers.push({ view, content, links, targets, summary });
}

await $fig.done();
const wired = [];
const warnings = [];
for (const { view, content, links, targets, summary } of wrappers) {
  const ids = Object.fromEntries(Object.entries(targets).map(([key, path]) => [key, at(content.node, path).id]));
  const overlayId = summary.device === 'Mobile' ? input.mobileSuccess : input.desktopSuccess;
  for (const { action, path } of links) {
    const node = at(content.node, path);
    const effect = action === 'menu' ? to('OVERLAY', input.menu) : action === 'success' ? to('OVERLAY', overlayId) : to('SCROLL_TO', ids[action]);
    await node.setReactionsAsync(byClick([effect]));
    wired.push(node.id);
  }
  if (summary.device === 'Mobile') {
    for (const link of input.menuLinks) {
      const menuNode = await get(link.id);
      if (link.action === 'close') {
        await menuNode.setReactionsAsync(byClick([{ type: 'CLOSE' }]));
      } else {
        try { await menuNode.setReactionsAsync(byClick([{ type: 'CLOSE' }, to('SCROLL_TO', ids[link.action])])); }
        catch (error) {
          await menuNode.setReactionsAsync(byClick([{ type: 'CLOSE' }]));
          warnings.push(link.action + ' could only close the menu');
        }
      }
      wired.push(menuNode.id);
    }
  }
}

for (const id of input.closeLinks) {
  const node = await get(id);
  await node.setReactionsAsync(byClick([{ type: 'CLOSE' }]));
  wired.push(id);
}

page.flowStartingPoints = wrappers.map(({ view, summary }) => ({ nodeId: view.id, name: `${summary.device} · MAR.tech` }));
const desktop = await get(input.views[0].root.id);
const frames = wrappers.map(({ view, content, summary }) => ({ device: summary.device, id: view.id, content: content.id,
  width: view.node.width, height: view.node.height, contentHeight: content.node.height, overflow: view.node.overflowDirection }));
page.selection = [desktop];
figma.viewport.scrollAndZoomIntoView([desktop.children[1]]);
return { frames, wired, warnings, retinted, startingPoints: page.flowStartingPoints };
