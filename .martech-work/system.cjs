const { colors, type, icons, cta, nav, solutions, faqs, fields, frame, box, image, text, icon, button, card, field, faqItem, eyebrow, landing } = require('./design.cjs');

const boardWidth = 1440;
const pad = 72;
const contentWidth = boardWidth - 2 * pad;
const mono = (value, x, y, w, tone = 'muted') => text(value, x, y, w, tone, 'Mono / 12', { align: 'left' });
const board = (name, h, children, x = 0) => frame(name, x, 0, boardWidth, h, children, { fill: 'paper', clip: true });
const rule = (label, y) => [box('Rule', pad, y, contentWidth, 1, 'line'), text(label, pad, y + 12, contentWidth, 'ink', 'Title / 26')];
const boardHeader = (title, detail) => [
  image('MAR.tech wordmark', 'logo', pad, 66, 160, 34, { contain: true }),
  ...eyebrow('MAR.tech · نظام التصميم', pad, 60, contentWidth),
  text(title, pad, 92, contentWidth, 'ink', 'Heading / 48'),
  text(detail, pad, 164, contentWidth, 'muted', 'Body / 17'),
];
const spacing = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 72, 88];
const radii = [5, 6, 7, 8, 9, 12, 13, 16];

function foundations() {
  const tones = ['ink', 'night', 'deep', 'gold', 'brass', 'bronze', 'sand', 'paper', 'white', 'stone', 'line', 'muted', 'soft', 'darkLine', 'error', 'success'];
  const typeSamples = [
    ['Display / 72', 'بيتك أذكى، على طريقتك.'], ['Heading / 48', 'التصميم يبدأ من المخطّط'],
    ['Heading / 38', 'تحكّم أذكى في كل مساحة'], ['Heading / 32', 'أسئلة قبل ما تبدأ'],
    ['Title / 26', 'الضمان والدعم بعد التسليم'], ['Title / 21', 'الصوت متعدد الغرف'],
    ['Body / 21', 'نصمّم وننفّذ أنظمة ذكية حسب احتياجات المشروع.'],
    ['Body / 17', 'نراجع المخطّطات ونراجع نقاط التحكّم قبل التركيب.'],
    ['Body / 15', 'اضبط السطوع وشغّل مشاهد إضاءة تناسب كل وقت.'],
    ['Caption / 13', 'مخطّط توضيحي'],
  ];
  return board('01 · Foundations', 1758, [
    ...boardHeader('أساسيات التصميم', 'الألوان، الخطوط، المسافات والشبكات لواجهة MAR.tech العربية.'),
    ...rule('الألوان', 218),
    ...tones.map((key, i) => {
      const w = 150;
      const x = pad + i % 8 * 164;
      const y = 275 + Math.floor(i / 8) * 124;
      return frame(`Color / ${key}`, x, y, w, 108, [
        box('Swatch', 0, 0, w, 54, key, { radius: 7, stroke: 'line' }),
        mono(key, 3, 62, w - 6, 'ink'), mono(colors[key], 3, 81, w - 6),
      ]);
    }),
    ...rule('الخطوط', 524),
    mono('Cairo', pad, 548, 230, 'ink'), mono('IBM Plex Mono', pad + 240, 548, 200, 'ink'),
    ...typeSamples.map(([style, sample], i) => {
      const [size, leading, weight] = type[style];
      const y = [594, 695, 771, 831, 885, 933, 979, 1028, 1068, 1103][i];
      return frame(`Type sample / ${style}`, pad, y, contentWidth, leading, [
        text(sample, 268, 0, contentWidth - 268, 'ink', style),
        mono(`${style} · ${size}/${leading} · ${weight}`, 0, Math.max(0, (leading - 18) / 2), 261),
      ]);
    }),
    ...rule('المسافات والحواف', 1148),
    ...spacing.flatMap((size, i) => {
      const x = pad + i * 107;
      return [box(`Spacing / ${size}`, x, 1241, size, 17, 'gold', { radius: 2 }), mono(`${size} px`, x, 1268, 88)];
    }),
    ...radii.flatMap((size, i) => {
      const x = pad + i * 118;
      return [box(`Radius / ${size}`, x, 1310, 62, 42, 'sand', { radius: size, stroke: 'gold' }), mono(`${size} px`, x, 1360, 88)];
    }),
    ...rule('شبكات العرض', 1403),
    ...[[1440, 12, 88, 20], [834, 8, 42, 16], [390, 4, 22, 12]].map(([width, columns, margin, gap], i) => {
      const w = 416;
      const inner = (w - 38 - (columns - 1) * 7) / columns;
      return frame(`Grid / ${width}`, pad + i * 440, 1469, w, 191, [
        mono(`${width} px  ·  ${columns} columns`, 19, 18, w - 38, 'ink'),
        ...Array.from({ length: columns }, (_, j) => box('Column', 19 + j * (inner + 7), 55, inner, 73, 'sand', { radius: 3 })),
        mono(`Margin ${margin} px  /  Gutter ${gap} px`, 19, 145, w - 38),
      ], { fill: 'white', stroke: 'line', radius: 12 });
    }),
  ]);
}

