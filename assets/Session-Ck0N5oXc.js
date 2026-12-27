// Reuse the app's React instance, dictionary and FSRS scheduler.
import { a as React, m as motion } from './motion-DQRCoYOL.js'
import {
  c as X,
  F as go,
  f as full,
  E as grades,
  B as date,
  o as open,
  X as Close,
  j as db,
  u as useApp,
  G as unitFor,
  H as drill,
  I as voices,
  J as speak,
  K as intervals,
  s as skills,
  N as Name,
  d as Speak,
  V as Volume,
  M as Microphone,
  b as ai,
  S as Sparkles,
  D as Details,
  L as undoReview,
  z as report,
  O as check,
  Q as grade,
} from './index-DW00zF2_.js'
import { A as Back } from './arrow-left-CePismvY.js'
const { createElement: h, useState, useRef, useEffect } = React
const G = {
  name: 'circle-check',
  size: 24,
  node: [
    ['circle', { cx: '12', cy: '12', r: '10', key: '1mglay' }],
    ['path', { d: 'm16 9-5.5 5.5L8 12', key: 'xofnsj' }],
  ],
  aliases: ['check-circle-2'],
}
const Complete = X(G),
  U = {
    name: 'lightbulb',
    size: 24,
    node: [
      [
        'path',
        {
          d: 'M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5',
          key: '1gvzjb',
        },
      ],
      ['path', { d: 'M9 18h6', key: 'x1upvd' }],
      ['path', { d: 'M10 22h4', key: 'ceow96' }],
    ],
  }
const Hint = X(U),
  P = {
    name: 'undo-2',
    size: 24,
    node: [
      ['path', { d: 'M9 14 4 9l5-5', key: '102s5s' }],
      ['path', { d: 'M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11', key: '1hiwst' }],
    ],
  }
const Undo = X(P)
const button = (label, onClick, css = 'link', props = {}) =>
  h('button', { className: css, type: 'button', onClick, ...props }, label)
const icon = (Icon) => h(Icon, { size: 17, 'aria-hidden': true })
const withIcon = (Icon, label) => h(React.Fragment, null, icon(Icon), label)
const save = (value) => db.meta.put({ key: 'session', value })

// Every edit, including skip, end and undo, is conditional on the same
// persisted session. A tab with an old card must never rewind a newer session.
async function update(session, run) {
  await db.transaction('rw', db.meta, db.units, db.reviews, db.words, async () => {
    const live = (await db.meta.get('session'))?.value
    if (JSON.stringify(live) !== JSON.stringify(session))
      throw Error('Сессия уже изменилась. Обновите страницу.')
    await run()
  })
}

// Keep the current position when the dictionary changes between two sessions.
function UnavailableCard({ word }) {
  const found = word && !word.deleted
  const archived = found && word.archived
  const message = !found
    ? 'Этого слова больше нет в словаре.'
    : archived
      ? 'Слово в архиве. Откройте карточку и нажмите «Вернуть», чтобы продолжить.'
      : !word.translation.trim()
        ? 'Добавьте перевод, чтобы продолжить занятие.'
        : 'Для этого задания в карточке не хватает данных. Проверьте формы слова и примеры.'
  return h(
    'section',
    { className: 'panel stack practice-unavailable' },
    found && h('h2', null, h(Name, { w: word })),
    h('p', { role: 'status' }, message),
    found &&
      button(
        archived ? 'Открыть карточку' : 'Изменить карточку',
        () => open(archived ? 'word' : 'edit', word),
        'btn primary',
      ),
    h('small', null, 'Можно пропустить задание без оценки.'),
  )
}

