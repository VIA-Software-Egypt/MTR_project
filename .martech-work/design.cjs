const colors = {
  ink: '#17263B', night: '#111D2D', deep: '#0C1624', nightSurface: '#1C2C42',
  gold: '#B89461', brass: '#D8B482', bronze: '#71522D', sand: '#F0E5D5',
  paper: '#F8F6F1', white: '#FFFFFF', stone: '#EEE9E0', line: '#E4DDD2',
  muted: '#535D69', soft: '#CDD5DF', darkLine: '#36475D',
  error: '#A52E36', errorBg: '#FFF1F1', success: '#236047', successBg: '#E7F3EA',
};

const type = {
  'Display / 72': [72, 94, 600], 'Display / 54': [54, 72, 600], 'Display / 44': [44, 58, 600],
  'Heading / 48': [48, 65, 600], 'Heading / 38': [38, 51, 600], 'Heading / 32': [32, 44, 600],
  'Title / 26': [26, 37, 600], 'Title / 21': [21, 31, 600], 'Label / 17': [17, 26, 600], 'Label / 15': [15, 24, 600],
  'Body / 21': [21, 36, 400], 'Body / 17': [17, 29, 400], 'Body / 15': [15, 25, 400],
  'Caption / 13': [13, 22, 400], 'Caption / 13 medium': [13, 22, 500],
  'Latin / 32': [32, 40, 600, true], 'Mono / 15': [15, 23, 500, true], 'Mono / 12': [12, 18, 500, true],
};

const icons = {
  arrow: '<path d="M20 12H4m7 7-7-7 7-7"/>',
  down: '<path d="M12 4v16m-6-6 6 6 6-6"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  bulb: '<path d="M8 17c0-2.5-3-3.6-3-7a7 7 0 0 1 14 0c0 3.4-3 4.5-3 7H8Zm1 3h6m-5 2h4M9 10l3 3 3-3m-3 3v4"/>',
  climate: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>',
  curtain: '<path d="M3 3h18M5 3v17h6v-5c-3-2-4-7-4-12m12 0v17h-6v-5c3-2 4-7 4-12M3 20h18"/>',
  camera: '<rect x="3" y="6" width="15" height="11" rx="2"/><path d="m18 9 4-2v9l-4-2M8 17v4m-3 0h6"/><circle cx="8" cy="11.5" r="1.5"/>',
  entry: '<path d="M5 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3 21h17M13 13h1"/><path d="M20 4c1 .8 1.5 1.8 1.5 3S21 9.2 20 10"/>',
  sound: '<rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="12" cy="15" r="3"/><path d="M11.9 7.5h.2M3 10v4m18-4v4"/>',
  plan: '<path d="M4 4h16v16H4zM4 11h7V4m0 7v9m4-9h5m-5 0v4"/><path d="M2 8V2h6m8 0h6v6M2 16v6h6m8 0h6v-6"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>',
  home: '<path d="m3 10 9-7 9 7M5 9v12h14V9m-9 12v-7h4v7"/>',
  shield: '<path d="m12 3 8 3v5c0 5-3.6 8.2-8 10-4.4-1.8-8-5-8-10V6l8-3Z"/><path d="m8.8 12 2.2 2.2 4.4-4.4"/>',
  users: '<circle cx="9" cy="7" r="3"/><path d="M3 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2m3-15a3 3 0 0 1 0 6m4 9v-2a5 5 0 0 0-4-4.9"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
  menu: '<path d="M4 8h16M4 16h16"/>', close: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m5 12 4 4L19 6"/>', phone: '<path d="M7 3H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-7-7l2-2-2-5Z"/>',
  network: '<rect x="9" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M12 9v3m-6 3v-3h12v3"/>',
  wireless: '<path d="M3 8a14 14 0 0 1 18 0M6 12a9.5 9.5 0 0 1 12 0m-9 4a5 5 0 0 1 6 0m-3 4h.01"/>',
};

