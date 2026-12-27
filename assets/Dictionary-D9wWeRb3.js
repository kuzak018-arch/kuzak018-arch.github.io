import { a as i, j as a } from "./motion-DQRCoYOL.js";
import {
  an as lookup,
  c as v,
  n as B,
  u as Q,
  f as j,
  o as g,
  P as T,
  s as X,
  a as Y,
  S as Z,
  b as ee,
  e as ae,
  N as te,
  d as se,
  g as le,
  h as H,
  m as ne,
  i as ie,
  j as w,
  k as ce,
  l as oe,
} from "./index-DW00zF2_.js";
import { c as re, S as de, m as V } from "./Editor-DAVhr06O.js";
import { F as he } from "./file-up-BsWWyXAy.js";
import "./react-SvoatAUp.js";
import "./data-C03P0CqY.js";
const L = {
  name: "arrow-down-up",
  size: 24,
  node: [
    ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
    ["path", { d: "M7 20V4", key: "1yoxec" }],
    ["path", { d: "m21 8-4-4-4 4", key: "1c9v7m" }],
    ["path", { d: "M17 4v16", key: "7dpous" }],
  ],
};
L.node;
const pe = v(L),
  P = {
    name: "search",
    size: 24,
    node: [
      ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
      ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
    ],
  };
P.node;
const ue = v(P),
  $ = {
    name: "sliders-horizontal",
    size: 24,
    node: [
      ["path", { d: "M10 5H3", key: "1qgfaw" }],
      ["path", { d: "M12 19H3", key: "yhmn1j" }],
      ["path", { d: "M14 3v4", key: "1sua03" }],
      ["path", { d: "M16 17v4", key: "1q0r14" }],
      ["path", { d: "M21 12h-9", key: "1o4lsq" }],
      ["path", { d: "M21 19h-5", key: "1rlt1p" }],
      ["path", { d: "M21 5h-7", key: "1oszz2" }],
      ["path", { d: "M8 10v4", key: "tgpxqk" }],
      ["path", { d: "M8 12H3", key: "a7s4jb" }],
    ],
  };
$.node;
const me = v($),
  A = {
    name: "square-check-big",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344",
          key: "2acyp4",
        },
      ],
      ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }],
    ],
    aliases: ["check-square"],
  };
A.node;
const fe = v(A),
  E = {
    pos: "",
    article: "",
    level: "",
    state: "",
    tag: "",
    collection: "",
    difficulty: "",
  };
const el = i.createElement;
const tagsOf = (word) =>
  word.tags
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
const fold = (value) =>
  B(value)
    .replaceAll("ё", "е")
    .replaceAll("ß", "ss")
    .replaceAll("ä", "a")
    .replaceAll("ö", "o")
    .replaceAll("ü", "u");