export default function SessionView({ d }) {
  const s = d.session
  const modal = useApp((state) => state.modal)
  const [skipped, markSkipped] = useState()
  const [busy, wait] = useState(false)
  const saving = useRef(false)
  const index = s?.done.length || 0
  const entry = s?.entries[index]
  const word = entry && d.wordMap.get(entry.id)
  const key = entry?.id + ':' + entry?.skill + ':' + index + ':' + word?.updatedAt
  const last = s?.done.length ? d.reviews.find((r) => r.id === s.done.at(-1)) : null
  const finished = s?.finished || index === s?.entries.length
  const canRestore = skipped && JSON.stringify(skipped.after) === JSON.stringify(s)
  async function commit(run) {
    if (saving.current) return
    saving.current = true
    wait(true)
    try {
      await update(s, run)
    } catch (error) {
      report(error)
    } finally {
      saving.current = false
      wait(false)
    }
  }
  async function skip() {
    const after = { ...s, entries: s.entries.filter((_, i) => i !== index) }
    await commit(async () => {
      await save(after)
      markSkipped({ before: s, after })
    })
  }
  function undo() {
    return commit(async () => {
      if (canRestore) {
        await save(skipped.before)
        markSkipped(undefined)
      } else if (last) {
        await undoReview(last)
        await save({ ...s, done: s.done.slice(0, -1), finished: false })
      }
    })
  }
  useEffect(() => {
    function shortcut(event) {
      if (
        !modal &&
        !busy &&
        (last || canRestore) &&
        !event.repeat &&
        !event.shiftKey &&
        !event.altKey &&
        (event.ctrlKey || event.metaKey) &&
        event.code === 'KeyZ' &&
        !event.target.closest('input,textarea,select,[contenteditable]')
      ) {
        event.preventDefault()
        void undo()
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  })
  if (!s) return button('К плану', () => go('learn'), 'btn')
  const undoButton =
    (canRestore || last) &&
    button(withIcon(Undo, canRestore ? 'Отменить пропуск' : 'Отменить оценку'), undo, 'link', {
      disabled: busy,
      title: 'Ctrl / ⌘ + Z',
    })
  if (finished) {
    const ids = new Set(s.done)
    const reviews = d.reviews.filter((r) => ids.has(r.id)).reverse()
    const failures = reviews.filter((r) => !r.correct)
    const resume = !!s.finished && entry
    const firstDue = reviews.reduce((first, r) => Math.min(first, +r.after.card.dueAt), Infinity)
    return h(
      'section',
      { className: 'panel session stack practice-summary' },
      h(Complete, { className: 'accent mx-auto', size: 42 }),
      h('h2', null, 'Занятие завершено'),
      h(
        'div',
        { className: 'grid grid-cols-3 gap-2' },
        [
          [reviews.length, 'Проверено'],
          [reviews.length - failures.length, 'Верно'],
          [failures.length, 'Ошибок'],
        ].map(([n, label]) =>
          h('div', { key: label }, h('h2', null, n), h('p', { className: 'muted' }, label)),
        ),
      ),
      h(
        'p',
        { className: 'muted' },
        !reviews.length
          ? 'Оценок нет. Расписание не изменилось.'
          : firstDue <= Date.now()
            ? 'Уже пора закрепить часть слов. Вернитесь к плану.'
            : 'Следующее повторение — ' + date(firstDue) + '.',
      ),
      h(
        'div',
        { className: 'row flex-wrap justify-center' },
        resume &&
          button('Продолжить', () => commit(() => save({ ...s, finished: false })), 'btn primary', {
            disabled: busy,
          }),
        button('К плану', () => go('learn'), resume ? 'btn' : 'btn primary'),
        failures.length > 0 && button('К преподавателю', () => go('tutor'), 'btn'),
        undoButton,
      ),
      reviews.length > 0 &&
        h(
          'div',
          { className: 'text-left' },
          h('h3', null, failures.length ? 'Сначала — сложные слова' : 'Результаты'),
          [...failures, ...reviews.filter((r) => r.correct)].map((r) => {
            const w = d.wordMap.get(r.wordId)
            return (
              w &&
              h(
                'button',
                { className: 'between w-full py-3', key: r.id, onClick: () => open('word', w) },
                h('strong', { lang: 'de', className: r.correct ? '' : 'danger' }, full(w)),
                h('small', null, r.error || grades[r.rating - 1], ' · ', date(+r.after.card.dueAt)),
              )
            )
          }),
        ),
    )
  }
  const available =
    word &&
    !word.archived &&
    !word.deleted &&
    word.translation.trim() &&
    (!['grammar', 'article', 'cloze', 'context'].includes(entry.skill) || drill(word, entry.skill))
  return h(
    'div',
    { className: 'study stack' },
    h(
      'div',
      { className: 'between' },
      button(withIcon(Back, 'К плану'), () => go('learn'), 'link', {
        title: 'Сохранить занятие и выйти',
      }),
      h('span', { 'aria-live': 'polite' }, index + 1, ' из ', s.entries.length),
      button(withIcon(Close, 'Завершить'), () => commit(() => save({ ...s, finished: true })), 'link', {
        disabled: busy,
      }),
    ),
    h('progress', {
      value: index,
      max: s.entries.length,
      className: 'w-full',
      'aria-label': 'Выполнено заданий',
    }),
    available
      ? h(Question, {
          key,
          word,
          session: s,
          skill: entry.skill,
          unit: unitFor(d.unitMap, word, entry.skill),
          busy,
          commit,
        })
      : h(UnavailableCard, { word }),
    h(
      'div',
      { className: 'between flex-wrap practice-footer' },
      undoButton,
      button('Пропустить', skip, 'link ml-auto', {
        disabled: busy,
        title: 'Оставить в плане без оценки',
      }),
    ),
  )
}

function hintText(word, skill, model, reps) {
  if (skill === 'sentence') return word.translation
  if (skill === 'article') return { der: 'Мужской род', die: 'Женский род', das: 'Средний род' }[model]
  if (skill === 'recall' || skill === 'spell') {
    const task = drill(word, 'cloze', reps)
    if (task && reps < 2) return task.prompt.split(' · ')[0]
  }
  const source = skill === 'recall' || skill === 'spell' ? word.lemma : model
  const length = Math.max(1, Math.min(source.length - 1, Math.ceil(source.length / (reps ? 6 : 4))))
  return source.slice(0, length) + '…'
}

// Only use a supplemental example when both parts of the pair are explicit.
// Let the existing drill builder decide whether a gap can be made safely.
function scenarios(word, skill) {
  if (skill !== 'cloze' && skill !== 'context') return []
  const pairs = [
    [word.example, word.exampleRu],
    [word.context, word.contextRu],
  ]
  for (const line of (word.examples || '').split('\n')) {
    const parts = line.split(' — ')
    if (parts.length === 2 && /[a-z]/i.test(parts[0]) && /[а-яё]/i.test(parts[1])) pairs.push(parts)
  }
  const result = []
  for (const [example, exampleRu] of pairs) {
    if (!example || result.some((item) => item.example === example)) continue
    const task = drill({ ...word, example, exampleRu, context: '', contextRu: '' }, skill)
    if (task) result.push({ task, example, exampleRu })
  }
  return result
}

function Question({ word, session, skill, unit, busy, commit }) {
  const { prefs, modal } = useApp()
  const [input, type] = useState('')
  const [hint, help] = useState(false)
  const [answer, setAnswer] = useState()
  const [checking, wait] = useState(false)
  const [selfCheck, offerSelfCheck] = useState(false)
  const [covered, hide] = useState(false)
  const [offset, switchScene] = useState(0)
  const [audio, setAudio] = useState(() => voices().length > 0)
  const request = useRef()
  const field = useRef()
  const touch = useRef()
  const card = useRef()
  const reps = unit?.card.reps || 0
  const options = React.useMemo(() => scenarios(word, skill), [word, skill])
  const scene = options.length ? options[(reps + offset) % options.length] : undefined
  const task = scene?.task || drill(word, skill, reps)
  const expected = task?.answer || [full(word), word.lemma]
  const model = typeof expected === 'string' ? expected : expected[0]
  const read = skill === 'read',
    listen = skill === 'listen',
    sentence = skill === 'sentence',
    spell = skill === 'spell',
    article = skill === 'article'
  const prompt =
    task?.prompt ||
    (sentence
      ? 'Составьте предложение со словом ' + full(word)
      : listen
        ? 'Запишите, что услышали'
        : word.translation)
  const showWord = read || (spell && !covered)
  const disabled = busy || checking
  const missed = answer && !answer.correct
  const times = answer ? intervals(unit, prefs.retention) : []
  const firstExample = scene?.example || word.example || word.context
  const otherExamples = (word.examples || '')
    .split('\n')
    .filter((line) => !line.startsWith(firstExample + ' — '))
    .join('\n')
  const extra = [
    [word.example, word.exampleRu],
    [word.context, word.contextRu],
  ].filter(([de]) => de && de !== firstExample)
  const moreExamples = otherExamples || word.collocations || word.meanings || extra.length > 0
  const shortWord = {
    ...word,
    examples: '',
    collocations: '',
    meanings: '',
    example: firstExample,
    exampleRu: scene?.exampleRu ?? (word.example ? word.exampleRu : word.contextRu),
    context: '',
    contextRu: '',
  }
  useEffect(() => {
    const main = card.current?.closest('main')
    if (main) main.scrollTop = 0
    if (window.scrollY) window.scrollTo(0, 0)
    return () => request.current?.abort()
  }, [])
  useEffect(() => {
    if (field.current && matchMedia('(hover:hover) and (pointer:fine)').matches)
      field.current.focus({ preventScroll: true })
  }, [covered, offset])
  useEffect(() => {
    let played = false
    function refresh() {
      const ready = voices().length > 0
      setAudio(ready)
      if (!played && ready && (listen || (prefs.auto && read))) {
        played = true
        speak(full(word))
      }
    }
    refresh()
    window.speechSynthesis?.addEventListener?.('voiceschanged', refresh)
    return () => {
      window.speechSynthesis?.removeEventListener?.('voiceschanged', refresh)
      window.speechSynthesis?.cancel?.()
    }
  }, [listen, read, prefs.auto, word.id])
  async function verify(value = input, assisted = false, manual = false) {
    if (disabled || request.current || (listen && !audio)) return
    if ((sentence || assisted) && ai.enabled && value.trim() && !manual) {
      const controller = new AbortController()
      request.current = controller
      wait(true)
      try {
        const result = await ai.run(
          'check',
          {
            word: full(word),
            answer: value,
            prompt,
            level: prefs.level,
            expected: sentence ? word.translation : model,
          },
          controller.signal,
        )
        const errors = {
          article: 'Артикль',
          typo: 'Опечатка',
          grammar: 'Грамматика',
          meaning: 'Значение',
          wrong: 'Другой ответ',
        }
        if (!controller.signal.aborted)
          setAnswer({
            correct: ['correct', 'synonym'].includes(result.kind),
            error: errors[result.kind],
            message: [result.explanation, result.correction].filter(Boolean).join(' · '),
          })
      } catch (error) {
        if (!controller.signal.aborted) report(error)
        offerSelfCheck(true)
      } finally {
        request.current = null
        wait(false)
      }
      return
    }
    if (read) setAnswer({ correct: true })
    else if (!value.trim())
      setAnswer({
        correct: false,
        error: 'Нет ответа',
        message: 'Сравните с образцом. Если вспомнили сами, засчитайте ответ.',
      })
    else if (sentence)
      setAnswer({
        correct: true,
        message: firstExample
          ? 'Сравните свой вариант с примером и оцените себя.'
          : 'Оцените свой вариант самостоятельно.',
      })
    else setAnswer(check(value, expected))
  }
  function rate(n) {
    if (!answer || disabled || (missed && n !== 1)) return
    return commit(async () => {
      const event = grade({ word, skill, unit }, n, prefs.retention, answer.error)
      const current = await db.units.get(event.after.id)
      const saved = await db.words.get(word.id)
      if (
        !saved ||
        saved.archived ||
        saved.updatedAt !== word.updatedAt ||
        current?.updatedAt !== unit?.updatedAt
      )
        throw Error('Карточка уже изменилась. Обновите страницу.')
      await db.reviews.add(event)
      await db.units.put(event.after)
      await save({ ...session, done: [...session.done, event.id] })
    })
  }
  useEffect(() => {
    function key(event) {
      if (
        modal ||
        disabled ||
        event.defaultPrevented ||
        event.repeat ||
        event.isComposing ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.target.closest('input,textarea,select,[contenteditable]')
      )
        return
      if (answer && /^[1-4]$/.test(event.key)) {
        event.preventDefault()
        void rate(+event.key)
      }
      if (
        !answer &&
        showWord &&
        [' ', 'Enter'].includes(event.key) &&
        !event.target.closest('button,summary')
      ) {
        event.preventDefault()
        if (read) void verify()
        else hide(true)
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  function insert(letter) {
    const el = field.current
    const position = el.selectionStart ?? input.length
    type(input.slice(0, position) + letter + input.slice(el.selectionEnd ?? position))
    el.focus({ preventScroll: true })
    requestAnimationFrame(() => el.setSelectionRange(position + 1, position + 1))
  }
  const submitLabel = !input.trim()
    ? 'Показать ответ'
    : sentence && !ai.enabled
      ? 'Сравнить с примером'
      : 'Проверить'
  const submit = h(
    'form',
    {
      className: 'stack',
      onSubmit: (event) => {
        event.preventDefault()
        void verify()
      },
    },
    article &&
      h(
        'div',
        { className: 'row justify-center practice-articles' },
        ['der', 'die', 'das'].map((t) =>
          button(
            t,
            () => {
              type(t)
              void verify(t)
            },
            'btn ' + t,
            { key: t },
          ),
        ),
      ),
    h(
      'div',
      { className: 'row' },
      h('input', {
        ref: field,
        'aria-label': 'Ваш ответ',
        placeholder:
          skill === 'context' ? 'Ответ по-русски' : article ? 'Введите артикль' : 'Ответ по-немецки',
        autoComplete: 'off',
        autoCapitalize: 'none',
        autoCorrect: 'off',
        spellCheck: false,
        enterKeyHint: 'done',
        value: input,
        disabled: checking,
        onChange: (event) => type(event.target.value),
      }),
      skill !== 'context' && !checking && h(Microphone, { onText: type }),
    ),
    h(
      'div',
      { className: 'between practice-tools' },
      !article &&
        skill !== 'context' &&
        h(
          'div',
          { className: 'row practice-letters' },
          ['ä', 'ö', 'ü', 'ß'].map((t) =>
            button(t, () => insert(t), 'btn', {
              key: t,
              onMouseDown: (event) => event.preventDefault(),
              disabled: checking,
            }),
          ),
        ),
      button(withIcon(Hint, hint ? 'Скрыть' : 'Подсказка'), () => help(!hint), 'link', {
        'aria-expanded': hint,
      }),
    ),
    hint && h('p', { className: 'muted', role: 'status' }, hintText(word, skill, model, reps)),
    options.length > 1 &&
      !input &&
      button(
        'Другой пример',
        () => {
          switchScene(offset + 1)
          help(false)
        },
        'link mx-auto',
        { disabled },
      ),
    checking
      ? button(
          'Отменить проверку',
          (event) => {
            // Do not let the restored submit button re-send the same request.
            event.preventDefault()
            request.current?.abort()
            offerSelfCheck(true)
          },
          'btn',
          { key: 'cancel' },
        )
      : h('button', { type: 'submit', className: 'btn primary' }, submitLabel),
    selfCheck && sentence && !checking && button('Оценить самостоятельно', () => verify(input, false, true)),
  )
  const toggle = () =>
    setAnswer(
      answer.correct
        ? { correct: false, error: 'Самооценка', message: 'Отмечено как ошибка.' }
        : { correct: true, message: 'Ответ засчитан.' },
    )
  return h(
    'section',
    {
      className: 'panel session stack practice-card',
      ref: card,
      onTouchStart: (event) => {
        touch.current = event.touches.length === 1 ? event.touches[0] : null
      },
      onTouchEnd: (event) => {
        const initial = touch.current,
          end = event.changedTouches[0]
        if (
          initial &&
          end &&
          read &&
          !answer &&
          Math.abs(end.clientX - initial.clientX) > 95 &&
          Math.abs(end.clientY - initial.clientY) < 45
        )
          void verify()
      },
    },
    h(
      'div',
      { className: 'between practice-meta' },
      h('span', { className: 'muted' }, skills[skill]),
      h('small', null, [word.level, word.collection].filter(Boolean).join(' · ')),
    ),
    !answer
      ? h(
          'div',
          { className: 'question stack' },
          showWord
            ? h(
                'div',
                { className: 'stack items-center' },
                h('h2', null, h(Name, { w: word })),
                h(Speak, { text: full(word) }),
              )
            : h('h2', { className: prompt.length > 38 ? 'long' : '' }, prompt),
          listen &&
            (audio
              ? button(withIcon(Volume, 'Прослушать'), () => speak(full(word)), 'btn mx-auto')
              : h(
                  'div',
                  { className: 'stack' },
                  h(
                    'p',
                    { className: 'muted' },
                    'Нет немецкого голоса. Установите голос Deutsch на устройстве или пропустите задание без оценки.',
                  ),
                  button(
                    'Проверить голоса',
                    () => {
                      setAudio(voices().length > 0)
                      speak(full(word))
                    },
                    'btn',
                  ),
                )),
          showWord
            ? button(
                read ? 'Показать ответ' : 'Скрыть и написать',
                () => (read ? verify() : hide(true)),
                'btn primary',
                { title: 'Пробел или Enter', 'aria-keyshortcuts': 'Space Enter' },
              )
            : (!listen || audio) && submit,
        )
      : h(
          motion.div,
          {
            className: 'stack practice-back',
            initial: { opacity: 0, y: 4 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.15 },
          },
          input && h('p', { className: 'muted' }, 'Ваш ответ · ', input),
          answer.message &&
            h('p', { className: answer.correct ? 'accent' : 'danger', role: 'status' }, answer.message),
          !read &&
            h(
              'div',
              { className: 'row flex-wrap justify-center' },
              button(answer.correct ? 'Отметить ошибку' : 'Засчитать ответ', toggle, 'link', {
                disabled,
              }),
              missed &&
                input &&
                ai.enabled &&
                (checking
                  ? button('Отменить проверку', () => request.current?.abort())
                  : button(withIcon(Sparkles, 'Проверить с ИИ'), () => verify(input, true))),
            ),
          task && !article && skill !== 'context' && h('h3', { className: 'practice-solution' }, model),
          h('h2', { className: 'row justify-center' }, h(Name, { w: word }), h(Speak, { text: full(word) })),
          h('h3', null, word.translation),
          h(Details, { w: shortWord }),
          moreExamples &&
            h(
              'details',
              null,
              h('summary', null, 'Другие примеры и значения'),
              word.meanings && h('p', null, word.meanings),
              extra.map(([de, ru]) =>
                h(
                  'div',
                  { className: 'example', key: de },
                  h('div', { className: 'row' }, h('span', { lang: 'de' }, de), h(Speak, { text: de })),
                  h('p', { className: 'muted' }, ru),
                ),
              ),
              otherExamples && h('p', { className: 'whitespace-pre-line' }, otherExamples),
              word.collocations && h('p', null, word.collocations),
            ),
          missed && h('p', { className: 'muted practice-guidance' }, 'Для повторения нажмите «Забыл».'),
          h(
            'div',
            {
              className: 'ratings',
              role: 'group',
              'aria-label': 'Оцените, насколько легко вспомнили ответ',
            },
            grades.map((label, i) =>
              h(
                'button',
                {
                  className: 'btn',
                  type: 'button',
                  title: String(i + 1),
                  'aria-keyshortcuts': String(i + 1),
                  key: label,
                  disabled: disabled || (!!missed && i !== 0),
                  onClick: () => rate(i + 1),
                },
                label,
                h('small', null, times[i]),
              ),
            ),
          ),
        ),
  )
}