const solutions = [
  ['bulb', 'الإضاءة الذكية', 'اضبط السطوع وشغّل مشاهد إضاءة تناسب كل وقت.'],
  ['climate', 'التحكّم بالتكييف', 'اضبط حرارة كل مساحة وجدول تشغيلها حسب روتينك.'],
  ['curtain', 'الستائر والأجهزة', 'تحكّم بالستائر والأجهزة المتوافقة من نقطة واحدة.'],
  ['camera', 'كاميرات المراقبة', 'تابع المداخل والمساحات التي تهمّك من مكان واحد.'],
  ['entry', 'الإنتركم والتحكّم بالدخول', 'تواصل مع الزوّار وأدِر الدخول حسب النظام المختار.'],
  ['sound', 'الصوت متعدد الغرف', 'شغّل الصوت في مساحة واحدة أو وزّعه على عدة غرف.'],
];

const technology = [
  ['ORVIBO', 'واجهات تحكّم وأجهزة للمنزل الذكي.', 'علامة تجارية'],
  ['Interra', 'لوحات تحكّم وأجهزة متوافقة مع KNX.', 'علامة تجارية'],
  ['KNX', 'معيار لأتمتة المباني وربط أنظمتها.', 'تقنية تكامل'],
  ['Zigbee', 'اتصال لاسلكي بين الأجهزة المتوافقة.', 'تقنية تكامل'],
];

const steps = [
  ['01', 'الاستشارة والتصميم', 'نفهم احتياجك ونراجع المخططات لتحديد النقاط والأنظمة.'],
  ['02', 'التوريد والتركيب', 'ننسّق التوريد والتركيب مع فرق الكهرباء والتشطيب.'],
  ['03', 'البرمجة والاختبار', 'نبرمج المشاهد ونختبر تشغيل الأنظمة مع بعض.'],
  ['04', 'التشغيل والتسليم', 'نراجع التشغيل معك ونشرح لك طريقة الاستخدام.'],
];

const faqs = [
  ['متى أبدأ التخطيط للمنزل الذكي؟', 'الأفضل أثناء التصميم أو قبل أعمال الكهرباء والتشطيب، عشان نحدّد التمديدات ونقاط التحكّم والمواقع المناسبة للأجهزة مبكرًا.'],
  ['هل أقدر أركّب النظام بعد التشطيب؟', 'نعم، قد تناسب بعض المشروعات حلول لاسلكية أو تجهيزات تستفيد من البنية الموجودة. نحدّد الخيارات بعد مراجعة الموقع والأنظمة المطلوبة.'],
  ['إيش اللي يحدّد تكلفة المشروع؟', 'تعتمد التكلفة على مساحة المشروع وعدد نقاط التحكّم ونوع التجهيزات ونطاق التركيب والبرمجة. نحدّد النطاق بعد الاستشارة.'],
];

const fields = [
  ['الاسم الكامل', 'اكتب اسمك', 'text'], ['رقم الهاتف', 'اكتب الرقم مع رمز الدولة', 'phone'],
  ['نوع المشروع', 'اختر نوع المشروع', 'select'], ['مرحلة المشروع', 'اختر المرحلة', 'select'],
  ['موقع المشروع', 'المدينة أو المنطقة', 'text'],
];

const nav = [['الحلول', 'solutions'], ['التصميم الهندسي', 'engineering'], ['مراحل التنفيذ', 'process'], ['الأسئلة الشائعة', 'faq']];
const cta = 'اطلب استشارة لمشروعك';

const frame = (name, x, y, w, h, children, options = {}) => ({ kind: 'frame', name, x, y, w, h, children, ...options });
const box = (name, x, y, w, h, fill, options = {}) => ({ kind: 'box', name, x, y, w, h, fill, ...options });
const image = (name, asset, x, y, w, h, options = {}) => ({ kind: 'image', name, asset, x, y, w, h, ...options });
const text = (value, x, y, w, tone = 'ink', style = 'Body / 17', options = {}) => {
  const [size, line, weight, latin] = type[style];
  return { kind: 'text', name: value.split('\n')[0], value, x, y, w, tone, style, size, line, weight, latin: Boolean(latin), ...options };
};
const icon = (symbol, x, y, size = 24, tone = 'ink') => ({ kind: 'icon', name: `Icon / ${symbol}`, symbol, x, y, w: size, h: size, tone });
const button = (label, x, y, w, variant = 'navy', options = {}) => {
  const { state = 'Default', action, h = 52, symbol = 'arrow', ...rest } = options;
  const fill = { navy: 'ink', gold: 'brass', outline: null, ghost: null }[variant];
  const color = { navy: 'white', gold: 'deep', outline: 'white', ghost: 'ink' }[variant];
  const surface = state === 'Disabled' ? 'stone' : state === 'Hover' ? (variant === 'gold' ? 'sand' : 'nightSurface') : fill;
  const tone = state === 'Disabled' ? 'muted' : color;
  return frame(`Button / ${variant} / ${state}`, x, y, w, h, [
    text(label, symbol ? 38 : 8, (h - 24) / 2, w - (symbol ? 44 : 16), tone, 'Label / 15', { align: 'center' }),
    ...(symbol ? [icon(symbol, 16, (h - 18) / 2, 18, tone)] : []),
  ], { fill: surface, radius: 7, stroke: state === 'Focus' ? 'gold' : variant === 'outline' ? 'darkLine' : undefined, strokeWidth: state === 'Focus' ? 2 : 1,
    action, instance: state === 'Default' && label === cta && w === 208 && h === 52 ? `consult-${variant}` : undefined, ...rest });
};

