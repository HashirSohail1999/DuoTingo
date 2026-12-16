// Lesson / practice session runner and exercise renderers.
//
// Keyboard (shown in Settings → Keyboard shortcuts):
//   Enter            check / continue (on a focused button: activates that button)
//   1–9, 0           choose option or word tile N (not while typing)
//   First letters    choose a word as soon as its prefix is unique
//   Backspace        remove the last chosen word tile (not while typing)
//   Ctrl+Space       replay audio (Ctrl+Shift+Space: slowly)
//   Escape           close a hint, or quit the lesson

import { h, clear, announce, isActivatable, isTextEntry, modal } from './dom.js';
import { check, tokens } from './text.js';
import { EXERCISE_TITLES } from './exercises.js';
import { playItem, playUrl, stopAudio, sounds } from './audio.js';
import { recordMistake, clearMistake, addOverride, addXp, completeLesson, MAX_HEARTS } from './state.js';

const LISTENING = new Set(['hearTap', 'hearType', 'hearPick']);
const GERMAN_CHARS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'];

/**
 * @param {object} app  { root, course, progress(), update(fn), prefs, savePrefs(), home(), startLesson(unit, lessonIndex) }
 * @param {{kind: 'lesson'|'practice', unit?: object, lessonIndex?: number, exercises: object[]}} session
 */