function components() {
  const btnStates = ['Default', 'Hover', 'Focus', 'Disabled'];
  const fieldStates = ['Default', 'Focus', 'Filled', 'Error', 'Disabled'];
  const faqW = 633;
  const faqA = faqItem(faqs[0], faqW, true);
  const faqB = faqItem(faqs[0], faqW, false);
  return board('02 · Components', 1450, [
    ...boardHeader('مكوّنات الواجهة', 'أزرار، حقول، بطاقات وأيقونات قابلة لإعادة الاستخدام.'),
    ...rule('الأزرار', 217),
    ...btnStates.flatMap((state, i) => {
      const x = pad + i * 306;
      return [mono(state, x, 274, 210),
        button(cta, x, 301, 208, 'navy', { state, master: 'Button / Primary', instance: undefined, key: state === 'Default' ? 'consult-navy' : undefined }),
        button(cta, x, 367, 208, 'gold', { state, master: 'Button / Brand', instance: undefined, key: state === 'Default' ? 'consult-gold' : undefined })];
    }),
    ...rule('حقول النموذج', 450),
    ...fieldStates.flatMap((state, i) => {
      const x = pad + i * 260;
      return [mono(state, x, 506, 232), { ...field(fields[2], x, 532, 232, state), master: 'Field / Select', state }];
    }),
    ...rule('بطاقات الحلول والأسئلة الشائعة', 659),
    ...solutions.slice(0, 3).map((item, i) => ({ ...card(item, pad + i * 438, 721, 414), master: 'Solution card', state: `Icon=${item[0]}` })),
    { ...faqA, x: pad, y: 892, master: 'FAQ row', state: 'Expanded' },
    { ...faqB, x: pad + 659, y: 892, master: 'FAQ row', state: 'Collapsed' },
    ...rule('الأيقونات', 1044),
    ...Object.keys(icons).map((key, i) => {
      const x = pad + i % 11 * 117;
      const y = 1107 + Math.floor(i / 11) * 96;
      return frame(`Icon / ${key}`, x, y, 94, 79, [icon(key, 35, 14, 24), mono(key, 10, 48, 82, 'muted')], { fill: 'white', stroke: 'line', radius: 7 });
    }),
  ], 1516);
}

function menuPanel() {
  return frame('Mobile menu', 0, 0, 390, 374, [
    image('MAR.tech wordmark', 'logo', 246, 21, 122, 26, { contain: true }),
    frame('Close menu', 22, 12, 44, 44, [icon('close', 11, 11, 22)], { action: 'close', radius: 6, stroke: 'line' }),
    ...nav.flatMap(([label, action], i) => [
      box('Navigation divider', 22, 80 + i * 50, 346, 1, 'line'),
      frame(label, 22, 81 + i * 50, 346, 49, [text(label, 11, 11, 324, 'ink', 'Label / 17'), icon('arrow', 9, 17, 16, 'bronze')], { action }),
    ]),
    button(cta, 22, 298, 346, 'navy', { action: 'consultation' }),
  ], { fill: 'paper', clip: true });
}

