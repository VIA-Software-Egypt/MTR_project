const d = require('./design.cjs');
const s = require('./system.cjs');

const stretch = { horizontal: 'STRETCH', vertical: 'MIN' };
const right = { horizontal: 'MAX', vertical: 'MIN' };
const left = { horizontal: 'MIN', vertical: 'MIN' };
const layer = (node, prop, constraints = stretch) => ({ ...node, prop, layerName: prop, constraints });
const constrain = (node, constraints) => ({ ...node, constraints });
const build = (key, label, spec, description) => ({ key, spec: { ...spec, name: label, description, x: 0, y: 0 } });

function buttonGroup(variant, name, x, y, symbols, form = false) {
  return { name, x, y, description: 'Arabic RTL action with editable label and an optional vector arrow.', specs: symbols.map((state) => {
    const width = variant === 'outline' ? 156 : 208;
    const source = d.button(form ? 'إغلاق' : d.cta, 0, 0, width, variant, { state, ...(form ? { symbol: null } : {}) });
    const [text, icon] = source.children;
    return build(`button-${variant}-${state}-${form ? 'plain' : 'icon'}`, symbols.length === 1 ? name : `State=${state}`, {
      ...source, action: undefined, children: [layer(text, 'Label'), ...(icon ? [layer(icon, 'Icon', left)] : [])],
    }, 'Use for a single action in the navigation, hero, or consultation form.');
  }) };
}

function fieldGroup(role, x) {
  const name = role === 'select' ? 'Input / Select' : 'Input / Text';
  return { name, x, y: 28, description: 'Right-aligned input with label, placeholder and inline validation states.',
    specs: ['Default', 'Focus', 'Filled', 'Error', 'Disabled'].map((state) => {
      const source = d.field(role === 'select' ? d.fields[2] : d.fields[0], 0, 0, 232, state);
      const children = source.children.map((node, i) => {
        if (i === 0) return layer(node, 'Label');
        if (i === 2) return layer(node, 'Placeholder');
        return constrain(node, node.kind === 'icon' ? left : stretch);
      });
      return build(`field-${role}-${state}`, `State=${state}`, { ...source, children }, name);
    }),
  };
}

function solutionGroup() {
  return { name: 'Solution card', x: 1220, y: 28, description: 'Reusable solution card with an editable title, description, and icon swap.',
    specs: ['Regular', 'Compact'].map((size) => {
      const source = d.card(d.solutions[0], 0, 0, size === 'Regular' ? 410 : 346, size === 'Compact');
      const [surface, icon, title, content] = source.children;
      return build(`solution-${size}`, `Size=${size}`, { ...source, children: [constrain(surface, right), layer(icon, 'Icon', right), layer(title, 'Title'), layer(content, 'Description')] });
    }),
  };
}

function faqGroup(size, x, y) {
  const compact = size === 'Compact';
  const w = compact ? 346 : 520;
  const open = d.faqItem(d.faqs[0], w, true, compact);
  return { name: `FAQ / ${size}`, x, y, description: 'Click to expand or collapse the answer in the prototype.',
    specs: ['Collapsed', 'Expanded'].map((state) => {
      const source = d.faqItem(d.faqs[0], w, state === 'Expanded', compact);
      const [question, surface, icon, answer] = source.children;
      return build(`faq-${size}-${state}`, `State=${state}`, { ...source, children: [layer(question, 'Question'), constrain(surface, left), constrain(icon, left),
        layer({ ...(answer || open.children[3]), visible: Boolean(answer) }, 'Answer')] });
    }),
  };
}

function collectionGroup(kind, groupName, x, y, specs) {
  return { name: groupName, x, y, description: 'Responsive, editable RTL content component.', specs: specs.map(([size, source]) => {
    const props = kind === 'tech' ? ['Category', 'Name', 'Description'] : [null,null,'Number','Title','Description'];
    const children = source.children.map((node, i) => props[i] ? layer(node, props[i], i === 2 && kind === 'step' && size === 'Compact' ? right : stretch) : constrain(node, i === 1 ? right : stretch));
    return build(`${kind}-${size}`, `Size=${size}`, { ...source, children });
  }) };
}

function masters() {
  const desktop = s.screens[0];
  const mobile = s.screens[2];
  const first = (screen, name) => screen.children.find((group) => group.name === name).children.find((child) => child.kind === 'frame');
  const type = ['Default', 'Hover', 'Focus', 'Disabled'];
  return [
    buttonGroup('navy','Button / Primary',28,28,type), buttonGroup('gold','Button / Brand',283,28,type),
    buttonGroup('outline','Button / On dark',28,335,['Default']), buttonGroup('navy','Button / Plain',283,335,['Default'],true),
    fieldGroup('text',558), fieldGroup('select',850), solutionGroup(), faqGroup('Regular',28,550), faqGroup('Compact',630,550),
    collectionGroup('tech','Technology card',1090,550,[['Regular',first(desktop,'Technology')],['Compact',first(mobile,'Technology')]]),
    collectionGroup('step','Project step',28,940,[['Regular',first(desktop,'Process')],['Compact',first(mobile,'Process')]]),
  ];
}

const part = process.argv[2];
let data;
if (part === 'masters') data = masters();
else if (part === 'system') data = s.system;
else if (/^system\d$/.test(part)) data = [s.system[Number(part.at(-1))]];
else if (/^\d$/.test(part)) data = [s.screens[Number(part)]];
else if (part === 'overlays') data = [s.menuPanel(),s.successPanel(480),s.successPanel(350)];
else throw new Error('Unknown design data ' + part);
console.log(JSON.stringify(data));