export function runSession(app, session) {
  const isLesson = session.kind === 'lesson';
  const queue = session.exercises.slice();
  let solved = 0;
  let mistakes = 0;
  let current = null;       // { ex, ctrl }
  let phase = 'answer';     // 'answer' | 'feedback'
  let lastResult = null;
  let ended = false;

  // ----- layout -----
  const closeBtn = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Quit', onclick: () => confirmQuit() }, '✕');
  const bar = h('div', { class: 'progress-fill' });
  const progress = h('div', { class: 'progress', role: 'progressbar', 'aria-label': 'Lesson progress', 'aria-valuemin': '0', 'aria-valuemax': '100' }, bar);
  const heartsEl = h('span', { class: 'hearts-pill' });
  const body = h('main', { id: 'main', class: 'lesson-body', tabindex: '-1' });
  const feedback = h('div', { class: 'feedback', 'aria-live': 'off' });
  const secondary = h('div', { class: 'foot-secondary' });
  const checkBtn = h('button', { class: 'btn btn-primary btn-check', type: 'button' }, 'Check');
  checkBtn.addEventListener('click', () => (phase === 'feedback' ? next() : onCheck()));
  const footer = h('footer', { class: 'lesson-foot', 'data-state': 'idle' },
    h('div', { class: 'foot-inner' }, feedback, h('div', { class: 'foot-actions' }, secondary, checkBtn)));

  const screen = h('div', { class: 'lesson' },
    h('header', { class: 'lesson-top' }, closeBtn, progress, isLesson ? heartsEl : h('span', { class: 'practice-pill' }, 'Practice')),
    body, footer);
  clear(app.root).append(screen);

  // Exercises answered wrongly go back into the queue, so "remaining" includes retries.
  function renderTop() {
    const remaining = queue.length + (current && phase === 'answer' ? 1 : 0);
    const total = solved + remaining;
    const pct = total ? Math.round((solved / total) * 100) : 100;
    bar.style.width = pct + '%';
    progress.setAttribute('aria-valuenow', String(pct));
    progress.setAttribute('aria-valuetext', `${solved} of ${total} done`);
    if (isLesson) {
      const n = MAX_HEARTS - mistakes;
      heartsEl.textContent = '';
      heartsEl.append(h('span', { 'aria-hidden': 'true' }, '❤️ '), String(n));
      heartsEl.setAttribute('aria-label', `${n} heart${n === 1 ? '' : 's'} left`);
      heartsEl.setAttribute('role', 'img');
    }
  }

  // ----- keyboard -----
  function onKey(e) {
    if (ended || e.defaultPrevented || e.isComposing || document.querySelector('dialog[open]')) return;
    if (e.key === 'Escape') {
      if (closeHint()) { e.preventDefault(); return; }
      e.preventDefault();
      confirmQuit();
      return;
    }
    if (e.code === 'Space' && e.ctrlKey) {
      e.preventDefault();
      current?.ctrl.replay?.(e.shiftKey);
      return;
    }
    if (e.key === 'Enter' && !e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey) {
      if (isActivatable(e.target)) return; // let the focused button handle it
      e.preventDefault();
      if (phase === 'feedback') next();
      else if (!checkBtn.disabled) onCheck();
      return;
    }
    if (phase === 'answer' && !isTextEntry(e.target) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (current?.ctrl.key?.(e)) e.preventDefault();
    }
  }
  document.addEventListener('keydown', onKey);

  function cleanup() {
    ended = true;
    document.removeEventListener('keydown', onKey);
    closeHint();
    stopAudio();
  }

  async function confirmQuit() {
    const v = await modal({
      title: isLesson ? 'Quit this lesson?' : 'Stop practising?',
      body: h('p', {}, isLesson ? 'Your progress in this lesson will be lost.' : 'You can start a new practice session from the course page.'),
      buttons: [{ label: 'Keep going', value: 'stay', primary: true }, { label: 'Quit', value: 'quit', danger: true }],
    });
    if (v === 'quit') { cleanup(); app.home(); }
  }

  // ----- flow -----
  function show(ex) {
    phase = 'answer';
    lastResult = null;
    footer.dataset.state = 'idle';
    clear(feedback);
    clear(secondary);
    checkBtn.textContent = 'Check';
    checkBtn.disabled = true;
    clear(body);
    closeHint();

    const ui = {
      app,
      changed: () => { checkBtn.disabled = !current?.ctrl.isReady(); },
      complete: () => onCheck(),
      overridesFor: key => (key && app.progress().overrides[key]) || [],
    };
    const render = RENDERERS[ex.type];
    const ctrl = render(ex, ui);
    current = { ex, ctrl };
    if (window.__DUOTINGO_E2E) window.__duotingoCurrent = ex; // test hook (only set by tools/e2e.mjs)
    const title = h('h1', { class: 'ex-title', tabindex: '-1' }, EXERCISE_TITLES[ex.type](ex));
    body.append(title, ctrl.el);

    if (LISTENING.has(ex.type)) {
      secondary.append(h('button', { class: 'btn btn-ghost', type: 'button', onclick: cantListen }, "Can't listen now"));
    }
    if (ex.type === 'match') checkBtn.hidden = true; else checkBtn.hidden = false;

    renderTop();
    (ctrl.focusTarget?.() || title).focus({ preventScroll: false });
    ctrl.autoplay?.();
    ui.changed();
  }

  function onCheck() {
    if (phase !== 'answer' || !current) return;
    const { ex, ctrl } = current;
    const res = ctrl.evaluate();
    lastResult = res;
    phase = 'feedback';
    ctrl.lock?.();
    checkBtn.hidden = false;

    if (res.correct) {
      solved++;
      if (app.prefs.sounds) sounds.correct();
      if (!isLesson && app.progress().mistakes[ex.key]) app.update(p => clearMistake(p, ex.key));
    } else {
      mistakes++;
      if (app.prefs.sounds) sounds.wrong();
      queue.push(ex); // try it again later in the session
      app.update(p => recordMistake(p, ex));
    }
    showFeedback(res);
    renderTop();
  }

  function showFeedback(res) {
    footer.dataset.state = res.correct ? 'correct' : 'wrong';
    clear(feedback);
    const lines = [h('p', { class: 'fb-title' }, res.correct ? (res.note ? 'Correct — almost perfect!' : pickPraise()) : 'Not quite.')];
    if (!res.correct && res.solution) lines.push(h('p', { class: 'fb-label' }, 'Correct answer:'), h('p', { class: 'fb-solution', lang: res.solutionLang || 'de' }, res.solution));
    if (res.note) lines.push(h('p', { class: 'fb-note' }, res.note));
    if (res.correct && res.solution && res.showSolution) lines.push(h('p', { class: 'fb-solution', lang: res.solutionLang || 'de' }, res.solution));
    if (res.translation) lines.push(h('p', { class: 'fb-translation' }, 'Meaning: ', h('span', { lang: 'en' }, res.translation)));
    feedback.append(...lines);
    announce([res.correct ? 'Correct.' : 'Incorrect.', !res.correct && res.solution ? `Correct answer: ${res.solution}` : '', res.note || ''].join(' '), true);

    clear(secondary);
    if (!res.correct && res.override) {
      secondary.append(h('button', {
        class: 'btn btn-ghost', type: 'button',
        title: 'Count my answer as correct and accept it from now on',
        onclick: e => acceptMine(e.currentTarget),
      }, 'My answer was right'));
    }
    checkBtn.textContent = 'Continue';
    checkBtn.disabled = false;
    checkBtn.focus();
  }

  function acceptMine(btn) {
    const { ex } = current;
    const o = lastResult.override;
    app.update(p => addOverride(p, o.key, o.answer));
    app.update(p => clearMistake(p, ex.key));
    // Undo the wrong-answer bookkeeping.
    const qi = queue.lastIndexOf(ex);
    if (qi >= 0) queue.splice(qi, 1);
    mistakes--;
    solved++;
    lastResult = { ...lastResult, correct: true };
    btn.remove();
    footer.dataset.state = 'correct';
    feedback.querySelector('.fb-title').textContent = 'Got it — your answer will be accepted from now on.';
    announce('Your answer was accepted.', true);
    renderTop();
    checkBtn.focus();
  }

  function cantListen() {
    app.prefs.listenPausedUntil = Date.now() + 60 * 60 * 1000;
    app.savePrefs();
    // Drop the current and all queued listening exercises without penalty.
    for (let i = queue.length - 1; i >= 0; i--) if (LISTENING.has(queue[i].type)) queue.splice(i, 1);
    announce('Listening exercises paused for one hour.');
    current = null;
    next(true);
  }

  function next(skipCurrent = false) {
    if (ended || (!skipCurrent && current && phase !== 'feedback')) return;
    if (isLesson && mistakes >= MAX_HEARTS) return outOfHearts();
    current = null;
    const ex = queue.shift();
    if (!ex) return finish();
    show(ex);
  }

  function finish() {
    cleanup();
    if (app.prefs.sounds) sounds.done();
    const perfect = mistakes === 0;
    const xp = 10 + (perfect ? 5 : 0);
    const now = Date.now();
    app.update(p => {
      const earned = addXp(p, xp, now);
      return isLesson ? completeLesson(earned, session.unit.id, session.lessonIndex, now) : earned;
    });
    const main = h('main', { id: 'main', class: 'result', tabindex: '-1' },
      h('div', { class: 'result-badge', 'aria-hidden': 'true' }, perfect ? '🏆' : '🎉'),
      h('h1', {}, isLesson ? 'Lesson complete!' : 'Practice complete!'),
      h('ul', { class: 'result-stats' },
        h('li', {}, h('strong', {}, `+${xp} XP`), perfect ? ' (perfect bonus!)' : ''),
        h('li', {}, `${solved} exercises · ${mistakes} mistake${mistakes === 1 ? '' : 's'}`),
        isLesson && !perfect ? h('li', {}, 'Your hearts are full again.') : null),
      h('button', { class: 'btn btn-primary btn-wide', type: 'button', onclick: () => app.home() }, 'Continue'));
    clear(app.root).append(main);
    main.querySelector('button').focus();
    announce(isLesson ? 'Lesson complete.' : 'Practice complete.');
  }

  function outOfHearts() {
    cleanup();
    const main = h('main', { id: 'main', class: 'result', tabindex: '-1' },
      h('div', { class: 'result-badge', 'aria-hidden': 'true' }, '💔'),
      h('h1', {}, 'You ran out of hearts'),
      h('p', {}, 'Your hearts are full again. You can retry the lesson now.'),
      h('div', { class: 'stack' },
        h('button', { class: 'btn btn-primary btn-wide', type: 'button', onclick: () => app.startLesson(session.unit, session.lessonIndex) }, 'Try again'),
        h('button', { class: 'btn btn-secondary btn-wide', type: 'button', onclick: () => app.home() }, 'Back to the course')));
    clear(app.root).append(main);
    main.querySelector('button').focus();
    announce('You ran out of hearts. Your hearts are full again.', true);
  }

  next(true);
}