function eyebrow(label, x, y, w, dark = false) {
  return [box('Brand rule', x + w - 28, y + 10, 28, 1, dark ? 'brass' : 'gold'),
    text(label, x, y, w - 39, dark ? 'brass' : 'bronze', 'Caption / 13 medium')];
}

function card(item, x, y, w, compact = false) {
  const [symbol, title, content] = item;
  const s = compact ? 17 : 22;
  return frame(`Solution / ${title}`, x, y, w, compact ? 154 : 157, [
    box('Icon surface', w - s - 42, s, 42, 42, 'sand', { radius: 8 }), icon(symbol, w - s - 32, s + 10, 22),
    text(title, s, 66, w - 2 * s, 'ink', 'Title / 21'),
    text(content, s, 100, w - 2 * s, 'muted', 'Body / 15'),
  ], { fill: 'white', stroke: 'line', radius: 12 });
}

function field(item, x, y, w, state = 'Default') {
  const [label, placeholder, role] = item;
  const isError = state === 'Error';
  const filled = state === 'Filled';
  const stroke = isError ? 'error' : state === 'Focus' ? 'gold' : 'line';
  return frame(`Field / ${role} / ${state}`, x, y, w, isError ? 96 : 75, [
    text(label, 0, 0, w, 'ink', 'Caption / 13 medium'),
    box('Input border', 0, 25, w, 48, isError ? 'errorBg' : state === 'Disabled' ? 'stone' : 'white', { stroke, radius: 6, strokeWidth: state === 'Focus' ? 2 : 1 }),
    text(filled ? 'مشروع سكني' : placeholder, role === 'select' ? 36 : 13, 36, w - (role === 'select' ? 49 : 26), filled ? 'ink' : 'muted', 'Body / 15'),
    ...(role === 'select' ? [icon('chevron', 13, 41, 16, 'muted')] : []),
    ...(isError ? [text('يرجى استكمال هذا الحقل.', 0, 75, w, 'error', 'Caption / 13')] : []),
  ]);
}

function faqItem(item, w, open, compact = false, componentKey) {
  const h = open ? (compact ? 178 : 155) : 70;
  return frame(`FAQ / ${open ? 'Open' : 'Closed'} / ${item[0]}`, 0, 0, w, h, [
    text(item[0], 63, 20, w - 80, 'ink', compact ? 'Label / 17' : 'Title / 21'),
    box('Expand control', 15, 18, 32, 32, open ? 'sand' : 'paper', { radius: 16 }),
    icon(open ? 'minus' : 'plus', 23, 26, 16, 'ink'),
    ...(open ? [text(item[1], 18, 63, w - 36, 'muted', compact ? 'Body / 15' : 'Body / 17')] : []),
  ], { fill: 'white', stroke: 'line', radius: 9, faqComponent: componentKey, open });
}