const tabs = ["Все", "Избранное", "Без перевода", "Архив"];
const names = {
  collection: "Коллекция",
  tag: "Тег",
  article: "Артикль",
  pos: "Часть речи",
  level: "Уровень",
  state: "Состояние",
  difficulty: "Сложность",
};
const hints = {
  Все: ["Пока нет слов", "Добавьте первое слово на немецком или русском."],
  Избранное: [
    "Избранное пока пусто",
    "Нажмите звёздочку рядом со словом, чтобы сохранить его здесь.",
  ],
  "Без перевода": [
    "Все карточки переведены",
    "Здесь появятся слова, которые вы сохраните без перевода.",
  ],
  Архив: [
    "В архиве пусто",
    "Откройте карточку и нажмите «В архив», чтобы временно убрать её из занятий.",
  ],
};
function difficulty(unit) {
  const score = unit?.card.difficulty;
  return !score
    ? "Без оценок"
    : score < 4
      ? "Низкая"
      : score < 7
        ? "Средняя"
        : "Высокая";
}
function Dictionary({ d }) {
  const [query, search] = i.useState("");
  const initial = Q((s) => s.filter);
  const [filter, apply] = i.useState(() => ({
      ...E,
      state: initial === "Новые" ? ce[0] : ce.includes(initial) ? initial : "",
    })),
    [expanded, expand] = i.useState(false);
  const [tab, select] = i.useState(tabs.includes(initial) ? initial : tabs[0]),
    [sort, order] = i.useState("По дате");
  const [limit, more] = i.useState(60),
    [mode, choose] = i.useState("mixed");
  const [ids, pick] = i.useState(new Set()),
    [batch, toggle] = i.useState(false);
  const [action, setAction] = i.useState("collection"),
    [saving, lock] = i.useState(false);
  const busy = Q((state) => state.busy),
    input = i.useRef(null);
  const activeFilters = Object.entries(filter).filter(([, v]) => !!v);
  const index = i.useMemo(
    () =>
      d.words.map((word) => ({
        word,
        text: fold(
          [
            j(word),
            word.original,
            word.plural,
            word.present,
            word.past,
            word.participle,
            word.translation,
            word.meanings,
            word.contextMeaning,
            word.collection,
            word.tags,
          ].join(" "),
        ),
        tags: tagsOf(word),
      })),
    [d.words],
  );
  const result = i.useMemo(() => {
    const q = fold(query),
      lemma = q ? lookup(query)?.lemma : undefined,
      parts = q.split(" ");
    const errors = new Map(
      d.totals.difficult.map((r) => [r.word.id, r.errors]),
    );
    const rows = [];
    for (const { word, text, tags } of index) {
      if (
        !!word.archived !== (tab === "Архив") ||
        (tab === "Избранное" && !word.favorite) ||
        (tab === "Без перевода" && !word.pending)
      )
        continue;
      if (q && word.lemma !== lemma && !parts.every((t) => text.includes(t)))
        continue;
      const unit = d.primary.get(word.id);
      if (
        (filter.collection && word.collection !== filter.collection) ||
        (filter.article && word.article !== filter.article) ||
        (filter.level && word.level !== filter.level) ||
        (filter.pos && word.pos !== filter.pos) ||
        (filter.state && le(unit) !== filter.state) ||
        (filter.difficulty && difficulty(unit) !== filter.difficulty) ||
        (filter.tag && !tags.includes(filter.tag))
      )
        continue;
      rows.push(word);
    }
    if (sort === "По ошибкам")
      rows.sort((a, b) => (errors.get(b.id) || 0) - (errors.get(a.id) || 0));
    if (sort === "По прогрессу")
      rows.sort(
        (a, b) =>
          (d.primary.get(b.id)?.card.stability || 0) -
          (d.primary.get(a.id)?.card.stability || 0),
      );
    if (sort === "По алфавиту")
      rows.sort((a, b) => a.lemma.localeCompare(b.lemma, "de"));
    return rows;
  }, [index, query, filter, tab, sort, d.primary, d.totals]);
  const chosen = result.filter((w) => ids.has(w.id));
  const pending = tab === "Без перевода" ? result : [];
  const filtered = activeFilters.length || query.trim();
  const ready = (chosen.length ? chosen : result).filter((w) =>
    w.translation.trim(),
  );
  function resetSelection() {
    more(60);
    pick(new Set());
  }
  function reset() {
    search("");
    select("Все");
    apply(E);
    expand(false);
    toggle(false);
    resetSelection();
  }
  function update(value) {
    search(value);
    resetSelection();
  }
  function setFilter(k, v) {
    apply({ ...filter, [k]: v });
    resetSelection();
  }
  function mark(id) {
    const next = new Set(ids);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    pick(next);
  }
  function add() {
    g("add", {
      original: query.trim(),
      collection: filter.collection,
      tags: filter.tag,
    });
  }
  function dropdown(key, values) {
    return el(
      "label",
      { key },
      names[key],
      el(
        "select",
        { value: filter[key], onChange: (e) => setFilter(key, e.target.value) },
        el("option", { value: "" }, "Все"),
        [...new Set(values.filter(Boolean))].map((v) =>
          el("option", { key: v }, v),
        ),
      ),
    );
  }
  async function bulk() {
    if (!chosen.length || saving) return;
    const keys = chosen.map((w) => w.id);
    lock(true);
    try {
      if (action === "merge") {
        if (keys.length !== 2) return H("Выберите две карточки");
        if (
          !confirm(
            "Перенести историю и недостающие поля из «" +
              j(chosen[1]) +
              "» в «" +
              j(chosen[0]) +
              "» и удалить вторую запись «" +
              j(chosen[1]) +
              "»?",
          )
        )
          return;
        await ne(keys[0], keys[1]);
      } else if (action === "delete") {
        if (
          !confirm(
            "Удалить выбранные карточки с историей? Количество — " +
              keys.length +
              ". Отменить удаление нельзя.",
          )
        )
          return;
        await ie(keys);
      } else {
        const value =
          action === "collection"
            ? prompt("Название коллекции")?.trim()
            : action === "tags"
              ? prompt("Добавить тег")?.trim()
              : undefined;
        if (["collection", "tags"].includes(action) && !value) return;
        await w.transaction("rw", w.words, async () => {
          for (const id of keys) {
            const item = await w.words.get(id);
            if (!item) throw Error("Карточка удалена. Обновите список.");
            const patch =
              action === "collection"
                ? { collection: value }
                : action === "tags"
                  ? { tags: [...new Set([...tagsOf(item), value])].join(", ") }
                  : action === "favorite"
                    ? { favorite: true }
                    : { archived: tab !== "Архив" };
            if ((patch.tags || patch.collection || "").length > 8000)
              throw Error("Значение слишком длинное");
            await V(item, patch);
          }
        });
      }
      resetSelection();
      toggle(false);
      setAction("collection");
      H("Словарь обновлён");
    } catch (reason) {
      H(
        reason instanceof Error
          ? reason.message
          : "Не удалось обновить словарь",
      );
    } finally {
      lock(false);
    }
  }
  const [title, hint] = filtered
    ? ["Слов не найдено", "Измените запрос или сбросьте фильтры."]
    : hints[tab];
  return el(
    "div",
    { className: "stack dictionary-page" },
    el(
      "div",
      { className: "row searchbar" },
      el(
        "div",
        { className: "word-search" },
        el(ue, { size: 18 }),
        el("input", {
          ref: input,
          type: "search",
          "aria-label": "Поиск",
          placeholder: "Найти слово",
          value: query,
          maxLength: 8000,
          autoComplete: "off",
          spellCheck: false,
          enterKeyHint: "search",
          onChange: (e) => update(e.target.value),
          onKeyDown: (e) => {
            if (e.nativeEvent.isComposing || e.keyCode === 229) return;
            if (e.key === "Escape") {
              e.preventDefault();
              update("");
            }
            if (e.key === "Enter") {
              // The default Enter action would click the newly focused close button.
              e.preventDefault();
              e.target.blur();
              if (result.length === 1 && !batch) g("word", result[0]);
            }
          },
        }),
        query &&
          el(
            "button",
            {
              className: "word-clear",
              type: "button",
              "aria-label": "Очистить поиск",
              onClick: () => {
                update("");
                input.current.focus();
              },
            },
            "×",
          ),
      ),
      el(
        "button",
        {
          className:
            "btn " + (expanded || activeFilters.length ? "accent" : ""),
          "aria-label": "Фильтры",
          "aria-expanded": expanded,
          onClick: () => expand(!expanded),
        },
        el(me),
        el("span", null, "Фильтры"),
      ),
      el(
        "button",
        {
          className: "btn",
          "aria-label": "Импорт и экспорт",
          title: "Импорт и экспорт",
          onClick: () => g("backup"),
        },
        el(he),
      ),
      el(
        "button",
        {
          className: "btn primary",
          "aria-label": "Добавить слово",
          onClick: add,
        },
        el(T),
        el("span", null, "Добавить"),
      ),
    ),
    expanded &&
      el(
        "section",
        { className: "panel word-filters" },
        el(
          "div",
          { className: "grid2" },
          dropdown("collection", re(d)),
          dropdown(
            "tag",
            index.flatMap((item) => item.tags),
          ),
          dropdown(
            "pos",
            d.words.map((w) => w.pos),
          ),
          dropdown("article", ["der", "die", "das"]),
          dropdown("state", ce),
          dropdown("level", oe),
          dropdown("difficulty", [
            "Без оценок",
            "Низкая",
            "Средняя",
            "Высокая",
          ]),
        ),
        el(
          "div",
          { className: "between" },
          el(
            "button",
            {
              className: "link",
              onClick: () => {
                apply(E);
                resetSelection();
              },
            },
            "Сбросить фильтры",
          ),
          el(
            "button",
            { className: "btn primary", onClick: () => expand(false) },
            "Показать · " + result.length,
          ),
        ),
      ),
    !expanded &&
      activeFilters.length > 0 &&
      el(
        "div",
        { className: "word-chips" },
        activeFilters.map(([k, v]) =>
          el(
            "button",
            {
              key: k,
              title: names[k],
              "aria-label": "Снять фильтр " + v,
              onClick: () => setFilter(k, ""),
            },
            v + " ×",
          ),
        ),
      ),
    el(
      "div",
      { className: "word-tabs", role: "group", "aria-label": "Разделы словаря" },
      tabs.map((t) =>
        el(
          "button",
          {
            key: t,
            "aria-pressed": t === tab,
            onClick: () => {
              select(t);
              resetSelection();
              toggle(false);
            },
          },
          t,
        ),
      ),
    ),
    el(
      "div",
      { className: "word-controls" },
      el(
        "span",
        { className: "word-count", "aria-live": "polite" },
        "Слов · " + result.length,
      ),
      el(
        "label",
        { className: "row word-choice" },
        el(pe, { size: 15 }),
        sort,
        el(
          "select",
          {
            "aria-label": "Сортировка",
            value: sort,
            onChange: (e) => order(e.target.value),
          },
          ["По дате", "По прогрессу", "По ошибкам", "По алфавиту"].map((t) =>
            el("option", { key: t }, t),
          ),
        ),
      ),
      el(
        "button",
        {
          title: "Выбрать несколько",
          "aria-label": "Выбрать несколько",
          "aria-pressed": batch,
          className: "icon " + (batch ? "accent" : ""),
          onClick: () => {
            toggle(!batch);
            pick(new Set());
            setAction("collection");
          },
        },
        el(fe),
      ),
    ),
    tab !== "Архив" &&
      ready.length > 0 &&
      el(
        "div",
        { className: "word-practice" },
        el(
          "label",
          { className: "word-choice row" },
          mode === "mixed" ? "Смешанная практика" : X[mode],
          el("span", { "aria-hidden": true }, "▾"),
          el(
            "select",
            {
              "aria-label": "Режим тренировки",
              value: mode,
              onChange: (e) => choose(e.target.value),
            },
            el("option", { value: "mixed" }, "Смешанная практика"),
            Object.entries(X).map(([v, t]) =>
              el("option", { key: v, value: v }, t),
            ),
          ),
        ),
        el(
          "button",
          { className: "btn primary", onClick: () => d.start(mode, ready) },
          el(Y),
          "Учить " + ready.length,
        ),
      ),
    batch &&
      el(
        "div",
        { className: "row word-bulk" },
        el("input", {
          "aria-label": "Выбрать все",
          type: "checkbox",
          checked: !!result.length && chosen.length === result.length,
          onChange: (e) =>
            pick(new Set(e.target.checked ? result.map((w) => w.id) : [])),
        }),
        el(
          "select",
          {
            id: "bulk",
            "aria-label": "Действие",
            value: action,
            onChange: (e) => setAction(e.target.value),
          },
          Object.entries({
            collection: "В коллекцию",
            tags: "Добавить тег",
            favorite: "В избранное",
            archive: tab === "Архив" ? "Вернуть" : "В архив",
            merge: "Объединить",
            delete: "Удалить",
          }).map(([v, t]) => el("option", { key: v, value: v }, t)),
        ),
        el(
          "button",
          {
            disabled: !chosen.length || saving,
            className: "btn " + (action === "delete" ? "danger" : ""),
            onClick: bulk,
          },
          "Применить · " + chosen.length,
        ),
      ),
    pending.length > 0 &&
      el(
        "button",
        {
          className: "btn",
          disabled: busy,
          onClick: () => (ee.enabled ? ae(pending) : g("ai")),
        },
        el(Z),
        "Обработать очередь ИИ · " + pending.length,
      ),
    el(
      "div",
      { className: "panel overflow-hidden" },
      result.slice(0, limit).map((word) =>
        el(
          "div",
          { className: "row entry", key: word.id },
          batch &&
            el("input", {
              type: "checkbox",
              "aria-label": "Выбрать " + j(word),
              checked: ids.has(word.id),
              onChange: () => mark(word.id),
            }),
          el(
            "button",
            {
              className: "entry-content",
              onClick: () => (batch ? mark(word.id) : g("word", word)),
            },
            el(
              "div",
              null,
              el("strong", null, el(te, { w: word })),
              el(
                "small",
                null,
                [word.level, word.collection].filter(Boolean).join(" · "),
              ),
            ),
            el("span", null, word.translation || "В очереди"),
            el("small", null, le(d.primary.get(word.id))),
          ),
          el(se, { text: j(word) }),
          el(
            "button",
            {
              className: "icon",
              "aria-label": "Избранное",
              "aria-pressed": word.favorite,
              onClick: () => V(word, { favorite: !word.favorite }),
            },
            el(de, {
              fill: word.favorite ? "#ffcd72" : "none",
              stroke: word.favorite ? "#ffcd72" : "currentColor",
            }),
          ),
        ),
      ),
      !result.length &&
        el(
          "div",
          { className: "empty word-empty" },
          el("h3", null, title),
          el("p", null, hint),
          (query.trim() || !d.words.length) &&
            el(
              "button",
              { className: "btn primary", onClick: add },
              el(T),
              "Добавить слово",
            ),
          (filtered || tab !== "Все") &&
            el(
              "button",
              { className: "link", onClick: reset },
              "Показать все слова",
            ),
        ),
      result.length > limit &&
        el(
          "button",
          { className: "link w-full my-2", onClick: () => more(limit + 60) },
          "Показать ещё",
        ),
    ),
  );
}
export { Dictionary as default };
