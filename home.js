// Home uses the application's React instance, dictionary and FSRS scheduler.
export function createHome({
  React,
  useApp,
  go,
  open,
  change,
  modes,
  estimate,
  dayKey,
  dayStart,
  Calendar,
  Play,
  Clock,
  Down,
  Right,
  Check,
  Arrow,
  Chart,
  Speak,
  Name,
  check,
}) {
  const h = React.createElement
  const icon = (element, size = 17) => h(element, { size, 'aria-hidden': true })
  const text = (tag, children, cls) => h(tag, { className: cls }, children)
  const link = (label, action) =>
    h('button', { type: 'button', className: 'link', onClick: action }, label, icon(Right))
  const date = (n, opts) => new Date(n).toLocaleDateString('ru-RU', opts)
  function nextReview(d) {
    let next = Infinity
    for (const unit of d.units) {
      const w = d.wordMap.get(unit.wordId)
      if (w && !w.archived && w.translation && +unit.card.dueAt > d.now)
        next = Math.min(next, +unit.card.dueAt)
    }
    if (!isFinite(next)) return ''
    const when =
      dayKey(next) === dayKey(d.now)
        ? 'сегодня'
        : dayKey(next) === dayKey(dayStart(d.now, 1))
          ? 'завтра'
          : date(next, { day: 'numeric', month: 'long' })
    return (
      'Следующее повторение ' +
      when +
      ' в ' +
      new Date(next).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
    )
  }
  function Plan({ d, prefs, pending }) {
    const { plan, session, running, totals, now } = d
    const entries = running
      ? session.entries.slice(session.done.length).map(({ id, skill }) => ({
          word: d.wordMap.get(id),
          skill,
          unit: d.unitMap.get(id + ':' + skill),
        }))
      : plan
    const count = entries.length
    const fresh = entries.filter((item) => item.word && !d.primary.has(item.word.id)).length
    const day = date(now, { weekday: 'long', day: 'numeric', month: 'long' })
    const due = !count && nextReview(d)
    const hasWords = !!d.active.length
    const ready = hasWords && d.active.length > pending
    const title = running
      ? 'Продолжим занятие?'
      : count
        ? 'План на сегодня'
        : !hasWords
          ? 'Начните со слова'
          : !ready
            ? 'Добавьте перевод'
            : totals.today
              ? 'План выполнен'
              : 'Пока нет заданий'
    const action = running
      ? () => go('session')
      : count
        ? () => d.start()
        : pending
          ? () => go('dictionary', 'Без перевода')
          : hasWords
            ? () => go('dictionary')
            : () => open('add')
    const label = running
      ? 'Продолжить'
      : count
        ? 'Начать обучение'
        : pending
          ? 'К переводам'
          : hasWords
            ? 'Открыть словарь'
            : 'Добавить слово'
    return h(
      'section',
      { className: 'hero' + (!count ? ' rest' : '') },
      h('div', { className: 'hero-date row' }, icon(Calendar, 16), day[0].toUpperCase() + day.slice(1)),
      text('h2', title),
      count
        ? h(
            'div',
            { className: 'metrics' },
            [
              [count - fresh, 'К повторению'],
              [fresh, 'Новых слов'],
              ['≈ ' + estimate(entries) + ' мин', 'На занятие'],
            ].map(([n, name]) => h('div', { key: name }, text('strong', n), text('span', name))),
          )
        : text(
            'p',
            !hasWords
              ? 'Сохраните немецкое слово или фразу, чтобы начать занятие.'
              : !ready
                ? 'В словаре остались слова без перевода. Их можно заполнить вручную.'
                : due || 'Сейчас заданий нет. Можно выбрать другой навык или проверить лимиты в настройках.',
            'rest-note',
          ),
      h(
        'div',
        { className: 'row hero-actions' },
        h(
          'button',
          { className: 'btn primary', onClick: action },
          count && h(Play, { size: 16, fill: 'currentColor' }),
          label,
        ),
        running
          ? text('span', session.done.length + ' из ' + session.entries.length, 'session-step')
          : count
            ? h(
                'label',
                { className: 'duration row' },
                icon(Clock),
                prefs.minutes ? prefs.minutes + ' мин' : 'Без лимита',
                icon(Down),
                h(
                  'select',
                  {
                    'aria-label': 'Длительность',
                    value: prefs.minutes,
                    onChange: (e) => change({ minutes: +e.target.value }),
                  },
                  [5, 10, 15, 30, 0].map((n) =>
                    h('option', { key: n, value: n }, n ? n + ' мин' : 'Без лимита'),
                  ),
                ),
              )
            : ready && h('button', { className: 'duration row', onClick: () => open('settings') }, 'Лимиты'),
      ),
      running &&
        h('progress', {
          value: session.done.length,
          max: session.entries.length,
          'aria-label': 'Прогресс занятия',
        }),
    )
  }
  function Week({ d }) {
    const t = d.totals
    return h(
      'div',
      { className: 'panel progress' },
      h(
        'button',
        { className: 'daily row', onClick: () => go('stats') },
        h('div', { className: 'today-icon' }, icon(Chart, 23)),
        h('div', null, text('strong', t.today.toLocaleString('ru-RU')), text('span', 'Ответов сегодня')),
      ),
      h(
        'div',
        { className: 'week' },
        Array.from({ length: 7 }, (_, i) => {
          const at = dayStart(d.now, i - ((new Date(d.now).getDay() + 6) % 7)),
            n = t.calendar[dayKey(at)] || 0
          return h(
            'div',
            { key: i, className: at === dayStart(d.now) ? 'today' : '', title: date(at) + ' · ' + n },
            text('span', ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'][i]),
            h(
              'div',
              { className: n ? 'checked' : '', 'aria-label': date(at) + ' · ответов ' + n },
              n ? icon(Check, 16) : new Date(at).getDate(),
            ),
          )
        }),
      ),
      h(
        'button',
        { className: 'known row', onClick: () => go('dictionary') },
        h(
          'div',
          null,
          h('strong', null, t.known, ' ', text('span', 'из ' + t.total)),
          text('span', 'Запомнено слов'),
        ),
        icon(Right),
      ),
    )
  }
  function QuickCard({ word, onNext, multiple }) {
    const [answer, type] = React.useState('')
    const [result, reveal] = React.useState(null)
    const full = [word.article, word.lemma].filter(Boolean).join(' ')
    return h(
      'form',
      {
        className: 'quick-card',
        onSubmit: (e) => {
          e.preventDefault()
          if (result) {
            if (multiple) onNext()
            return
          }
          reveal(answer.trim() ? check(answer, [full, word.lemma]) : { message: '' })
        },
      },
      h(
        'div',
        { className: 'between' },
        text('strong', word.translation),
        result ? h(Speak, { text: full }) : text('small', word.pos || word.level),
      ),
      result
        ? h(
            React.Fragment,
            null,
            h(
              'div',
              { className: 'quick-answer' },
              h(
                'button',
                { type: 'button', onClick: () => open('word', word) },
                h(Name, { w: word }),
                icon(Right),
              ),
              result.message && text('p', result.message, result.correct ? 'accent' : 'muted'),
            ),
            word.example &&
              h(
                'div',
                { className: 'example' },
                h('div', { className: 'row' }, text('span', word.example), h(Speak, { text: word.example })),
                text('p', word.exampleRu, 'muted'),
              ),
            h(
              'div',
              { className: 'between' },
              link('Ещё раз', () => {
                type('')
                reveal(null)
              }),
              multiple &&
                h(
                  'button',
                  { type: 'button', className: 'btn primary', onClick: onNext },
                  'Дальше',
                  icon(Right),
                ),
            ),
          )
        : h(
            React.Fragment,
            null,
            h('input', {
              lang: 'de',
              enterKeyHint: 'done',
              placeholder: 'Как это по-немецки?',
              'aria-label': 'Слово по-немецки',
              autoComplete: 'off',
              spellCheck: false,
              autoCorrect: 'off',
              value: answer,
              onChange: (e) => type(e.target.value),
            }),
            h(
              'div',
              { className: 'between' },
              multiple && h('button', { type: 'button', className: 'link', onClick: onNext }, 'Пропустить'),
              h(
                'button',
                { type: 'submit', className: 'btn' },
                answer.trim() ? 'Проверить' : 'Показать перевод',
              ),
            ),
          ),
    )
  }
  function QuickPractice({ d, ready }) {
    const [kind, pick] = React.useState('recent')
    const [cursor, move] = React.useState(0)
    const lists = React.useMemo(() => {
      const latest = new Map()
      for (const r of d.reviews) if (!latest.has(r.after.id)) latest.set(r.after.id, r)
      const missed = new Set(
        Array.from(latest.values())
          .filter((r) => !r.correct)
          .map((r) => r.wordId),
      )
      return {
        recent: ready.slice(0, 20),
        saved: ready.filter((w) => w.favorite),
        mistakes: ready.filter((w) => missed.has(w.id)),
      }
    }, [d.reviews, ready])
    const keys = Object.keys(lists).filter((k) => lists[k].length)
    const selected = keys.includes(kind) ? kind : 'recent'
    const list = lists[selected]
    if (!list.length) return null
    const word = list[cursor % list.length]
    return h(
      'section',
      { className: 'quick-panel panel' },
      h('div', { className: 'between' }, text('h2', 'Разминка'), text('small', 'Без оценок')),
      keys.length > 1 &&
        h(
          'div',
          { className: 'quick-tabs' },
          keys.map((k) =>
            h(
              'button',
              {
                key: k,
                'aria-pressed': k === selected,
                onClick: () => {
                  pick(k)
                  move(0)
                },
              },
              { recent: 'Последние', saved: 'Избранное', mistakes: 'Ошибки' }[k],
            ),
          ),
        ),
      h(QuickCard, {
        key: selected + word.id,
        word,
        multiple: list.length > 1,
        onNext: () => move((i) => i + 1),
      }),
    )
  }
  return function Home({ d }) {
    const [expanded, toggle] = React.useState(false)
    const prefs = useApp((s) => s.prefs)
    const ready = React.useMemo(() => d.active.filter((w) => w.translation.trim()), [d.active])
    const pending = d.active.length - ready.length
    return h(
      'div',
      { className: 'home' },
      h(Plan, { d, prefs, pending }),
      !!pending &&
        h(
          'button',
          { className: 'pending-link between', onClick: () => go('dictionary', 'Без перевода') },
          'Без перевода · ' + pending,
          icon(Right),
        ),
      h(
        'div',
        { className: 'between section-title' },
        text('h2', 'Режимы практики'),
        h(
          'button',
          {
            className: 'link',
            onClick: () => toggle(!expanded),
            'aria-expanded': expanded,
            'aria-controls': 'skills',
          },
          expanded ? 'Свернуть' : 'Все режимы',
          h(Down, { size: 17, className: expanded ? 'rotate-180' : '' }),
        ),
      ),
      h(
        'div',
        { className: 'mode-grid', id: 'skills' },
        modes
          .slice(0, expanded ? undefined : 4)
          .map(([skill, Icon, name, description, color]) =>
            h(
              'button',
              { key: skill, className: 'mode panel', onClick: () => d.start(skill) },
              h(
                'div',
                { className: 'between' },
                h(
                  'div',
                  { className: 'mode-icon', style: { backgroundColor: color + '1c', color } },
                  icon(Icon, 24),
                ),
                icon(Arrow, 17),
              ),
              text('strong', name),
              text('span', description),
            ),
          ),
      ),
      h(
        'div',
        { className: 'between section-title' },
        text('h2', 'Мой прогресс'),
        link('Статистика', () => go('stats')),
      ),
      h(Week, { d }),
      h(
        'div',
        { className: 'home-extra' },
        h(QuickPractice, { d, ready }),
        !!d.active.length &&
          h(
            'section',
            { className: 'panel recent' },
            h(
              'div',
              { className: 'between' },
              text('h2', 'Недавние слова'),
              link('Словарь', () => go('dictionary')),
            ),
            d.active
              .slice(0, 4)
              .map((w) =>
                h(
                  'div',
                  { className: 'row', key: w.id },
                  h(
                    'button',
                    { onClick: () => open('word', w) },
                    h(Name, { w }),
                    text('span', w.translation || 'В очереди', 'muted'),
                  ),
                  h(Speak, { text: [w.article, w.lemma].filter(Boolean).join(' ') }),
                ),
              ),
          ),
      ),
    )
  }
}
