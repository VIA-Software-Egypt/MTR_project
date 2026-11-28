import { fieldNames, validateConsultation } from '../data/consultations.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const ease = 'cubic-bezier(.22, .61, .36, 1)';
const root = document.documentElement;
const canAnimate = (element) => !reducedMotion.matches && typeof element.animate === 'function';

function showDialog(dialog) {
  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.classList.add('dialog-fallback');
    dialog.setAttribute('open', '');
    dialog.querySelector('button')?.focus();
  }
  root.classList.add('has-dialog');
}

function setUpDialog(dialog, trigger) {
  let restoreTrigger = true;
  dialog.addEventListener('close', () => {
    root.classList.remove('has-dialog');
    trigger?.setAttribute('aria-expanded', 'false');
    if (restoreTrigger) trigger?.focus({ preventScroll: true });
    restoreTrigger = true;
  });

  const close = async ({ restoreFocus = true } = {}) => {
    if (!dialog.hasAttribute('open') || dialog.hasAttribute('data-closing')) return;
    restoreTrigger = restoreFocus;
    dialog.setAttribute('data-closing', '');
    let animation;
    if (canAnimate(dialog)) {
      const movement = trigger ? 'translateY(-8px)' : 'translateY(7px) scale(.99)';
      const { opacity, transform } = getComputedStyle(dialog);
      animation = dialog.animate([{ opacity, transform }, { opacity: 0, transform: movement }], {
        duration: 140, easing: ease, fill: 'forwards',
      });
      await animation.finished.catch(() => {});
    }
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
      dialog.dispatchEvent(new Event('close'));
    }
    animation?.cancel();
    dialog.removeAttribute('data-closing');
    root.classList.remove('has-dialog');
  };

  dialog.querySelector('form[method="dialog"]').addEventListener('submit', (event) => {
    event.preventDefault();
    void close();
  });
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    void close();
  });
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      void close();
    }
  });
  return close;
}

const menu = document.querySelector('#mobile-menu');
const menuButton = document.querySelector('#open-menu');
const closeMenu = setUpDialog(menu, menuButton);

menuButton.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'true');
  showDialog(menu);
});

menu.addEventListener('click', async (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || menu.hasAttribute('data-closing')) return;
  event.preventDefault();
  const target = document.getElementById(link.hash.slice(1));
  await closeMenu({ restoreFocus: false });
  requestAnimationFrame(() => {
    if (target) {
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    }
  });
});

const desktop = window.matchMedia('(min-width: 701px)');
const handleDesktop = (event) => { if (event.matches) void closeMenu(); };
if (desktop.addEventListener) desktop.addEventListener('change', handleDesktop);
else desktop.addListener(handleDesktop);

const faqItems = [...document.querySelectorAll('.faq-item')];
const faqAnimations = new WeakMap();
const isExpanded = (item) => item.dataset.expanded ? item.dataset.expanded === 'true' : item.open;

function setFaq(item, open) {
  const from = item.getBoundingClientRect().height;
  faqAnimations.get(item)?.cancel();
  const complete = () => {
    item.open = open;
    item.style.removeProperty('height');
    delete item.dataset.expanded;
    faqAnimations.delete(item);
  };
  if (!canAnimate(item)) {
    complete();
    return;
  }

  item.open = true;
  item.dataset.expanded = String(open);
  item.style.height = from + 'px';
  const summary = item.querySelector('summary').offsetHeight;
  const answer = item.querySelector('.faq-item__answer').offsetHeight;
  const border = item.offsetHeight - item.clientHeight;
  const to = summary + border + (open ? answer : 0);
  const animation = item.animate([{ height: from + 'px' }, { height: to + 'px' }], {
    duration: 220, easing: ease, fill: 'both',
  });
  faqAnimations.set(item, animation);
  animation.onfinish = () => {
    complete();
    animation.cancel();
  };
}

for (const item of faqItems) {
  item.querySelector('summary').addEventListener('click', (event) => {
    event.preventDefault();
    const open = !isExpanded(item);
    if (open) for (const sibling of faqItems) {
      if (sibling !== item && isExpanded(sibling)) setFaq(sibling, false);
    }
    setFaq(item, open);
  });
}

const form = document.querySelector('#consultation-form');
const submitButton = form.querySelector('button[type="submit"]');
const formError = document.querySelector('#consultation-error');
const status = document.querySelector('#consultation-status');
const success = document.querySelector('#consultation-success');
setUpDialog(success);
success.addEventListener('close', () => submitButton.focus({ preventScroll: true }));

function showFieldError(name, message) {
  const input = form.elements.namedItem(name);
  const messageBox = document.getElementById(name + '-error');
  if (message) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
  messageBox.textContent = message || '';
  messageBox.hidden = !message;
}

function applyErrors(errors) {
  for (const name of fieldNames) showFieldError(name, errors[name]);
  const firstError = fieldNames.find((name) => errors[name]);
  if (firstError) form.elements.namedItem(firstError).focus();
}

form.addEventListener('input', (event) => {
  const name = event.target.name;
  if (fieldNames.includes(name) && event.target.getAttribute('aria-invalid') === 'true') {
    const { errors } = validateConsultation(Object.fromEntries(new FormData(form)));
    showFieldError(name, errors[name]);
  }
});

form.noValidate = true;
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;
  formError.hidden = true;
  status.textContent = '';
  const { data, errors } = validateConsultation(Object.fromEntries(new FormData(form)));
  applyErrors(errors);
  if (Object.keys(errors).length) return;

  submitButton.disabled = true;
  form.setAttribute('aria-busy', 'true');
  status.textContent = 'جاري إرسال الطلب.';
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (response.status === 422 && result.errors) {
      applyErrors(result.errors);
    } else if (response.ok && result.ok === true) {
      form.reset();
      status.textContent = 'تم استلام طلبك.';
      showDialog(success);
    } else {
      throw new Error('Consultation submission failed');
    }
  } catch {
    formError.textContent = 'تعذّر إرسال الطلب. جرّب مرة ثانية.';
    formError.hidden = false;
  } finally {
    submitButton.disabled = false;
    form.removeAttribute('aria-busy');
    if (!success.open) status.textContent = '';
  }
});
