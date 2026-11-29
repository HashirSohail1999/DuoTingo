// Tiny DOM helpers. Text is always set with textContent (never innerHTML) except for the
// trusted, escaped mini-markup in rich().

/**
 * h('button', { class: 'btn', onclick: fn, 'aria-label': 'Close' }, 'text', childNode)
 */
export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'text') el.textContent = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k in el && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : String(v));
  }
  append(el, children);
  return el;
}

function append(el, children) {
  for (const c of children.flat(Infinity)) {
    if (c === null || c === undefined || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
}

export function clear(el) {
  while (el.firstChild) el.firstChild.remove();
  return el;
}

const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Escaped text with **bold** support. */
export function rich(text) {
  const span = document.createElement('span');
  span.innerHTML = esc(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  return span;
}

/** Render tip paragraphs; lines starting with "- " become list items. */
export function renderTip(lines) {
  const frag = document.createDocumentFragment();
  let list = null;
  for (const line of lines) {
    if (line.startsWith('- ')) {
      if (!list) { list = h('ul'); frag.append(list); }
      list.append(h('li', {}, rich(line.slice(2))));
    } else {
      list = null;
      frag.append(h('p', {}, rich(line)));
    }
  }
  return frag;
}

let liveTimer = null;
/** Announce a message to screen readers. */
export function announce(msg, assertive = false) {
  const el = document.getElementById(assertive ? 'alert' : 'live');
  if (!el) return;
  el.textContent = '';
  clearTimeout(liveTimer);
  liveTimer = setTimeout(() => { el.textContent = msg; }, 50);
}

/** True when the event target handles Enter/Space itself. */
export function isActivatable(target) {
  if (!(target instanceof Element)) return false;
  if (target.matches('button, a[href], summary, select, [role="button"]')) return true;
  return false;
}

export function isTextEntry(target) {
  return target instanceof Element && target.matches('input[type="text"], input:not([type]), textarea, [contenteditable="true"]');
}

/** Show a modal <dialog>, resolve with the value of the button pressed (or null on Escape). */
export function modal({ title, body, buttons, labelledBy }) {
  return new Promise(resolve => {
    const id = 'dlg-' + Math.random().toString(36).slice(2);
    const dlg = h('dialog', { class: 'dialog', 'aria-labelledby': id + '-t' },
      h('h2', { id: id + '-t', class: 'dialog-title' }, title),
      h('div', { class: 'dialog-body' }, body),
      h('div', { class: 'dialog-actions' },
        buttons.map(b => h('button', {
          class: 'btn ' + (b.primary ? 'btn-primary' : b.danger ? 'btn-danger' : 'btn-secondary'),
          type: 'button',
          onclick: () => { dlg.close(b.value); },
        }, b.label))),
    );
    const opener = document.activeElement;
    dlg.addEventListener('close', () => {
      const v = dlg.returnValue;
      dlg.remove();
      if (opener && opener.isConnected) opener.focus();
      resolve(v === '' ? null : v);
    });
    document.body.append(dlg);
    dlg.showModal();
    const primary = dlg.querySelector('.btn-primary') || dlg.querySelector('button');
    primary?.focus();
  });
}

export function formatDuration(ms) {
  const m = Math.max(1, Math.ceil(ms / 60000));
  const hrs = Math.floor(m / 60);
  const mins = m % 60;
  return hrs ? `${hrs} h ${mins} min` : `${mins} min`;
}