const PRAISE = ['Great job!', 'Correct!', 'Nice!', 'Well done!', 'Excellent!', 'Perfect!'];
const pickPraise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];

// ======================= hints =======================

let openHint = null;

function closeHint() {
  if (!openHint) return false;
  openHint.pop.remove();
  openHint.btn.setAttribute('aria-expanded', 'false');
  openHint = null;
  return true;
}

document.addEventListener('pointerdown', e => {
  if (openHint && !openHint.pop.contains(e.target) && e.target !== openHint.btn) closeHint();
});

/** A sentence whose words can be tapped for a hint. */
function hintSentence(text, lang, app) {
  const wrap = h('p', { class: 'prompt', lang });
  const words = text.split(/\s+/);
  words.forEach((w, i) => {
    const hint = lang === 'de' ? app.course.hintDe(w) : app.course.hintEn(w);
    if (!hint) {
      wrap.append(h('span', { class: 'word' }, w));
    } else {
      const btn = h('button', { class: 'word word-hint', type: 'button', 'aria-expanded': 'false', 'aria-label': `${w}, show hint` }, w);
      btn.addEventListener('click', () => {
        const wasOpen = openHint?.btn === btn;
        closeHint();
        if (wasOpen) return;
        const pop = h('span', { class: 'hint-pop', role: 'status' }, hint);
        btn.after(pop);
        btn.setAttribute('aria-expanded', 'true');
        openHint = { btn, pop };
      });
      wrap.append(btn);
    }
    if (i < words.length - 1) wrap.append(' ');
  });
  return wrap;
}

// ======================= shared pieces =======================

function audioButtons(item, app) {
  const play = () => playItem(item);
  const slow = () => playItem(item, { slow: true });
  return {
    el: h('div', { class: 'audio-row' },
      h('button', { class: 'audio-btn', type: 'button', onclick: play, 'aria-label': 'Play audio (Ctrl+Space)' }, '🔊'),
      h('button', { class: 'audio-btn audio-slow', type: 'button', onclick: slow, 'aria-label': 'Play slowly (Ctrl+Shift+Space)' }, '🐢')),
    play, slow,
  };
}