function successPanel(w) {
  return frame('Consultation / Success', 0, 0, w, 320, [
    box('Status circle', (w - 60) / 2, 31, 60, 60, 'successBg', { radius: 30 }),
    icon('check', (w - 30) / 2, 46, 30, 'success'),
    text('تم استلام طلبك', 24, 111, w - 48, 'ink', 'Heading / 32', { align: 'center' }),
    text('شكرًا لك. بنتواصل معك على الرقم الذي شاركته لمناقشة تفاصيل مشروعك.', 24, 162, w - 48, 'muted', 'Body / 17', { align: 'center' }),
    button('إغلاق', 24, 244, w - 48, 'navy', { action: 'close', symbol: null }),
  ], { fill: 'white', stroke: 'line', radius: 13, clip: true });
}

function projectTemplate(x, y, w) {
  return frame('Optional case study', x, y, w, 401, [
    box('Approved project photo placeholder', 0, 0, w, 205, 'sand'),
    icon('home', (w - 35) / 2, 64, 35, 'bronze'),
    text('صورة تنفيذ مصرح بنشرها', 15, 113, w - 30, 'bronze', 'Body / 17', { align: 'center' }),
    text('اسم المشروع', 21, 226, w - 42, 'ink', 'Title / 26'),
    text('الموقع ونوع المشروع', 21, 267, w - 42, 'muted', 'Body / 15'),
    text('متطلبات المشروع', 21, 310, w - 42, 'ink', 'Label / 17'),
    text('الحل الذي تم تنفيذه', 21, 345, w - 42, 'ink', 'Label / 17'),
  ], { fill: 'white', stroke: 'line', radius: 12, clip: true, master: 'Case study card' });
}

function states() {
  return board('03 · States and handoff', 1330, [
    ...boardHeader('حالات النموذج والتسليم', 'ملاحظات للفريق وقوالب للمراجعة قبل نشر الصفحة.'),
    ...rule('حالات التفاعل', 218),
    mono('Mobile navigation', pad + 875, 274, 390, 'ink'),
    { ...menuPanel(), x: pad + 875, y: 303, stroke: 'line', radius: 11 },
    mono('Consultation success', pad + 440, 274, 390, 'ink'),
    { ...successPanel(390), x: pad + 440, y: 303 },
    mono('Validation examples', pad, 274, 390, 'ink'),
    frame('Validation examples', pad, 303, 390, 320, [
      field(fields[0], 21, 22, 348, 'Error'),
      field(fields[2], 21, 123, 348, 'Focus'),
      button('أرسل طلب الاستشارة', 21, 236, 348, 'navy', { state: 'Disabled' }),
    ], { fill: 'white', stroke: 'line', radius: 12 }),
    ...rule('المشروعات والتسليم للتنفيذ', 721),
    projectTemplate(pad + 821, 787, 475),
    frame('Notes for implementation and approval', pad, 787, 780, 401, [
      text('قبل التسليم للتنفيذ', 25, 22, 730, 'ink', 'Title / 26'),
      text('01   تعتمد MAR.tech النصوص، ومدة الضمان ونطاق التغطية.', 25, 79, 730, 'muted', 'Body / 17'),
      text('02   عند توفر صور فعلية مصرح بنشرها، يضاف قسم المشروعات بعد مراحل التنفيذ.', 25, 126, 730, 'muted', 'Body / 17'),
      text('03   صورة الفيلا والمخطّط في التصميم صور توضيحية مولّدة للعرض.', 25, 173, 730, 'muted', 'Body / 17'),
      text('04   يعتمد الفريق وجهة استقبال طلبات الاستشارة، وخيارات النموذج ورسائل التحقق.', 25, 220, 730, 'muted', 'Body / 17'),
      text('05   أثناء التنفيذ، توضع التسميات فوق الحقول وتظهر حالة التركيز ورسائل الخطأ بجوار الحقل.', 25, 267, 730, 'muted', 'Body / 17'),
      text('06   قوائم مقترحة للمراجعة: فيلا، شقّة، تجاري، أخرى. التصميم، الإنشاء، التشطيب، مكتمل.', 25, 314, 730, 'muted', 'Body / 17'),
    ], { fill: 'white', stroke: 'line', radius: 12 }),
  ], 3032);
}

const screens = [landing(1440), { ...landing(834), x: 1520 }, { ...landing(390), x: 2434 }];
const system = [foundations(), components(), states()];

module.exports = { colors, type, icons, spacing, radii, screens, system, faqs, faqItem, menuPanel, successPanel };