function landing(w) {
  const mobile = w === 390;
  const tablet = w === 834;
  const small = mobile || tablet;
  const pad = mobile ? 22 : tablet ? 42 : 88;
  const grid = w - 2 * pad;
  const sections = [];
  const add = (name, height, children, options = {}) => {
    const top = sections.reduce((sum, section) => sum + section.h, 0);
    sections.push(frame(name, 0, top, w, height, children, options));
  };
  const sectionHeading = mobile ? 'Heading / 32' : tablet ? 'Heading / 38' : 'Heading / 48';
  const title = (label, heading, y = mobile ? 48 : 76) => [
    ...eyebrow(label, pad, y, grid), text(heading, pad, y + 30, grid, 'ink', sectionHeading),
  ];

  add('Header', mobile ? 68 : 80, [
    image('MAR.tech wordmark', 'logo', w - pad - (mobile ? 122 : 158), mobile ? 21 : 24, mobile ? 122 : 158, mobile ? 26 : 34, { contain: true }),
    ...(mobile ? [frame('Menu', pad, 12, 44, 44, [icon('menu', 11, 11, 22)], { action: 'menu', radius: 6, stroke: 'line' })] : [
      ...(tablet ? nav.filter((_, i) => i !== 2) : nav).map(([label, action], index, items) =>
        text(tablet && action === 'engineering' ? 'التصميم' : label, (tablet ? 275 : 456) + (items.length - index - 1) * (tablet ? 104 : 121), 27, tablet ? 103 : 119, 'ink', 'Body / 15', { align: 'center', action })),
      button(cta, pad, 14, 208, 'navy', { action: 'consultation' }),
    ]),
  ], { fill: 'paper', id: 'top' });

  const heroW = mobile ? w : tablet ? 536 : 885;
  const heroH = mobile ? 735 : tablet ? 574 : 648;
  const heroPhotoH = mobile ? 314 : heroH;
  const heroX = mobile ? pad : tablet ? 342 : 696;
  const heroCopyW = w - pad - heroX;
  const heroY = mobile ? 348 : tablet ? 96 : 121;
  const heroStyle = mobile ? 'Display / 44' : tablet ? 'Display / 54' : 'Display / 72';
  const heroLine = type[heroStyle][1];
  const heroTitleGold = mobile ? 'Display / 44' : tablet ? 'Display / 44' : 'Display / 72';
  add('Hero', heroH, [
    image('Gulf villa at dusk', 'hero', 0, 0, heroW, heroPhotoH, { position: mobile ? '42% 57%' : 'center' }),
    box('Photo blend', 0, 0, heroW, heroPhotoH, null, { gradient: mobile
      ? { angle: 180, stops: [[0.52, 'night', 0], [0.78, 'night', 0.25], [1, 'night', 1]] }
      : { angle: 90, stops: [[0.18, 'night', 0], [0.54, 'night', 0.12], [0.82, 'night', 0.73], [1, 'night', 1]] } }),
    ...eyebrow('حلول المنازل الذكية', heroX, heroY, heroCopyW, true),
    text('بيتك أذكى،', heroX, heroY + 33, heroCopyW, 'white', heroStyle),
    text('على طريقتك.', heroX, heroY + 28 + heroLine, heroCopyW, 'brass', heroTitleGold),
    text('نصمّم وننفّذ أنظمة ذكية تربط الإضاءة والتكييف والأمان في تجربة تحكّم تناسب بيتك.', small ? heroX : w - pad - 494, heroY + (mobile ? 166 : tablet ? 193 : 238), small ? heroCopyW : 494,
      'soft', mobile ? 'Body / 17' : 'Body / 21'),
    button(cta, w - pad - 208, heroY + (mobile ? 245 : tablet ? 287 : 337), 208, 'gold', { action: 'consultation' }),
    ...(mobile ? [text('تعرّف على الحلول', w - pad - 200, heroY + 319, 200, 'soft', 'Label / 17', { action: 'solutions' }), icon('down', w - pad - 159, heroY + 323, 17, 'brass')]
      : [button('استكشف الحلول', w - pad - 382, heroY + (tablet ? 287 : 337), 156, 'outline', { action: 'solutions', symbol: 'down' })]),
  ], { fill: 'night' });

  const serviceColumns = mobile ? 1 : tablet ? 2 : 3;
  const serviceGap = mobile ? 10 : 16;
  const serviceWidth = (grid - (serviceColumns - 1) * serviceGap) / serviceColumns;
  const serviceTop = mobile ? 209 : tablet ? 207 : 237;
  const serviceH = mobile ? 154 : 157;
  add('Solutions', serviceTop + Math.ceil(solutions.length / serviceColumns) * (serviceH + serviceGap) + (mobile ? 48 : 68), [
    ...title('الحلول والخدمات', mobile ? 'تحكّم أذكى في بيتك' : 'تحكّم أذكى في كل مساحة'),
    text('اختر الأنظمة اللي تحتاجها، واربطها في تجربة واحدة تناسب روتينك.', mobile ? pad : w - pad - 580, mobile ? 129 : tablet ? 151 : 176, mobile ? grid : 580, 'muted', mobile ? 'Body / 17' : 'Body / 21'),
    ...solutions.map((item, i) => card(item, w - pad - serviceWidth - (i % serviceColumns) * (serviceWidth + serviceGap), serviceTop + Math.floor(i / serviceColumns) * (serviceH + serviceGap), serviceWidth, mobile)),
  ], { fill: 'paper', id: 'solutions' });

  const engineeringY = mobile ? 42 : tablet ? 56 : 90;
  const engineeringImageW = mobile ? grid : tablet ? 353 : 598;
  const engineeringImageH = mobile ? 233 : tablet ? 414 : 426;
  const engineeringCopyX = mobile ? pad : pad + engineeringImageW + (tablet ? 25 : 82);
  const engineeringCopyW = w - pad - engineeringCopyX;
  const engineeringCopyY = mobile ? engineeringY + engineeringImageH + 28 : engineeringY + 12;
  const engineeringImage = frame('Engineering image and label', pad, engineeringY, engineeringImageW, engineeringImageH, [
    image('Concept floor plan and wall keypad', 'engineering', 0, 0, engineeringImageW, engineeringImageH),
    box('Caption surface', 12, engineeringImageH - 45, 131, 32, 'paper', { radius: 5 }),
    text('مخطّط توضيحي', 19, engineeringImageH - 40, 117, 'ink', 'Caption / 13', { align: 'center' }),
  ], { radius: 12, clip: true });
  const engineeringTitle = mobile ? 'التصميم يبدأ من المخطّط' : 'التصميم يبدأ\nمن المخطّط';
  const engineeringTitleY = engineeringCopyY + 29;
  const engineeringBodyY = engineeringTitleY + type[sectionHeading][1] * (mobile ? 1 : 2) + (mobile ? 8 : 15);
  const engineeringBody = 'نراجع مخطّطاتك معك قبل التركيب، ونحدّد نقاط التحكّم والتمديدات والتجهيزات بناءً على احتياجات المشروع وخبرتنا في السوق الخليجي.';
  add('Engineering', mobile ? 643 : tablet ? 526 : 609, [
    engineeringImage, ...eyebrow('التصميم الهندسي', engineeringCopyX, engineeringCopyY, engineeringCopyW),
    text(engineeringTitle, engineeringCopyX, engineeringTitleY, engineeringCopyW, 'ink', sectionHeading),
    text(engineeringBody, engineeringCopyX, engineeringBodyY, engineeringCopyW, 'muted', mobile || tablet ? 'Body / 17' : 'Body / 21'),
    ...[['plan', 'مراجعة المخطّطات ونقاط التحكّم'], ['layers', 'تنسيق التجهيزات قبل التركيب']].flatMap(([symbol, label], index) => {
      const y = engineeringBodyY + (mobile || tablet ? 125 : 135) + 43 * index;
      return [icon(symbol, w - pad - 20, y + 3, 20, 'bronze'), text(label, engineeringCopyX, y, engineeringCopyW - 32, 'ink', 'Label / 17')];
    }),
  ], { fill: 'stone', id: 'engineering' });

  const techColumns = small ? 2 : 4;
  const techGap = mobile ? 10 : 16;
  const techW = (grid - (techColumns - 1) * techGap) / techColumns;
  const techY = mobile ? 203 : tablet ? 204 : 234;
  const techH = mobile ? 178 : 158;
  add('Technology', techY + Math.ceil(technology.length / techColumns) * (techH + techGap) + (mobile ? 38 : 62), [
    ...eyebrow('التقنيات والعلامات التجارية', pad, mobile ? 49 : 73, grid, true),
    text('تقنيات تناسب مشروعك', pad, mobile ? 78 : 103, grid, 'white', sectionHeading),
    text('نختار الأجهزة ومعايير الربط حسب احتياجك، مع إمكانية استخدام علامات أخرى.', pad, mobile ? 131 : tablet ? 160 : 175, grid, 'soft', small ? 'Body / 17' : 'Body / 21'),
    ...technology.map(([label, content, category], i) => frame(`Technology / ${label}`, w - pad - techW - i % techColumns * (techW + techGap), techY + Math.floor(i / techColumns) * (techH + techGap), techW, techH, [
      text(category, 15, 14, techW - 30, 'brass', 'Caption / 13'),
      text(label, 15, 44, techW - 30, 'white', 'Latin / 32', { align: 'right' }),
      text(content, 15, 96, techW - 30, 'soft', 'Body / 15'),
    ], { fill: 'nightSurface', stroke: 'darkLine', radius: 9 })),
  ], { fill: 'night', id: 'technology' });

  const stepColumns = mobile ? 1 : tablet ? 2 : 4;
  const stepGap = mobile ? 15 : 20;
  const stepW = (grid - (stepColumns - 1) * stepGap) / stepColumns;
  const stepY = mobile ? 155 : tablet ? 173 : 204;
  const stepH = mobile ? 112 : 157;
  add('Process', stepY + Math.ceil(steps.length / stepColumns) * (stepH + stepGap) + (mobile ? 28 : 58), [
    ...title('مراحل تنفيذ المشروع', 'من أول استشارة للتسليم'),
    ...steps.map(([number, name, content], i) => frame(`Step ${number} / ${name}`, w - pad - stepW - i % stepColumns * (stepW + stepGap), stepY + Math.floor(i / stepColumns) * (stepH + stepGap), stepW, stepH, [
      box('Phase rule', 0, 0, stepW, 1, 'line'), box('Phase rule / gold', stepW - 31, 0, 31, 2, 'gold'),
      text(number, mobile ? stepW - 37 : 0, 15, mobile ? 37 : stepW, 'bronze', 'Mono / 15', { align: 'right' }),
      text(name, 0, mobile ? 16 : 49, stepW - (mobile ? 52 : 0), 'ink', 'Title / 21'),
      text(content, 0, mobile ? 52 : 88, stepW - (mobile ? 52 : 0), 'muted', 'Body / 15'),
    ])),
  ], { fill: 'paper', id: 'process' });

  const trustGap = mobile ? 14 : 20;
  const trustW = mobile ? grid : (grid - trustGap) / 2;
  const trustH = mobile ? 221 : tablet ? 235 : 221;
  const trust = [
    ['shield', 'الدعم بعد التسليم', 'نساعدك في التشغيل والصيانة بعد التسليم. وتتحدّد تغطية الضمان في عرض المشروع.'],
    ['users', 'للمهندسين ومصممي الديكور', 'نتعاون من مرحلة التصميم لتنسيق المخطّطات ونقاط التحكّم وتجهيزات الموقع قبل التنفيذ.'],
  ];
  add('Support and collaboration', mobile ? 521 : trustH + 98, trust.map(([symbol, name, content], i) => {
    const inset = small ? 19 : 25;
    return frame(name, mobile ? pad : w - pad - trustW - i * (trustW + trustGap), (mobile ? 31 : 49) + (mobile ? i * (trustH + trustGap) : 0), trustW, trustH, [
      box('Icon surface', trustW - inset - 42, 19, 42, 42, i ? 'nightSurface' : 'sand', { radius: 8 }),
      icon(symbol, trustW - inset - 31, 30, 20, i ? 'brass' : 'ink'),
      text(name, inset, 74, trustW - 2 * inset, i ? 'white' : 'ink', small ? 'Title / 21' : 'Title / 26'),
      text(content, inset, 114, trustW - 2 * inset, i ? 'soft' : 'muted', small ? 'Body / 15' : 'Body / 17'),
      ...(i ? [text('تواصل بخصوص التعاون', inset, trustH - 41, trustW - 2 * inset, 'brass', 'Caption / 13 medium', { action: 'consultation' })] : []),
    ], { fill: i ? 'ink' : 'white', stroke: i ? undefined : 'line', radius: 12 });
  }), { fill: 'stone', id: 'support' });

  const faqW = mobile ? grid : tablet ? 438 : 740;
  const faqY = mobile ? 151 : 73;
  const faqCards = faqs.map((item, i) => faqItem(item, faqW, i === 0, mobile, `${w}-${i}`));
  const faqGap = 9;
  const faqStackH = faqCards.reduce((sum, node) => sum + node.h, 0) + (faqCards.length - 1) * faqGap;
  let faqOffset = 0;
  for (const card of faqCards) { card.y = faqOffset; faqOffset += card.h + faqGap; }
  const faqTextX = mobile ? pad : pad + faqW + 34;
  const faqTextW = w - pad - faqTextX;
  const faqTitleY = mobile ? 47 : 80;
  add('FAQ', faqY + faqStackH + (mobile ? 53 : 75), [
    ...eyebrow('الأسئلة الشائعة', faqTextX, faqTitleY, faqTextW),
    text(mobile ? 'أسئلة قبل ما تبدأ' : 'أسئلة قبل\nما تبدأ', faqTextX, faqTitleY + 30, faqTextW, 'ink', sectionHeading),
    frame('Accordion stack', pad, faqY, faqW, faqStackH, faqCards, { stack: true, gap: faqGap }),
  ], { fill: 'paper', id: 'faq', flexible: true });

  const formW = mobile ? grid : tablet ? 414 : 657;
  const formY = mobile ? 291 : tablet ? 55 : 72;
  const formMargin = mobile ? 16 : tablet ? 22 : 32;
  const formGap = 15;
  const formCols = mobile ? 1 : 2;
  const formContentW = formW - 2 * formMargin;
  const fieldW = (formContentW - (formCols - 1) * formGap) / formCols;
  const formH = mobile ? 591 : 411;
  const consultationX = mobile ? pad : pad + formW + (tablet ? 25 : 106);
  const consultationW = w - pad - consultationX;
  const consultationY = mobile ? 54 : tablet ? 75 : 121;
  add('Consultation', formY + formH + (mobile ? 48 : tablet ? 55 : 72), [
    ...eyebrow('استشارة للمشروع', consultationX, consultationY, consultationW, true),
    text('خلّنا نتكلّم\nعن مشروعك', consultationX, consultationY + 33, consultationW, 'white', tablet ? 'Heading / 32' : sectionHeading),
    text('شاركنا تفاصيل مشروعك ومرحلته. بنتواصل معك علشان نفهم احتياجك ونناقش الخطوة الجاية.', consultationX,
      consultationY + (mobile ? 128 : tablet ? 133 : 190), consultationW, 'soft', small ? 'Body / 17' : 'Body / 21'),
    frame('Consultation form', pad, formY, formW, formH, [
      text('بيانات المشروع', formMargin, 20, formContentW, 'ink', 'Title / 26'),
      ...fields.map((item, i) => {
        const width = i === fields.length - 1 ? formContentW : fieldW;
        const x = i === fields.length - 1 ? formMargin : formW - formMargin - fieldW - i % formCols * (fieldW + formGap);
        return field(item, x, 69 + Math.floor(i / formCols) * 85, width);
      }),
      button('أرسل طلب الاستشارة', formMargin, mobile ? 505 : 324, formContentW, 'navy', { action: 'success' }),
      text('نستخدم بياناتك للتواصل معك بخصوص الطلب.', formMargin, mobile ? 562 : 380, formContentW, 'muted', 'Caption / 13', { align: 'center' }),
    ], { fill: 'paper', radius: 13 }),
  ], { fill: 'ink', id: 'consultation' });

  add('Footer', mobile ? 178 : 109, [
    image('MAR.tech inverse wordmark', 'logoInverse', w - pad - 151, mobile ? 28 : 27, 151, 33, { contain: true }),
    ...nav.filter((_, i) => i !== 2).map(([label, action], i) => text(action === 'engineering' ? 'التصميم' : label, mobile ? w - pad - 106 - i * 115 : 445 + (2 - i) * 131, mobile ? 86 : 39, 106, 'soft', 'Body / 15', { action })),
    text('MAR.tech ©', pad, mobile ? 134 : 43, 134, 'soft', 'Mono / 12', { align: 'left' }),
  ], { fill: 'deep' });

  return frame(`${mobile ? 'Mobile' : tablet ? 'Tablet' : 'Desktop'} / ${w} px`, 0, 0, w,
    sections.reduce((sum, section) => sum + section.h, 0), sections,
    { fill: 'paper', stack: true, viewport: mobile ? 844 : tablet ? 1112 : 960, grid: { count: mobile ? 4 : tablet ? 8 : 12, gutter: mobile ? 12 : tablet ? 16 : 20, offset: pad } });
}

module.exports = { colors, type, icons, cta, nav, solutions, technology, steps, faqs, fields, frame, box, image, text, icon, button, card, field, faqItem, eyebrow, landing };