function charBar(input) {
  return h('div', { class: 'char-bar', role: 'group', 'aria-label': 'German letters' },
    GERMAN_CHARS.map(c => h('button', {
      class: 'char-btn', type: 'button', tabindex: '-1', 'aria-label': `Insert ${c}`,
      onmousedown: e => e.preventDefault(),
      onclick: () => insertAtCaret(input, c),
    }, c)));
}

function insertAtCaret(input, text) {
  const s = input.selectionStart ?? input.value.length;
  const e = input.selectionEnd ?? input.value.length;
  input.value = input.value.slice(0, s) + text + input.value.slice(e);
  input.selectionStart = input.selectionEnd = s + text.length;
  input.focus();
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

/** A text field; Enter is handled by the runner (check). */
function textField(lang, label, { multiline = true } = {}) {
  const input = multiline
    ? h('textarea', { class: 'answer-input', rows: '3', lang, 'aria-label': label, autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false' })
    : h('input', { class: 'answer-input inline-input', type: 'text', lang, 'aria-label': label, autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false' });
  input.setAttribute('autocorrect', 'off');
  return input;
}

/** Radio options; returns controller parts. */
function optionGroup(name, labelText, options, renderOption) {
  const id = 'opt-' + Math.random().toString(36).slice(2);
  const inputs = [];
  const fs = h('fieldset', { class: 'options' },
    h('legend', { class: 'sr-only' }, labelText),
    options.map((opt, i) => {
      const input = h('input', { type: 'radio', name: id, value: String(i), class: 'sr-only-input' });
      inputs.push(input);
      return h('label', { class: 'option' },
        input,
        h('span', { class: 'kbd-num', 'aria-hidden': 'true' }, String((i + 1) % 10)),
        h('span', { class: 'option-content' }, renderOption(opt, i)));
    }));
  return {
    el: fs,
    inputs,
    selected: () => inputs.findIndex(x => x.checked),
    choose: (i, focus = true) => {
      if (!inputs[i] || inputs[i].disabled) return false;
      inputs[i].checked = true;
      inputs[i].dispatchEvent(new Event('change', { bubbles: true }));
      if (focus) inputs[i].focus();
      return true;
    },
    lock: (correct, chosen) => {
      inputs.forEach((x, i) => {
        x.disabled = true;
        const lab = x.closest('label');
        if (i === correct) lab.classList.add('is-correct');
        else if (i === chosen) lab.classList.add('is-wrong');
      });
    },
  };
}

function digitIndex(e) {
  if (!/^[0-9]$/.test(e.key)) return -1;
  return e.key === '0' ? 9 : Number(e.key) - 1;
}

function wordPrefix(text) {
  return text.normalize('NFC').toLowerCase().replace(/[‘’]/g, "'");
}

function wordPicker(lang, choices, choose, changed, removeLast) {
  const input = textField(lang, 'Type the start of a word', { multiline: false });
  input.classList.remove('inline-input');
  input.removeAttribute('aria-label');
  const status = h('span', { class: 'word-picker-status muted', role: 'status' });
  const el = h('div', { class: 'word-picker' },
    h('label', {}, 'Type the start of a word', input), status);
  const options = choices.map((choice, index) => ({
    ...choice, index, prefix: wordPrefix(tokens(choice.text).join(' ')),
  }));
  const pending = () => input.value.trim().length > 0;
  const matching = prefix => prefix ? options.filter(o => !o.control.disabled && o.prefix.startsWith(prefix)) : [];

  function reset() {
    input.value = '';
    status.textContent = '';
    for (const o of options) o.label.removeAttribute('data-prefix-match');
  }

  function select(option) {
    reset();
    choose(option.index);
    announce(`Selected ${option.text}.`);
  }

  function update() {
    const prefix = wordPrefix(input.value.trimStart());
    const matches = matching(prefix);
    const first = matches[0];
    // Identical tiles are interchangeable. Consume one copy at a time.
    if (first && matches.every(o => o.prefix === first.prefix)) {
      select(first);
      return;
    }
    for (const o of options) o.label.toggleAttribute('data-prefix-match', matches.includes(o));
    if (!pending()) status.textContent = '';
    else if (!first) status.textContent = 'No matching words.';
    else if (matches.some(o => o.prefix === prefix.trimEnd())) {
      status.textContent = 'Press Enter to select this word, or keep typing.';
    } else status.textContent = 'Keep typing to narrow the matches.';
    changed();
  }

  input.addEventListener('input', e => { if (!e.isComposing) update(); });
  input.addEventListener('compositionend', update);
  input.addEventListener('keydown', e => {
    if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    if (e.key === 'Enter' && pending()) {
      e.preventDefault();
      const prefix = wordPrefix(input.value.trim());
      const exact = matching(prefix).find(o => o.prefix === prefix);
      if (exact) select(exact);
    } else if (e.key === 'Backspace' && !input.value && removeLast?.()) {
      e.preventDefault();
    }
  });

  return {
    el,
    pending,
    reset,
    lock: () => { input.disabled = true; },
    key(e) {
      if (!/^\p{L}$/u.test(e.key)) return false;
      insertAtCaret(input, e.key);
      return true;
    },
  };
}

function wordOptions(label, options, ui) {
  const group = optionGroup('word', label, options, o => h('span', { lang: 'de' }, o));
  const picker = wordPicker('de', group.inputs.map((control, i) => ({
    text: options[i], control, label: control.closest('label'),
  })), i => group.choose(i, false), ui.changed);
  function finishSelection() {
    picker.reset();
    ui.changed();
  }
  group.el.addEventListener('change', finishSelection);
  group.el.addEventListener('click', e => {
    if (picker.pending() && e.target.matches('input:checked')) finishSelection();
  });
  return {
    el: group.el,
    picker: picker.el,
    selected: group.selected,
    isReady: () => !picker.pending() && group.selected() >= 0,
    key: e => {
      const i = digitIndex(e);
      return i >= 0 ? group.choose(i) : picker.key(e);
    },
    lock: correct => { picker.lock(); group.lock(correct, group.selected()); },
  };
}

/** Common evaluate for text answers. */
function evaluateText(answer, ex, ui, lang) {
  const overrideKey = ex.overrideKey || ex.key;
  const accepted = [...ex.accepted, ...ui.overridesFor(overrideKey)];
  const r = check(answer, accepted, lang);
  return {
    correct: r.correct,
    note: r.note,
    solution: ex.accepted[0],
    solutionLang: lang,
    translation: ex.translation || null,
    override: r.correct ? null : { key: overrideKey, answer: answer.trim() },
  };
}

// ======================= renderers =======================

const RENDERERS = {
  // 1, 3, 8 — word tiles (also used by hearTap)
  bank: (ex, ui) => tileExercise(ex, ui, { audio: false }),
  hearTap: (ex, ui) => tileExercise(ex, ui, { audio: true }),

  // 2, 3 — typed translation
  type(ex, ui) {
    const lang = ex.answerLang;
    const input = textField(lang, lang === 'de' ? 'Your answer in German' : 'Your answer in English');
    input.addEventListener('input', ui.changed);
    const el = h('div', { class: 'ex' },
      ex.context ? h('p', { class: 'context-tag' }, `(${ex.context})`) : null,
      hintSentence(ex.prompt, ex.promptLang, ui.app),
      input,
      lang === 'de' ? charBar(input) : null);
    return {
      el,
      isReady: () => input.value.trim().length > 0,
      focusTarget: () => input,
      evaluate: () => evaluateText(input.value, ex, ui, lang),
      lock: () => { input.readOnly = true; },
    };
  },

  // 7 — type the missing word
  fill(ex, ui) {
    const input = textField('de', 'Missing word', { multiline: false });
    input.size = Math.max(4, ex.accepted[0].length + 2);
    input.addEventListener('input', ui.changed);
    const el = h('div', { class: 'ex' },
      h('p', { class: 'prompt fill-sentence', lang: 'de' }, ex.before, input, ex.after),
      h('p', { class: 'translation-hint' }, h('span', { class: 'muted' }, 'Meaning: '), h('span', { lang: 'en' }, ex.translation)),
      charBar(input));
    return {
      el,
      isReady: () => input.value.trim().length > 0,
      focusTarget: () => input,
      evaluate: () => {
        const r = evaluateText(input.value, ex, ui, 'de');
        r.solution = ex.before + ex.accepted[0] + ex.after;
        r.translation = null;
        return r;
      },
      lock: () => { input.readOnly = true; },
    };
  },

  // 9 — type what you hear (sentence via speech, or a word recording)
  hearType(ex, ui) {
    const audio = audioButtons(ex, ui.app);
    const input = textField('de', 'Type what you hear', { multiline: !ex.word });
    input.addEventListener('input', ui.changed);
    const el = h('div', { class: 'ex' }, audio.el, input, charBar(input));
    return {
      el,
      isReady: () => input.value.trim().length > 0,
      focusTarget: () => input,
      autoplay: () => setTimeout(audio.play, 250),
      replay: slow => (slow ? audio.slow() : audio.play()),
      evaluate: () => evaluateText(input.value, ex, ui, 'de'),
      lock: () => { input.readOnly = true; },
    };
  },

  // 10 — hear the sentence, pick the missing word
  hearPick(ex, ui) {
    const audio = audioButtons(ex, ui.app);
    const group = wordOptions('Choose the missing word', ex.options, ui);
    const el = h('div', { class: 'ex' }, audio.el,
      h('p', { class: 'prompt', lang: 'de' }, ex.before, h('span', { class: 'gap', 'aria-label': 'blank' }, '_____'), ex.after),
      group.picker, group.el);
    return {
      el,
      isReady: group.isReady,
      autoplay: () => setTimeout(audio.play, 250),
      replay: slow => (slow ? audio.slow() : audio.play()),
      key: group.key,
      evaluate: () => {
        const chosen = group.selected();
        return { correct: chosen === ex.answer, solution: ex.before + ex.options[ex.answer] + ex.after, solutionLang: 'de', translation: ex.translation, _chosen: chosen };
      },
      lock: () => group.lock(ex.answer),
    };
  },

  // 14 — select the correct meaning (sentence or word)
  meaning(ex, ui) {
    const group = optionGroup('meaning', 'Choose the meaning', ex.options, o => h('span', { lang: 'en' }, o));
    group.el.addEventListener('change', ui.changed);
    const audio = ex.audioUrl ? audioButtons(ex, ui.app) : null;
    const prompt = ex.word
      ? h('p', { class: 'prompt prompt-word', lang: 'de' }, ex.prompt)
      : hintSentence(ex.prompt, 'de', ui.app);
    const el = h('div', { class: 'ex' }, audio ? audio.el : null, prompt, group.el);
    return {
      el,
      isReady: () => group.selected() >= 0,
      autoplay: () => { if (audio && ui.app.listeningOn()) setTimeout(audio.play, 250); },
      replay: audio ? slow => (slow ? audio.slow() : audio.play()) : null,
      key: e => { const i = digitIndex(e); return i >= 0 && group.choose(i); },
      evaluate: () => ({ correct: group.selected() === ex.answer, solution: ex.options[ex.answer], solutionLang: 'en' }),
      lock: () => group.lock(ex.answer, group.selected()),
    };
  },

  // 5 — select the correct image
  image(ex, ui) {
    const group = optionGroup('image', `Which one is ${ex.word.de}?`, ex.options, o =>
      h('span', { class: 'image-card' }, h('span', { class: 'emoji', role: 'img', 'aria-label': o.en }, o.emoji)));
    group.el.classList.add('options-grid');
    group.el.addEventListener('change', ui.changed);
    const play = () => ex.word.audio && playUrl(ex.word.audio);
    const el = h('div', { class: 'ex' },
      h('p', { class: 'prompt' }, 'Which one is ',
        h('button', { class: 'word-audio', type: 'button', lang: 'de', onclick: play, 'aria-label': `${ex.word.de}, play audio` }, `„${ex.word.de}“`), '?'),
      group.el);
    return {
      el,
      isReady: () => group.selected() >= 0,
      autoplay: () => { if (ui.app.listeningOn()) setTimeout(play, 250); },
      replay: () => play(),
      key: e => { const i = digitIndex(e); return i >= 0 && group.choose(i); },
      evaluate: () => ({ correct: group.selected() === ex.answer, solution: `${ex.options[ex.answer].emoji} ${ex.word.de} = ${ex.word.en}`, solutionLang: 'de' }),
      lock: () => group.lock(ex.answer, group.selected()),
    };
  },

  // 12 — read and respond
  read(ex, ui) {
    const group = optionGroup('read', ex.question, ex.options, o => h('span', { lang: 'en' }, o));
    group.el.addEventListener('change', ui.changed);
    const el = h('div', { class: 'ex' },
      h('div', { class: 'reading' }, hintSentence(ex.text, 'de', ui.app)),
      h('p', { class: 'question', lang: 'en' }, ex.question),
      group.el);
    return {
      el,
      isReady: () => group.selected() >= 0,
      key: e => { const i = digitIndex(e); return i >= 0 && group.choose(i); },
      evaluate: () => ({ correct: group.selected() === ex.answer, solution: ex.options[ex.answer], solutionLang: 'en' }),
      lock: () => group.lock(ex.answer, group.selected()),
    };
  },

  // 13 — complete the chat
  chat(ex, ui) {
    const group = optionGroup('chat', 'Choose the best reply', ex.options, o => h('span', { lang: 'de' }, o));
    group.el.addEventListener('change', ui.changed);
    const el = h('div', { class: 'ex' },
      h('div', { class: 'chat' },
        h('div', { class: 'bubble bubble-them' }, h('span', { class: 'sr-only' }, 'They say: '), hintSentence(ex.prompt.de, 'de', ui.app)),
        h('div', { class: 'bubble bubble-me', 'aria-hidden': 'true' }, '…')),
      group.el);
    return {
      el,
      isReady: () => group.selected() >= 0,
      key: e => { const i = digitIndex(e); return i >= 0 && group.choose(i); },
      evaluate: () => ({ correct: group.selected() === ex.answer, solution: ex.options[ex.answer], solutionLang: 'de', translation: `${ex.prompt.en} — ${ex.replyEn}`, showSolution: false }),
      lock: () => group.lock(ex.answer, group.selected()),
    };
  },

  // 15 — tap the word that means …
  point(ex, ui) {
    const group = wordOptions(`Which word means “${ex.meaning}”?`, ex.tokens, ui);
    group.el.classList.add('options-inline');
    const el = h('div', { class: 'ex' },
      h('p', { class: 'question' }, 'Which word means ', h('strong', { lang: 'en' }, `“${ex.meaning}”`), '?'),
      group.picker, group.el);
    return {
      el,
      isReady: group.isReady,
      key: group.key,
      evaluate: () => ({ correct: group.selected() === ex.answer, solution: ex.tokens[ex.answer].replace(/[.,!?;:"„“”»«()–]/g, ''), solutionLang: 'de', translation: ex.translation || null }),
      lock: () => group.lock(ex.answer),
    };
  },

  // 4 — tap the matching pairs
  match(ex, ui) {
    const byId = new Map(ex.pairs.map(p => [p.id, p]));
    let selL = null, selR = null, matched = 0;
    const leftBtns = [], rightBtns = [];
    const mk = (side, p, i) => {
      const num = side === 'L' ? i + 1 : (i + 6) % 10;
      const b = h('button', { class: 'pair', type: 'button', lang: side === 'L' ? 'de' : 'en', 'aria-pressed': 'false', 'data-id': String(p.id) },
        h('span', { class: 'kbd-num', 'aria-hidden': 'true' }, String(num)), side === 'L' ? p.de : p.en);
      b.addEventListener('click', () => pick(side, b));
      return b;
    };
    ex.pairs.forEach((p, i) => leftBtns.push(mk('L', p, i)));
    ex.right.forEach((id, i) => rightBtns.push(mk('R', byId.get(id), i)));

    function pick(side, b) {
      if (b.disabled) return;
      if (side === 'L') {
        if (selL) selL.setAttribute('aria-pressed', 'false');
        selL = selL === b ? null : b;
        if (selL) {
          selL.setAttribute('aria-pressed', 'true');
          const p = byId.get(Number(b.dataset.id));
          if (p.audio && ui.app.listeningOn()) playUrl(p.audio);
        }
      } else {
        if (selR) selR.setAttribute('aria-pressed', 'false');
        selR = selR === b ? null : b;
        if (selR) selR.setAttribute('aria-pressed', 'true');
      }
      if (selL && selR) {
        const l = selL, r = selR;
        selL = selR = null;
        l.setAttribute('aria-pressed', 'false');
        r.setAttribute('aria-pressed', 'false');
        if (l.dataset.id === r.dataset.id) {
          for (const x of [l, r]) { x.disabled = true; x.classList.add('matched'); }
          matched++;
          announce(`Matched: ${byId.get(Number(l.dataset.id)).de} — ${byId.get(Number(l.dataset.id)).en}`);
          if (matched === ex.pairs.length) setTimeout(ui.complete, 300);
          else focusNextFree();
        } else {
          for (const x of [l, r]) { x.classList.add('flash-wrong'); setTimeout(() => x.classList.remove('flash-wrong'), 500); }
          announce('Not a match. Try again.');
        }
      }
    }
    // Matched buttons become disabled, which drops focus; move it to the next free word.
    function focusNextFree() {
      const a = document.activeElement;
      if (a && a !== document.body && !a.disabled) return;
      [...leftBtns, ...rightBtns].find(x => !x.disabled)?.focus();
    }

    const el = h('div', { class: 'ex' },
      h('div', { class: 'pairs' },
        h('div', { class: 'pair-col', role: 'group', 'aria-label': 'German words' }, leftBtns),
        h('div', { class: 'pair-col', role: 'group', 'aria-label': 'English meanings' }, rightBtns)));
    return {
      el,
      isReady: () => false,
      key: e => {
        if (!/^[0-9]$/.test(e.key)) return false;
        const n = Number(e.key);
        const b = n >= 1 && n <= 5 ? leftBtns[n - 1] : rightBtns[n === 0 ? 4 : n - 6];
        if (!b || b.disabled) return false;
        b.focus();
        pick(leftBtns.includes(b) ? 'L' : 'R', b);
        return true;
      },
      evaluate: () => ({ correct: true, solution: null }),
      lock: () => {},
    };
  },
};

// Word-tile exercise (translate with tiles, or tap what you hear)
function tileExercise(ex, ui, { audio }) {
  const lang = ex.answerLang;
  const placed = [];             // tile ids in answer order
  const bankBtns = new Map();     // id -> button in bank
  const answerRow = h('div', { class: 'tile-answer', role: 'group', 'aria-label': 'Your answer' });
  const bankRow = h('div', { class: 'tile-bank', role: 'group', 'aria-label': 'Word bank' });
  let keyboardMode = !!ui.app.prefs.keyboardTiles;
  const input = textField(lang, 'Type your answer');
  input.addEventListener('input', ui.changed);
  const charRow = lang === 'de' ? charBar(input) : null;
  const typedBox = h('div', { class: 'typed-box' }, input, charRow);

  ex.tiles.forEach((t, i) => {
    const b = h('button', { class: 'tile', type: 'button', lang, 'aria-label': `${t.text}${i < 10 ? `, key ${(i + 1) % 10}` : ''}` },
      i < 10 ? h('span', { class: 'kbd-num', 'aria-hidden': 'true' }, String((i + 1) % 10)) : null, t.text);
    b.addEventListener('click', () => place(t.id));
    bankBtns.set(t.id, b);
    bankRow.append(b);
  });

  const picker = wordPicker(lang, ex.tiles.map(t => {
    const button = bankBtns.get(t.id);
    return { text: t.text, control: button, label: button };
  }), i => place(ex.tiles[i].id), ui.changed, removeLast);

  function place(id) {
    const b = bankBtns.get(id);
    if (!b || b.classList.contains('used') || locked) return;
    picker.reset();
    b.classList.add('used');
    b.disabled = true;
    placed.push(id);
    renderAnswer();
    ui.changed();
  }
  function unplace(id) {
    if (locked) return;
    const i = placed.indexOf(id);
    if (i < 0) return;
    picker.reset();
    placed.splice(i, 1);
    const b = bankBtns.get(id);
    b.classList.remove('used');
    b.disabled = false;
    renderAnswer();
    ui.changed();
  }
  function removeLast() {
    if (!placed.length) return false;
    unplace(placed[placed.length - 1]);
    return true;
  }
  function renderAnswer() {
    clear(answerRow);
    for (const id of placed) {
      const t = ex.tiles.find(x => x.id === id);
      answerRow.append(h('button', { class: 'tile tile-placed', type: 'button', lang, 'aria-label': `${t.text}, remove`, onclick: () => unplace(id) }, t.text));
    }
    if (!placed.length) answerRow.append(h('span', { class: 'tile-empty muted' }, 'Choose words from the bank'));
  }
  renderAnswer();

  const tilesBox = h('div', { class: 'tiles-box' }, answerRow, picker.el, bankRow);
  const toggle = h('button', { class: 'btn btn-ghost btn-small', type: 'button', 'aria-pressed': String(keyboardMode), onclick: () => setMode(!keyboardMode) });
  function setMode(kb) {
    keyboardMode = kb;
    ui.app.prefs.keyboardTiles = kb;
    ui.app.savePrefs();
    picker.reset();
    tilesBox.hidden = kb;
    typedBox.hidden = !kb;
    toggle.textContent = kb ? 'Use word tiles' : 'Type full answer';
    toggle.setAttribute('aria-pressed', String(kb));
    ui.changed();
    (kb ? input : toggle).focus();
  }
  tilesBox.hidden = keyboardMode;
  typedBox.hidden = !keyboardMode;
  toggle.textContent = keyboardMode ? 'Use word tiles' : 'Type full answer';

  let locked = false;
  const audioCtl = audio ? audioButtons(ex, ui.app) : null;
  const el = h('div', { class: 'ex' },
    audioCtl ? audioCtl.el : null,
    !audio && ex.context ? h('p', { class: 'context-tag' }, `(${ex.context})`) : null,
    !audio ? hintSentence(ex.prompt, ex.promptLang, ui.app) : null,
    tilesBox, typedBox,
    h('div', { class: 'mode-row' }, toggle));

  const answerText = () => (keyboardMode ? input.value : placed.map(id => ex.tiles.find(x => x.id === id).text).join(' '));

  return {
    el,
    isReady: () => !picker.pending() && answerText().trim().length > 0,
    focusTarget: () => (keyboardMode ? input : null),
    autoplay: audioCtl ? () => setTimeout(audioCtl.play, 250) : null,
    replay: audioCtl ? slow => (slow ? audioCtl.slow() : audioCtl.play()) : null,
    key: e => {
      if (keyboardMode) return false;
      if (e.key === 'Backspace') return removeLast();
      const i = digitIndex(e);
      if (i >= 0 && i < ex.tiles.length) {
        place(ex.tiles[i].id);
        return true;
      }
      return picker.key(e);
    },
    evaluate: () => {
      const r = evaluateText(answerText(), ex, ui, lang);
      if (audio) r.translation = ex.translation;
      return r;
    },
    lock: () => {
      locked = true;
      input.readOnly = true;
      picker.lock();
      for (const b of answerRow.querySelectorAll('button')) b.disabled = true;
      for (const b of bankBtns.values()) b.disabled = true;
      toggle.disabled = true;
    },
  };
}

export { tokens };
