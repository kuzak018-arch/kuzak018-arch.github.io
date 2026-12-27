import { a as m, j as e } from "./motion-DQRCoYOL.js";
import {
  a5 as pe,
  a6 as ge,
  a7 as Q,
  a8 as be,
  a9 as ae,
  aa as je,
  ab as fe,
  ac as ve,
  c as A,
  ad as ke,
  l as B,
  f as M,
  s as U,
  u as X,
  b as z,
  o as E,
  ae as we,
  af as ye,
  ag as Ne,
  S as D,
  d as _,
  M as ie,
  B as Se,
  H as K,
  O as Me,
  ah as ze,
  n as Y,
  R as re,
  q as _e,
  N as Ce,
  an as lookup,
} from "./index-DW00zF2_.js";
import "./react-SvoatAUp.js";
import "./data-C03P0CqY.js";
var We = class extends pe {
  #s;
  #t = void 0;
  #e;
  #a;
  constructor(n, t) {
    (super(), (this.#s = n), this.setOptions(t), this.bindMethods(), this.#n());
  }
  bindMethods() {
    ((this.mutate = this.mutate.bind(this)),
      (this.reset = this.reset.bind(this)));
  }
  setOptions(n) {
    const t = this.options;
    ((this.options = this.#s.defaultMutationOptions(n)),
      t &&
        !ge(this.options, t) &&
        this.#s.getMutationCache().notify({
          type: "observerOptionsUpdated",
          mutation: this.#e,
          observer: this,
        }),
      t?.mutationKey &&
      this.options.mutationKey &&
      Q(t.mutationKey) !== Q(this.options.mutationKey)
        ? this.reset()
        : this.#e?.state.status === "pending" &&
          this.#e.setOptions(this.options));
  }
  onSubscribe() {
    this.listeners.size === 1 &&
      this.#e &&
      (this.#e.addObserver(this), this.#n());
  }
  onUnsubscribe() {
    this.hasListeners() || this.#e?.removeObserver(this);
  }
  onMutationUpdate(n) {
    (this.#n(), this.#i(n));
  }
  getCurrentResult() {
    return this.#t;
  }
  reset() {
    (this.#e?.removeObserver(this), (this.#e = void 0), this.#n(), this.#i());
  }
  mutate(n, t) {
    return (
      (this.#a = t),
      this.#e?.removeObserver(this),
      (this.#e = this.#s.getMutationCache().build(this.#s, this.options)),
      this.#e.addObserver(this),
      this.#e.execute(n)
    );
  }
  #n() {
    const n = this.#e?.state ?? be();
    this.#t = {
      ...n,
      isPending: n.status === "pending",
      isSuccess: n.status === "success",
      isError: n.status === "error",
      isIdle: n.status === "idle",
      mutate: this.mutate,
      reset: this.reset,
    };
  }
  #i(n) {
    ae.batch(() => {
      const t = this.#a;
      if (t && this.hasListeners()) {
        const r = this.#t.variables,
          s = this.#t.context,
          i = {
            client: this.#s,
            meta: this.options.meta,
            mutationKey: this.options.mutationKey,
          };
        if (n?.type === "success") {
          try {
            t.onSuccess?.(n.data, r, s, i);
          } catch (l) {
            Promise.reject(l);
          }
          try {
            t.onSettled?.(n.data, null, r, s, i);
          } catch (l) {
            Promise.reject(l);
          }
        } else if (n?.type === "error") {
          try {
            t.onError?.(n.error, r, s, i);
          } catch (l) {
            Promise.reject(l);
          }
          try {
            t.onSettled?.(void 0, n.error, r, s, i);
          } catch (l) {
            Promise.reject(l);
          }
        }
      }
      this.listeners.forEach((r) => {
        r(this.#t);
      });
    });
  }
};
function Ae(n, t) {
  const r = je(),
    [s] = m.useState(() => new We(r, n));
  m.useEffect(() => {
    s.setOptions(n);
  }, [s, n]);
  const i = m.useSyncExternalStore(
      m.useCallback((o) => s.subscribe(ae.batchCalls(o)), [s]),
      () => s.getCurrentResult(),
      () => s.getCurrentResult(),
    ),
    l = m.useCallback(
      (...o) => {
        s.mutate(o[0], o[1]).catch(fe);
      },
      [s],
    );
  if (i.error && ve(s.options.throwOnError, [i.error])) throw i.error;
  return { ...i, mutate: l, mutateAsync: i.mutate };
}
const le = {
  name: "brain",
  size: 24,
  node: [
    ["path", { d: "M12 18V5", key: "adv99a" }],
    [
      "path",
      { d: "M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4", key: "1e3is1" },
    ],
    [
      "path",
      {
        d: "M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294",
        key: "8yzyd4",
      },
    ],
    ["path", { d: "M17.996 5.125a4 4 0 0 1 2.526 5.77", key: "s06k2q" }],
    ["path", { d: "M18 18a4 4 0 0 0 2-7.465", key: "152b8r" }],
    [
      "path",
      {
        d: "M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517",
        key: "1nnhda",
      },
    ],
    ["path", { d: "M6 18a4 4 0 0 1-2-7.465", key: "1rafy3" }],
    ["path", { d: "M6.004 5.125a4 4 0 0 0-2.526 5.77", key: "1ts0zl" }],
  ],
};
le.node;
const Pe = A(le),
  ce = {
    name: "refresh-cw",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
          key: "v9h5vc",
        },
      ],
      ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
      [
        "path",
        {
          d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
          key: "3uifl3",
        },
      ],
      ["path", { d: "M8 16H3v5", key: "1cv678" }],
    ],
  };
ce.node;
const oe = A(ce),
  de = {
    name: "send",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z",
          key: "16rpl6",
        },
      ],
      ["path", { d: "M20.7 3.3 9.34 14.66", key: "zlf921" }],
    ],
  };
de.node;
const qe = A(de),
  he = {
    name: "settings-2",
    size: 24,
    node: [
      ["path", { d: "M14 17H5", key: "gfn3mx" }],
      ["path", { d: "M19 7h-9", key: "6i9tg" }],
      ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
      ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }],
    ],
  };
he.node;
const Re = A(he),
  ue = {
    name: "split",
    size: 24,
    node: [
      ["path", { d: "M16 3h5v5", key: "1806ms" }],
      ["path", { d: "M8 3H3v5", key: "15dfkv" }],
      ["path", { d: "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3", key: "1qrqzj" }],
      ["path", { d: "m15 9 6-6", key: "ko1vev" }],
    ],
  };
ue.node;
const De = A(ue),
  me = {
    name: "target",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
      ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
    ],
  };
me.node;
const Oe = A(me),
  L = 864e5,
  Be = new Set(["recall", "sentence", "cloze", "spell"]),
  Ee = new Set(["read", "listen", "context"]),
  He = {
    article: "Артикль",
    grammar: "Грамматика",
    spell: "Написание",
    listen: "Аудирование",
    read: "Узнавание",
    recall: "Воспроизведение",
    sentence: "Предложения",
    context: "Контекст",
    cloze: "Пропуски",
  };
function Ie(n, t, r, s) {
  const i = new Map(
      n.filter((a) => !a.archived && !a.deleted).map((a) => [a.id, a]),
    ),
    l = t
      .filter(
        (a) => !a.deleted && a.at <= s && a.at >= s - 30 * L && i.has(a.wordId),
      )
      .sort((a, b) => a.at - b.at),
    o = new Set(),
    c = new Map(),
    d = new Map(),
    u = new Map(),
    x = new Map(),
    p = new Set();
  let g = 0,
    y = 0;
  for (const a of l) {
    const b = ke(a.at);
    o.add(b);
    const { wordId: q, skill: W } = a,
      T = q + ":" + W,
      $ = d.get(T);
    if ($ && a.at - $.at >= L) {
      const F = x.get(W) ?? { count: 0, right: 0 };
      (F.count++, g++, a.correct && (F.right++, y++), x.set(W, F));
    }
    if (
      (d.set(T, a),
      p.delete(q),
      p.add(q),
      Ee.has(W) && u.set(q, a.correct),
      a.correct)
    )
      continue;
    const Z = a.error || He[W] || "Забыл",
      V = T + ":" + Z,
      O = c.get(V) ?? {
        word: i.get(q),
        reason: Z,
        skill: W,
        first: a.at,
        last: a.at,
        count: 0,
        dates: new Set(),
      };
    ((O.last = a.at), O.count++, O.dates.add(b), c.set(V, O));
  }
  const v = [...c.values()]
      .filter(
        (a) =>
          a.last - a.first >= L && !d.get(a.word.id + ":" + a.skill)?.correct,
      )
      .sort((a, b) => b.dates.size - a.dates.size || b.last - a.last),
    N =
      v[0]?.word ?? i.get(l.at(-1)?.wordId ?? "") ?? n.find((a) => i.has(a.id)),
    k = v.find((a) => Be.has(a.skill) && u.get(a.word.id)),
    h = Math.max(
      0,
      B.findIndex((a) => a === r),
    ),
    j = g >= 8 && o.size >= 3 && l.length >= 16,
    w =
      B[
        Math.min(
          B.length - 1,
          Math.max(0, h + (j ? (y / g >= 0.9 ? 1 : y / g < 0.55 ? -1 : 0) : 0)),
        )
      ],
    S = v
      .slice(0, 6)
      .map(
        (a) =>
          M(a.word) +
          " · " +
          U[a.skill] +
          " · " +
          a.reason +
          " · ошибок " +
          a.count +
          " за " +
          a.dates.size +
          " дн.",
      );
  k &&
    S.push(
      M(k.word) +
        " · узнавание удалось, самостоятельное воспроизведение вызывало трудности",
    );
  const P = [...x]
    .filter(([, a]) => a.count >= 3)
    .sort((a, b) => a[1].right / a[1].count - b[1].right / b[1].count)
    .map(
      ([a, b]) =>
        U[a] + " · через сутки или позже верно " + b.right + " из " + b.count,
    );
  S.push(...P);
  const xe = [
      ...new Set([
        ...v.map((a) => a.word.id),
        ...[...p].reverse(),
        ...i.keys(),
      ]),
    ]
      .map((a) => i.get(a))
      .filter((a) => a.lemma && M(a).length <= 120 && !a.pending)
      .slice(0, 6),
    H = new Map();
  for (const a of v) {
    if (!a.word.collection) continue;
    const b = H.get(a.word.collection) ?? new Set();
    (b.add(a.word.id), H.set(a.word.collection, b));
  }
  const I = [...H]
    .filter(([, a]) => a.size >= 2)
    .sort((a, b) => b[1].size - a[1].size)[0]?.[0];
  return (
    I && S.push("Сложная тема · " + I),
    {
      focus: N,
      vocabulary: xe,
      suggested: w,
      checks: g,
      right: y,
      issues: v,
      topic: I,
      contrast: k,
      followup: P,
      days: o.size,
      count: l.length,
      report: S.slice(0, 12).map((a) => a.slice(0, 400)),
    }
  );
}
// Only local single-gap prompts have a known sentence template. Never accept
// a free-form sentence just because it contains one of the expected words.
function f(question, answer, explanation, ...alternatives) {
  const item = { question, answer, explanation, alternatives };
  const parts = question.replace(/\s+\([^()]*\)$/, "").split("___");
  if (parts.length === 2) {
    item.sentences = [answer, ...alternatives].map(
      (word) => parts[0] + word + parts[1],
    );
  }
  return item;
}
const ee = {
    title: "Akkusativ или Dativ?",
    explanation:
      "После in с Akkusativ мы указываем цель перемещения (куда?), с Dativ — место действия (где?). Сравните «Ich gehe in den Park» и «Ich bin im Park». Вставьте определённый артикль.",
    exercises: [
      f(
        "Ich lege das Heft auf ___ Tisch.",
        "den",
        "Куда кладу? Auf + Akkusativ. У der Tisch артикль меняется на den.",
      ),
      f(
        "Das Heft liegt auf ___ Tisch.",
        "dem",
        "Где лежит? Auf + Dativ. У der Tisch будет dem.",
      ),
      f(
        "Wir laufen in ___ Halle im Kreis.",
        "der",
        "Бегаем внутри зала. Даже при движении это место действия. В Dativ у die Halle будет der.",
      ),
      f(
        "Wir gehen in ___ Halle hinein.",
        "die",
        "Входим в зал. Направление внутрь требует Akkusativ. У die Halle артикль остаётся die.",
      ),
    ],
  };
function R(n, t, r, s) {
  return { title: n, explanation: t, exercises: [r, s] };
}
const se = [
    R(
      "wissen / kennen",
      "Wissen — знать факт или ответ. Kennen — быть знакомым с человеком, местом или произведением.",
      f(
        "Ich ___ nicht, wann der Zug kommt.",
        "weiß",
        "Дальше идёт вопрос «когда?». Здесь нужен факт.",
        "weiss",
      ),
      f(
        "Ich ___ deine Schwester aus der Schule.",
        "kenne",
        "Личное знакомство с человеком.",
      ),
    ),
    R(
      "lernen / studieren",
      "Lernen — учить, осваивать или готовиться к проверке. Studieren — учиться в вузе, изучать специальность.",
      f(
        "Meine Schwester ist an der Uni. Sie ___ dort Medizin.",
        "studiert",
        "Речь о специальности в университете.",
      ),
      f(
        "Heute Abend ___ ich für den Test.",
        "lerne",
        "Für einen Test lernen означает готовиться к тесту.",
      ),
    ),
    R(
      "bekommen / werden",
      "Bekommen — получить что-то. Werden — стать кем-то или каким-то.",
      f(
        "Zum Geburtstag ___ ich ein Fahrrad.",
        "bekomme",
        "Получаю велосипед в подарок.",
      ),
      f(
        "Nach der Schule möchte ich Architektin ___.",
        "werden",
        "Здесь говорится о будущей профессии.",
      ),
    ),
    R(
      "entscheiden / beschließen",
      "Sich entscheiden für — выбрать вариант. Beschließen — принять решение, в том числе официальное. В некоторых фразах оба глагола допустимы.",
      f(
        "Wir ___ uns für den früheren Zug.",
        "entscheiden",
        "Сочетание sich für etwas entscheiden означает «выбирать что-то».",
      ),
      f(
        "Der Stadtrat ___ heute den neuen Haushalt.",
        "beschließt",
        "Бюджет официально принимают. Типичное сочетание — einen Haushalt beschließen.",
        "beschliesst",
      ),
    ),
    R(
      "bringen / holen",
      "Bringen — доставить что-то к месту назначения. Holen — сходить за чем-то и вернуться с этим.",
      f(
        "Ich gehe kurz in die Küche und ___ uns Wasser.",
        "hole",
        "Говорящий идёт за водой. Bringe тоже подходит, если акцент на доставке.",
        "bringe",
      ),
      f(
        "Ich ___ dich nach Hause.",
        "bringe",
        "Провожу тебя до дома. Дом — цель движения.",
      ),
    ),
  ],
  te = {
    basic: {
      title: "Ein kurzer Weg · A1–A2",
      text: "Mira wartet vor der Schule. Der Bus kommt heute nicht. Ihr Freund Ben hat ein Fahrrad, aber Mira ist zu Fuß da. Ben schiebt sein Fahrrad. Sie gehen zusammen nach Hause und reden über Musik. Der Weg ist heute ganz kurz!",
      translation:
        "Мира ждёт у школы. Автобус сегодня не придёт. У её друга Бена есть велосипед, а Мира пришла пешком. Бен катит велосипед рядом с собой. Они идут домой вместе и говорят о музыке. Путь сегодня кажется совсем коротким!",
      questions: [
        { question: "Wo wartet Mira?", answer: "Vor der Schule." },
        { question: "Worüber reden Mira und Ben?", answer: "Über Musik." },
      ],
    },
    middle: {
      title: "Der falsche Rucksack · B1–B2",
      text: "Als Emil in der Bahn seinen Rucksack öffnete, fand er statt seiner Hefte eine Geige. Ihm fiel ein, dass neben ihm am Bahnsteig ein Mädchen mit einem ähnlichen Rucksack gesessen hatte. Er stieg an der nächsten Station aus und rief das Fundbüro an. Dort wartete bereits eine junge Musikerin auf seinen Anruf. Am Abend lud sie ihn zu ihrem Konzert ein.",
      translation:
        "Открыв рюкзак в поезде, Эмиль обнаружил вместо тетрадей скрипку. Он вспомнил, что на платформе рядом сидела девочка с похожим рюкзаком. Он вышел на следующей станции и позвонил в бюро находок. Там его звонка уже ждала молодая музыкантка. Вечером она пригласила его на свой концерт.",
      questions: [
        { question: "Was fand Emil im Rucksack?", answer: "Eine Geige." },
        { question: "Wo wartete die Musikerin?", answer: "Im Fundbüro." },
      ],
    },
    advanced: {
      title: "Das letzte Wort · C1–C2",
      text: "Je länger die Redaktion über den Titel der Schülerzeitung stritt, desto weniger schien es um den Titel zu gehen. Wer nachgab, fürchtete offenbar, auch künftig übergangen zu werden. Erst als Lina vorschlug, die verworfenen Entwürfe auf die Rückseite zu drucken, löste sich die Spannung. Ausgerechnet die Seite, die niemand hatte gestalten wollen, wurde zur meistgelesenen.",
      translation:
        "Чем дольше редакция спорила о названии школьной газеты, тем меньше дело, казалось, было в самом названии. Тот, кто уступил бы, явно боялся, что с его мнением перестанут считаться. Обстановка разрядилась лишь после предложения Лины напечатать отвергнутые варианты на обороте. Именно эта страница, которую никто не хотел оформлять, стала самой читаемой.",
      questions: [
        {
          question: "Was befürchteten die Beteiligten?",
          answer: "Künftig übergangen zu werden.",
        },
        {
          question: "Welche Seite las man am häufigsten?",
          answer: "Die Rückseite.",
        },
      ],
    },
  },
  ne = [
    [
      "Школа",
      "Wo treffen wir uns nach der Schule?",
      "Где встретимся после школы?",
      "Vor der Bibliothek.",
      "Und um wie viel Uhr?",
      "А во сколько?",
      "Um drei Uhr.",
    ],
    [
      "На уроке",
      "Hast du eine Frage zur Aufgabe?",
      "У тебя есть вопрос по заданию?",
      "Ja, was bedeutet dieser Satz?",
      "Welches Wort verstehst du nicht?",
      "Какое слово тебе непонятно?",
      "Was bedeutet „trotzdem“?",
    ],
    [
      "Друзья",
      "Hast du am Samstag Zeit?",
      "Ты свободен в субботу?",
      "Ja, am Nachmittag.",
      "Was könnten wir zusammen machen?",
      "Чем мы могли бы заняться вместе?",
      "Wir könnten Rad fahren.",
    ],
    [
      "В магазине",
      "Kann ich dir helfen?",
      "Тебе помочь?",
      "Ja, ich suche einen Pullover.",
      "Welche Farbe gefällt dir?",
      "Какой цвет тебе нравится?",
      "Am liebsten mag ich Blau.",
    ],
    [
      "Транспорт",
      "Wohin möchten Sie fahren?",
      "Куда вы хотите поехать?",
      "Nach Köln, bitte.",
      "Möchten Sie einen Sitzplatz reservieren?",
      "Хотите забронировать место?",
      "Ja, am Fenster, bitte.",
    ],
    [
      "Интернет",
      "Kannst du die Datei öffnen?",
      "Файл открывается?",
      "Nein, der Link funktioniert nicht.",
      "Soll ich sie dir per Mail schicken?",
      "Прислать его по почте?",
      "Ja, das wäre super.",
    ],
    [
      "Дела по дому",
      "Was fehlt uns fürs Abendessen?",
      "Чего нам не хватает для ужина?",
      "Wir brauchen noch Tomaten.",
      "Wer geht heute einkaufen?",
      "Кто сегодня идёт за покупками?",
      "Ich gehe gleich los.",
    ],
    [
      "Увлечения",
      "Was machst du gern in deiner Freizeit?",
      "Чем любишь заниматься в свободное время?",
      "Ich spiele gern Gitarre.",
      "Wie oft übst du?",
      "Как часто ты занимаешься?",
      "Fast jeden Tag.",
    ],
  ],
  Te = [
    [we, "Мини-урок"],
    [De, "Похожие слова"],
    [ye, "Истории"],
    [Ne, "Диалоги"],
  ];
const localLessons = [
  {
    title: "Präsens · настоящее время",
    level: "A1",
    explanation:
      "Вставьте глагол в правильной форме. У большинства глаголов окончания для ich, du и er/sie/es — -e, -st и -t.",
    exercises: [
      f(
        "Ich ___ in Berlin. (wohnen)",
        "wohne",
        "Ich wohne — я живу. К основе wohn- добавляем -e.",
      ),
      f(
        "Wann ___ du nach Hause? (kommen)",
        "kommst",
        "После wann стоит глагол. У du окончание -st.",
      ),
      f(
        "Lina ___ für den Test. (lernen)",
        "lernt",
        "Lina можно заменить на sie. В единственном числе нужно -t.",
      ),
      f(
        "___ ihr heute Zeit? (haben)",
        "Habt",
        "Ihr habt — у вас есть. В вопросе без вопросительного слова глагол стоит первым.",
      ),
      f(
        "Wir ___ gleich da. (sein)",
        "sind",
        "У sein особые формы. Wir sind gleich da — мы скоро будем на месте.",
      ),
    ],
  },
  {
    ...ee,
    title: "Akkusativ или Dativ?",
    level: "A2",
    explanation:
      "С in и auf различайте направление (куда? → Akkusativ) и место (где? → Dativ). Вставьте определённый артикль.",
  },
  {
    title: "Отделяемые приставки",
    level: "A2",
    explanation:
      "В простом предложении приставка обычно уходит в конец. С модальным глаголом инфинитив остаётся целым.",
    exercises: [
      f(
        "Der Zug kommt um acht Uhr ___. (ankommen)",
        "an",
        "Der Zug kommt an — поезд прибывает. Время ставим перед an.",
      ),
      f(
        "Ich rufe dich nach der Schule ___. (anrufen)",
        "an",
        "Ich rufe dich an — я тебе позвоню. Dich стоит между частями глагола.",
      ),
      f(
        "Kannst du morgen früher ___? (aufstehen)",
        "aufstehen",
        "После kannst нужен инфинитив. Приставка остаётся с глаголом.",
      ),
      f(
        "Wir kaufen am Samstag ___. (einkaufen)",
        "ein",
        "Wir kaufen ein — мы делаем покупки. Отделяется ein.",
      ),
      f(
        "___ du den Ball mit? (mitbringen)",
        "Bringst",
        "Приставка mit уже в конце. Для du добавляем -st к bring-.",
      ),
    ],
  },
  {
    title: "Perfekt · haben или sein?",
    level: "A2",
    explanation:
      "Поставьте haben или sein в настоящем времени. При смене места или состояния часто нужен sein. У глаголов с прямым дополнением обычно haben.",
    exercises: [
      f(
        "Wir ___ gestern nach Bonn gefahren.",
        "sind",
        "Wir sind gefahren. Здесь мы сами переместились в другой город.",
      ),
      f(
        "Was ___ du gestern gelesen?",
        "hast",
        "Du hast gelesen — ты прочитал. Was здесь прямое дополнение.",
      ),
      f(
        "Ich ___ im Zug eingeschlafen.",
        "bin",
        "Ich bin eingeschlafen — я заснул. Изменилось состояние.",
      ),
      f(
        "Mia ___ den Bus verpasst.",
        "hat",
        "Sie hat den Bus verpasst — она опоздала на автобус.",
      ),
      f(
        "Ihr ___ zu Hause geblieben.",
        "seid",
        "Bleiben образует Perfekt с sein, хотя движения нет. Для ihr нужно seid.",
      ),
    ],
  },
  {
    title: "Порядок слов",
    level: "B1",
    explanation:
      "Соберите фразу из всех слов. В главном предложении личная форма глагола стоит на втором месте. После weil и dass она уходит в конец.",
    exercises: [
      f(
        "Начните с Morgen · ich / morgen / habe / frei",
        "Morgen habe ich frei.",
        "Morgen занимает первое место, за ним сразу habe. Завтра у меня выходной.",
      ),
      f(
        "Продолжите «Ich bleibe hier, …» · es / regnet / weil",
        "weil es regnet",
        "Weil вводит придаточное. Глагол regnet нужен в конце.",
        "Ich bleibe hier, weil es regnet.",
      ),
      f(
        "Продолжите «Ich weiß, …» · du / dass / hast / Zeit",
        "dass du Zeit hast",
        "В придаточном после dass форма hast стоит после Zeit.",
        "Ich weiß, dass du Zeit hast.",
      ),
      f(
        "Начните с Danach · wir / danach / ein / kaufen",
        "Danach kaufen wir ein.",
        "После danach ставим kaufen, а ein оставляем в конце.",
      ),
    ],
  },
  {
    title: "Управление глаголов",
    level: "B1",
    explanation:
      "Вставьте предлог. Запоминайте сочетание целиком, вместе с падежом.",
    exercises: [
      f(
        "Wir warten ___ den nächsten Bus.",
        "auf",
        "Warten auf + Akkusativ — ждать кого-то или чего-то.",
      ),
      f(
        "Er nimmt ___ einem Sprachkurs teil.",
        "an",
        "Teilnehmen an + Dativ — участвовать в чём-то.",
      ),
      f(
        "Sie interessiert sich ___ moderne Kunst.",
        "für",
        "Sich interessieren für + Akkusativ — интересоваться чем-то.",
      ),
      f(
        "Es hängt ___ deiner Entscheidung ab.",
        "von",
        "Abhängen von + Dativ — зависеть от чего-то.",
      ),
      f(
        "Erinnerst du dich ___ unseren ersten Schultag?",
        "an",
        "Sich erinnern an + Akkusativ — вспоминать о чём-то.",
      ),
    ],
  },
  {
    title: "Konjunktiv II · если бы…",
    level: "B2",
    explanation:
      "Образуйте Konjunktiv II от глагола в скобках. Вежливые просьбы и воображаемые ситуации часто требуют этой формы.",
    exercises: [
      f(
        "Wenn ich mehr Zeit ___, würde ich häufiger lesen. (haben)",
        "hätte",
        "Hätte описывает условие, которое сейчас не выполняется.",
      ),
      f(
        "___ Sie mir bitte kurz helfen? (können)",
        "Könnten",
        "Könnten Sie…? звучит мягче прямого вопроса Können Sie…?",
      ),
      f(
        "Ohne euch ___ das unmöglich. (sein)",
        "wäre",
        "Das wäre unmöglich — это было бы невозможно.",
      ),
      f(
        "An deiner Stelle ___ ich nachfragen. (werden)",
        "würde",
        "Ich würde nachfragen — я бы уточнил. После würde стоит инфинитив.",
      ),
    ],
  },
  {
    title: "Устойчивые сочетания",
    level: "C1",
    explanation:
      "Восстановите пропущенное слово. В нейтральной и деловой речи выбор глагола часто определяет существительное.",
    exercises: [
      f(
        "Der Ausschuss hat eine Entscheidung ___.",
        "getroffen",
        "Eine Entscheidung treffen — принять решение. В Perfekt нужен Partizip II.",
        "gefällt",
      ),
      f(
        "Welche Maßnahmen sollten wir ___?",
        "ergreifen",
        "Maßnahmen ergreifen — принять меры. После sollten нужен инфинитив.",
        "treffen",
        "einleiten",
      ),
      f(
        "Diese Möglichkeit kommt für mich nicht in ___.",
        "Frage",
        "In Frage kommen — рассматриваться как вариант. Здесь пропущено существительное.",
        "Betracht",
      ),
      f(
        "Wir müssen die Folgen in Kauf ___.",
        "nehmen",
        "Etwas in Kauf nehmen — согласиться с неприятными последствиями ради результата.",
      ),
    ],
  },
  {
    title: "Нюансы смысла",
    level: "C2",
    explanation:
      "Выберите из слов в скобках то, которое точнее передаёт смысл предложения.",
    exercises: [
      f(
        "Die Lehrerin wollte ihre Klasse zu mehr Eigeninitiative ___. (anregen / aufregen)",
        "anregen",
        "Jemanden zu etwas anregen — побудить к действию. Aufregen означает взволновать или рассердить.",
      ),
      f(
        "Die Tür war nur ___ verschlossen. In Wirklichkeit stand sie offen. (anscheinend / scheinbar)",
        "scheinbar",
        "Scheinbar указывает на обманчивое впечатление. Anscheinend передаёт предположение.",
      ),
      f(
        "Bitte geben Sie die Kernaussage ___ wieder, ohne den Wortlaut zu übernehmen. (sinngemäß / wörtlich)",
        "sinngemäß",
        "Sinngemäß — передавая смысл своими словами. Wörtlich — дословно.",
      ),
      f(
        "Die beiden Modelle sind sich ähnlich, aber keineswegs ___. (identisch / typisch)",
        "identisch",
        "Keineswegs identisch — отнюдь не идентичны. Typisch обозначает характерный признак.",
      ),
    ],
  },
];
const extraStories = {
  invitation: {
    title: "Im Park · A1–A2",
    text: "Heute hat Lea Geburtstag. Sie lädt ihre Freunde in den Park ein. Jonas bringt einen Kuchen mit. Plötzlich fängt es an zu regnen. Zum Glück ist Leas Wohnung ganz in der Nähe. Dort trinken sie Tee und essen den Kuchen.",
    translation:
      "У Леа сегодня день рождения. Она приглашает друзей в парк. Йонас приносит пирог. Вдруг начинается дождь. К счастью, квартира Леа совсем рядом. Там они пьют чай и едят пирог.",
    questions: [
      f(
        "Wer bringt den Kuchen mit?",
        "Jonas.",
        "Глагол mitbringen разделён. Найдите подлежащее перед bringt.",
        "Jonas bringt den Kuchen mit.",
        "Jonas bringt einen Kuchen mit.",
      ),
      f(
        "Was trinken sie in der Wohnung?",
        "Tee.",
        "Dort отсылает к квартире Леа.",
        "Sie trinken Tee.",
        "Sie trinken dort Tee.",
      ),
    ],
  },
  ticket: {
    title: "Die letzte Bahn · B1–B2",
    text: "Kurz vor Mitternacht bemerkte Nora, dass ihr Handy leer war. Ausgerechnet heute hatte sie ihre Fahrkarte nur digital dabei. Ein Mann neben ihr bot ihr eine Powerbank an. Als die Kontrolle kam, konnte sie ihr Ticket gerade noch zeigen. Am nächsten Tag steckte sie ein Ladekabel in den Rucksack.",
    translation:
      "Незадолго до полуночи Нора заметила, что телефон разрядился. Как раз сегодня у неё был только электронный билет. Сосед предложил ей внешний аккумулятор. Когда подошли контролёры, она едва успела показать билет. На следующий день она положила в рюкзак кабель для зарядки.",
    questions: [
      f(
        "Wann bemerkte Nora das Problem?",
        "Kurz vor Mitternacht.",
        "Kurz vor означает «незадолго до».",
        "Vor Mitternacht.",
        "Sie bemerkte das Problem kurz vor Mitternacht.",
      ),
      f(
        "Was bot der Mann ihr an?",
        "Eine Powerbank.",
        "У anbieten отделяется приставка an.",
        "Er bot ihr eine Powerbank an.",
        "Powerbank.",
      ),
    ],
  },
  silence: {
    title: "Stille im Saal · C1–C2",
    text: "Als die Schulleitung um Einwände bat, blieb es im Saal still. Das Protokoll vermerkte einstimmige Zustimmung. Erst eine anonyme Umfrage ergab, dass kaum jemand den Vorschlag befürwortete. Die meisten hatten geschwiegen, weil sie sich mit ihren Bedenken allein wähnten.",
    translation:
      "Когда руководство школы спросило о возражениях, в зале воцарилась тишина. В протоколе отметили единогласное одобрение. Лишь анонимный опрос показал, что предложение почти никто не поддерживал. Большинство молчало, полагая, что только у них есть сомнения.",
    questions: [
      f(
        "Was wurde im Protokoll festgehalten?",
        "Einstimmige Zustimmung.",
        "Vermerken и festhalten здесь значат «зафиксировать».",
        "Eine einstimmige Zustimmung.",
      ),
      f(
        "Wodurch wurde der Irrtum aufgedeckt?",
        "Durch eine anonyme Umfrage.",
        "Вопрос wodurch требует ответа с durch.",
        "Durch die anonyme Umfrage.",
        "Eine anonyme Umfrage.",
      ),
    ],
  },
};
Object.assign(te, extraStories);
[
  [
    "Mira wartet vor der Schule.",
    "Sie wartet vor der Schule.",
    "Mira wartet vor der Schule auf den Bus.",
  ],
  [
    "Sie reden über Musik.",
    "Mira und Ben reden über Musik.",
    "Sie sprechen über Musik.",
  ],
].forEach((list, k) => (te.basic.questions[k].alternatives = list));
te.middle.questions[0].alternatives = [
  "Er fand eine Geige.",
  "Emil fand eine Geige.",
  "Er fand eine Geige im Rucksack.",
];
te.middle.questions[1].alternatives = [
  "Sie wartete im Fundbüro.",
  "Die Musikerin wartete im Fundbüro.",
];
te.advanced.questions[0].alternatives = [
  "Sie befürchteten, künftig übergangen zu werden.",
  "Übergangen zu werden.",
];
te.advanced.questions[1].alternatives = [
  "Die Rückseite der Schülerzeitung.",
  "Die Rückseite wurde am häufigsten gelesen.",
];

function C() {
  const n = m.useRef(null);
  m.useEffect(() => () => n.current?.abort(), []);
  const t = Ae({
      mutationFn: async (s) => {
        n.current?.abort();
        const i = new AbortController();
        return ((n.current = i), s(i.signal));
      },
      retry: !1,
      gcTime: 0,
    }),
    r = t.isPending
      ? e.jsxs("div", {
          className: "between muted",
          role: "status",
          children: [
            "Готовлю ответ…",
            e.jsx("button", {
              className: "link",
              type: "button",
              onClick: () => n.current?.abort(),
              children: "Отмена",
            }),
          ],
        })
      : t.error && t.error.name !== "AbortError"
        ? e.jsx("p", {
            className: "danger",
            role: "alert",
            children: t.error.message,
          })
        : null;
  return { ...t, status: r };
}
function Fe(n) {
  const t = n.issues[0]?.skill;
  if (!t || !n.vocabulary.length) return ee;
  const r = [];
  for (const s of n.vocabulary) {
    let i =
      t === "article"
        ? K(s, "article")
        : t === "grammar"
          ? K(s, "grammar")
          : K(s, "cloze");
    if (
      (!i &&
        s.translation &&
        (i = {
          prompt: "Как сказать по-немецки «" + s.translation + "»?",
          answer: M(s),
        }),
      !i)
    )
      continue;
    const [l, ...o] = Array.isArray(i.answer) ? i.answer : [i.answer];
    r.push({
      question: i.prompt,
      answer: l,
      alternatives: o,
      explanation: [M(s), s.example, s.exampleRu].filter(Boolean).join(" · "),
    });
  }
  return r.length
    ? {
        title:
          t === "article"
            ? "Вспомните артикль"
            : t === "grammar"
              ? "Измените форму"
              : "Восстановите слово",
        explanation:
          "В центре урока — слова, с которыми были трудности в разные дни. Произнесите каждую фразу целиком, затем проверьте себя.",
        exercises: r,
      }
    : ee;
}
function GermanKeys({ field, onChange }) {
  const [shift, toggle] = m.useState(false);
  function insert(letter) {
    const input = field.current;
    if (!input || input.readOnly) return;
    const { value, selectionStart: start, selectionEnd: end } = input;
    const next = value.slice(0, start) + letter + value.slice(end);
    if (next.length > input.maxLength) return;
    input.focus({ preventScroll: true });
    onChange(next);
    toggle(false);
    requestAnimationFrame(() => {
      if (input === field.current && input.value === next)
        input.setSelectionRange(start + 1, start + 1);
    });
  }
  return e.jsxs("div", {
    className: "tutor-letters",
    role: "group",
    "aria-label": "Немецкие буквы",
    // A pointer tap must not dismiss the soft keyboard or lose a selection.
    onMouseDown: (event) => event.preventDefault(),
    children: [
      e.jsx("button", {
        type: "button",
        "aria-label": "Заглавные буквы",
        "aria-pressed": shift,
        onClick: () => toggle(!shift),
        children: "⇧",
      }),
      Array.from(shift ? "ÄÖÜẞ" : "äöüß", (letter) =>
        e.jsx("button", {
          type: "button",
          lang: "de",
          onClick: () => insert(letter),
          children: letter,
        }, letter),
      ),
    ],
  });
}

function lessonFeedback(input, item) {
  const { answer, alternatives = [], sentences } = item;
  if (!sentences) {
    return { ...Me(input, answer, alternatives), example: answer, alternatives };
  }
  // Keep the sentence shown and read aloud consistent with the accepted variant.
  const words = [answer, ...alternatives];
  const index = words.findIndex((word, i) =>
    Me(input, [word, sentences[i]]).correct,
  );
  const selected = Math.max(0, index);
  return {
    ...Me(input, [answer, sentences[0]], [...alternatives, ...sentences.slice(1)]),
    example: sentences[selected],
    alternatives: words.filter((_, i) => i !== selected),
  };
}

function J({ questions, course: t, context: r = "", nextTopic }) {
  // A local retry is deliberately independent of the FSRS schedule.
  const [n, setRound] = m.useState(questions);
  const [records, setRecords] = m.useState([]);
  const [hinted, hint] = m.useState(false);
  const quizRef = m.useRef(null);
  const step = m.useRef(false);
  const inputRef = m.useRef(null);
  const showFeedback = () => {
    inputRef.current?.blur();
    d(true);
  };
  const [s, i] = m.useState([]),
    [l, o] = m.useState(""),
    [c, d] = m.useState(!1),
    [u, x] = m.useState(),
    p = C(),
    g = n[s.length],
    y = s.filter(Boolean).length,
    v = () => {
      (o(""), d(!1), x(void 0), p.reset(), hint(false));
    };
  m.useEffect(() => {
    if (c) quizRef.current?.scrollIntoView({ block: "nearest" });
  }, [c]);
  m.useEffect(() => {
    if (!step.current) return;
    step.current = false;
    const node = quizRef.current;
    if (node && node.getBoundingClientRect().top < 0)
      node.scrollIntoView({ block: "start" });
  }, [s.length, n]);
  function restart(items) {
    step.current = true;
    setRound(items);
    setRecords([]);
    v();
    i([]);
  }
  if (!g) {
    const mistakes = records.filter((row) => !row.correct);
    return e.jsxs("div", {
      className: "tutor-summary stack",
      ref: quizRef,
      children: [
        e.jsxs("strong", {
          role: "status",
          children: ["Верно ", y, " из ", s.length],
        }),
        mistakes.length > 0 &&
          e.jsx("div", {
            className: "stack tutor-mistakes",
            children: mistakes.map((row, index) =>
              e.jsxs(
                "details",
                {
                  children: [
                    e.jsxs("summary", {
                      children: [
                        row.item.question,
                        " · ",
                        e.jsx("b", {
                          lang: "de",
                          className: "accent",
                          children: row.item.answer,
                        }),
                      ],
                    }),
                    e.jsx("p", {
                      className: "muted",
                      children: row.input
                        ? "Ваш ответ — " + row.input
                        : "Без ответа",
                    }),
                    e.jsx("p", { children: row.item.explanation }),
                  ],
                },
                index,
              ),
            ),
          }),
        e.jsxs("div", {
          className: "row flex-wrap",
          children: [
            mistakes.length > 0 &&
              e.jsxs("button", {
                type: "button",
                className: "btn primary",
                onClick: () => restart(mistakes.map((x) => x.item)),
                children: ["Повторить ошибки · ", mistakes.length],
              }),
            e.jsxs("button", {
              type: "button",
              className: "btn",
              onClick: () => restart(questions),
              children: [e.jsx(oe, {}), " Весь урок"],
            }),
            nextTopic &&
              e.jsxs("button", {
                type: "button",
                className: "link",
                onClick: nextTopic,
                children: ["Следующая тема", e.jsx(ze, { size: 16 })],
              }),
          ],
        }),
      ],
    });
  }
  const N = c ? lessonFeedback(l, g) : null,
    k = p.data,
    h = u ?? (k ? ["correct", "synonym"].includes(k.kind) : N?.correct);
  return e.jsxs("form", {
    className: "tutor-quiz stack",
    ref: quizRef,
    onSubmit: (j) => {
      if ((j.preventDefault(), !p.isPending)) {
        if (!c) {
          if (l.trim()) showFeedback();
          return;
        }
        step.current = true;
        setRecords([...records, { item: g, input: l.trim(), correct: h }]);
        i([...s, h]);
        v();
      }
    },
    children: [
      e.jsxs("div", {
        className: "between",
        children: [
          e.jsxs("span", {
            className: "muted",
            children: ["Задание ", s.length + 1, " из ", n.length],
          }),
          e.jsx("span", {
            className: "tutor-dots",
            children: n.map((j, w) =>
              e.jsx(
                "i",
                {
                  className:
                    w === s.length
                      ? "current"
                      : s[w] === void 0
                        ? ""
                        : s[w]
                          ? "ok"
                          : "miss",
                },
                w,
              ),
            ),
          }),
        ],
      }),
      e.jsx("h3", { children: g.question, "aria-live": "polite" }),
      hinted &&
        !c &&
        e.jsx("small", {
          role: "status",
          children:
            "Начало ответа — " +
            g.answer.slice(0, Math.max(1, Math.floor(g.answer.length / 4))) +
            "…",
        }),
      e.jsxs("div", {
        className: "row",
        children: [
          e.jsx("input", {
            "aria-label": "Ваш ответ",
            ref: inputRef,
            autoCapitalize: "none",
            autoCorrect: "off",
            spellCheck: false,
            enterKeyHint: "done",
            lang: "de",
            placeholder: g.sentences ? "Слово или вся фраза" : "Ваш ответ на немецком",
            value: l,
            readOnly: c,
            onChange: (j) => o(j.target.value),
            maxLength: 1e3,
            autoComplete: "off",
          }),
          !c && e.jsx(ie, { onText: o }),
        ],
      }),
      !c && e.jsx(GermanKeys, { field: inputRef, onChange: o }),
      c &&
        e.jsxs("div", {
          className: "tutor-result",
          role: "status",
          children: [
            e.jsxs("div", {
              className: "between",
              children: [
                e.jsx("strong", {
                  className: h ? "accent" : "danger",
                  children: h
                    ? "Засчитано"
                    : l.trim()
                      ? "Нужна практика"
                      : "Разберём пример",
                }),
                e.jsx("button", {
                  className: "link",
                  type: "button",
                  disabled: p.isPending || !l.trim(),
                  hidden: !l.trim(),
                  onClick: () => x(!h),
                  children: h ? "Снять балл" : "Засчитать",
                }),
              ],
            }),
            e.jsx("p", {
              children:
                u !== undefined
                  ? "Оценка изменена вручную."
                  : (k?.explanation ?? (l.trim() ? N.message : "")),
            }),
            e.jsxs("div", {
              className: "row tutor-example",
              children: [
                e.jsx("b", { lang: "de", children: k?.correction || N.example }),
                e.jsx(_, { text: k?.correction || N.example }),
              ],
            }),
            e.jsx("p", { className: "muted", children: g.explanation }),
            N.alternatives.length > 0 &&
              e.jsxs("details", {
                children: [
                  e.jsx("summary", { children: "Другие варианты" }),
                  e.jsx("p", {
                    lang: "de",
                    children: N.alternatives.join(" · "),
                  }),
                ],
              }),
            !k &&
              !N.correct &&
              l.trim() &&
              t.enabled &&
              e.jsxs("button", {
                type: "button",
                className: "link",
                disabled: p.isPending,
                onClick: () =>
                  p.mutate((j) =>
                    z.run(
                      "check",
                      {
                        word: g.answer,
                        expected: g.answer,
                        prompt: [g.question, r].join(" ").slice(0, 2e3),
                        answer: l,
                        level: t.level,
                      },
                      j,
                    ),
                  ),
                children: [e.jsx(D, { size: 16 }), "Проверить вариант с ИИ"],
              }),
            p.status,
          ],
        }),
      e.jsxs("div", {
        className: "row flex-wrap tutor-actions",
        children: [
          e.jsxs("button", {
            type: "submit",
            className: "btn primary",
            disabled: p.isPending || (!c && !l.trim()),
            children: [
              c ? (s.length + 1 === n.length ? "Итог" : "Дальше") : "Проверить",
              e.jsx(ze, {}),
            ],
          }),
          !c &&
            e.jsx("button", {
              type: "button",
              className: "link",
              onClick: showFeedback,
              children: "Показать ответ",
            }),
          !c &&
            !hinted &&
            g.answer.length > 1 &&
            e.jsx("button", {
              type: "button",
              className: "link",
              onClick: () => hint(true),
              children: "Подсказка",
            }),
        ],
      }),
    ],
  });
}
function Ke({ plan: n, course: t }) {
  const r = C(),
    s = m.useMemo(() => Fe(n), [n]),
    lessons = s !== ee ? [s, ...localLessons] : [...localLessons],
    [selected, select] = m.useState(() =>
      s !== ee
        ? 0
        : Math.max(
            0,
            localLessons.findIndex((a) => a.level === t.level),
          ),
    ),
    index = lessons[selected] ? selected : 0,
    i = r.data ?? lessons[index],
    [l, o] = m.useState(""),
    c = (d) =>
      r.mutate((u) =>
        z.run(
          d,
          {
            words: t.words,
            level: t.level,
            topic: l.trim() || void 0,
            errors: n.report,
          },
          u,
        ),
      );
  return e.jsxs("div", {
    className: "stack",
    children: [
      t.enabled &&
        e.jsxs("div", {
          className: "stack",
          children: [
            e.jsx("input", {
              "aria-label": "Тема урока",
              value: l,
              maxLength: 300,
              onChange: (d) => o(d.target.value),
              placeholder: "Своя тема, например порядок слов",
            }),
            e.jsxs("div", {
              className: "row flex-wrap",
              children: [
                e.jsxs("button", {
                  className: "btn",
                  disabled: r.isPending,
                  onClick: () => c("exercise"),
                  children: [e.jsx(D, {}), "Создать урок"],
                }),
                n.issues.length > 0 &&
                  e.jsx("button", {
                    className: "link",
                    disabled: r.isPending,
                    onClick: () => c("analysis"),
                    children: "Разобрать ошибки с ИИ",
                  }),
                r.data &&
                  e.jsx("button", {
                    className: "link",
                    onClick: () => r.reset(),
                    children: "К базовому уроку",
                  }),
              ],
            }),
            r.status,
          ],
        }),
      r.data
        ? e.jsx("h2", { children: i.title })
        : e.jsx("select", {
            className: "tutor-topic",
            "aria-label": "Выбрать мини-урок",
            value: index,
            onChange: (ev) => select(+ev.target.value),
            children: lessons.map((a, b) =>
              e.jsx(
                "option",
                {
                  value: b,
                  children: (a.level || "Мои слова") + " · " + a.title,
                },
                a.title,
              ),
            ),
          }),
      e.jsx("p", { children: i.explanation }),
      e.jsx(
        J,
        {
          course: t,
          questions: i.exercises,
          nextTopic: !r.data
            ? () => select((index + 1) % lessons.length)
            : undefined,
        },
        i.title + ":" + r.submittedAt,
      ),
    ],
  });
}
function Le({ course: n }) {
  const [t, r] = m.useState(0),
    s = se[t],
    i = C(),
    l = i.data ?? s;
  return e.jsxs("div", {
    className: "stack",
    children: [
      e.jsx("select", {
        "aria-label": "Похожие слова",
        value: t,
        disabled: i.isPending,
        onChange: (o) => {
          (r(+o.target.value), i.reset());
        },
        children: se.map(({ title: o }, c) =>
          e.jsx("option", { value: c, children: o }, o),
        ),
      }),
      e.jsx("p", { children: l.explanation }),
      e.jsx(
        J,
        {
          course: n,
          questions: l.exercises,
          nextTopic: () => {
            i.reset();
            r((t + 1) % se.length);
          },
        },
        t + ":" + i.submittedAt,
      ),
      n.enabled &&
        e.jsxs("button", {
          className: "link",
          disabled: i.isPending,
          onClick: () =>
            i.mutate((o) =>
              z.run(
                "exercise",
                {
                  words: s.title.split(" / "),
                  topic: "Различие в новых контекстах",
                  level: n.level,
                },
                o,
              ),
            ),
          children: [e.jsx(D, { size: 16 }), "Другие примеры с ИИ"],
        }),
      i.status,
    ],
  });
}
function Ue({ text: n, d: t, course: r }) {
  const [s, i] = m.useState(),
    l = C(),
    entry = s && lookup(s.word),
    o =
      s &&
      t.active.find((c) =>
        [c.lemma, c.original].some(
          (d) =>
            Y(d) === Y(s.word) || (entry?.lemma && Y(d) === Y(entry.lemma)),
        ),
      );
  return e.jsxs(e.Fragment, {
    children: [
      e.jsx("p", {
        className: "tutor-reading",
        lang: "de",
        children: n.split(new RegExp("(?<=[.!?])(?=\\s)", "u")).map((c, d) =>
          e.jsx(
            "span",
            {
              children: c.split(/([\p{L}]+(?:[-’'][\p{L}]+)*)/gu).map((u, x) =>
                x % 2 === 0
                  ? u
                  : e.jsx(
                      "button",
                      {
                        type: "button",
                        className: s?.word === u ? "accent" : "",
                        onClick: () => {
                          (l.reset(), i({ word: u, context: c.trim() }));
                        },
                        children: u,
                      },
                      x,
                    ),
              ),
            },
            d,
          ),
        ),
      }),
      s &&
        e.jsxs("div", {
          className: "tutor-result",
          children: [
            e.jsxs("div", {
              className: "row flex-wrap",
              children: [
                e.jsx("b", { children: s.word }),
                e.jsx(_, { text: s.word }),
                o
                  ? e.jsxs("button", {
                      className: "link",
                      onClick: () => E("word", o),
                      children: ["Открыть карточку", e.jsx(re, { size: 16 })],
                    })
                  : e.jsx("button", {
                      className: "link",
                      onClick: () =>
                        E("add", _e({ original: s.word, context: s.context })),
                      children: "Добавить слово",
                    }),
                r.enabled &&
                  e.jsx("button", {
                    className: "link",
                    disabled: l.isPending,
                    onClick: () =>
                      l.mutate((c) =>
                        z.run(
                          "translate",
                          {
                            original: s.word,
                            context: s.context.slice(0, 4e3),
                            level: r.level,
                          },
                          c,
                        ),
                      ),
                    children: "Перевести с ИИ",
                  }),
              ],
            }),
            l.status,
            l.data
              ? e.jsxs("p", {
                  children: [l.data.translation, " · ", l.data.explanation],
                })
              : (o?.translation || entry?.translation) &&
                e.jsx("p", { children: o?.translation || entry.translation }),
          ],
        }),
    ],
  });
}
function Je({ d: n, course: t }) {
  const r = C(),
    [s, i] = m.useState(
      t.level.startsWith("A")
        ? "basic"
        : t.level.startsWith("B")
          ? "middle"
          : "advanced",
    ),
    l = r.data ?? te[s],
    o = s + ":" + r.submittedAt;
  return e.jsxs("div", {
    className: "stack",
    children: [
      e.jsxs("select", {
        "aria-label": "История",
        disabled: r.isPending,
        value: r.data ? "ai" : s,
        onChange: (c) => {
          (i(c.target.value), r.reset());
        },
        children: [
          r.data &&
            e.jsxs("option", {
              value: "ai",
              children: ["История от ИИ · ", t.level],
            }),
          Object.entries(te).map(([c, d]) =>
            e.jsx("option", { value: c, children: d.title }, c),
          ),
        ],
      }),
      t.enabled &&
        e.jsxs("button", {
          className: "btn",
          disabled: r.isPending,
          onClick: () =>
            r.mutate((c) =>
              z.run("story", { words: t.words, level: t.level }, c),
            ),
          children: [
            e.jsx(D, {}),
            t.words.length ? "История с моими словами" : "Создать историю",
          ],
        }),
      r.status,
      e.jsxs("div", {
        className: "between",
        children: [
          e.jsx("span", {
            className: "muted",
            children: "Нажмите на слово, чтобы открыть его.",
          }),
          e.jsx(_, { text: l.text }),
        ],
      }),
      e.jsx(Ue, { d: n, text: l.text, course: t }, o),
      e.jsxs(
        "details",
        {
          children: [
            e.jsx("summary", { children: "Перевод истории" }),
            l.translation,
          ],
        },
        "translation" + o,
      ),
      e.jsx(
        J,
        {
          course: t,
          context: l.text,
          questions: l.questions.map((c) => ({
            ...c,
            alternatives: c.alternatives || [],
            explanation: c.explanation || "",
          })),
        },
        "questions" + o,
      ),
    ],
  });
}
function Ge({ course: n }) {
  const [t, r] = m.useState(0),
    s = ne[t],
    [i, l] = m.useState([]),
    [o, c] = m.useState(""),
    [d, u] = m.useState(!1),
    x = C(),
    p = m.useRef(null),
    g = [
      { reply: s[1], translation: s[2], feedback: s[3] },
      { reply: s[4], translation: s[5], feedback: s[6] },
    ],
    y = !d && i.length === g.length,
    v = d || y ? i : [...i, g[i.length]];
  m.useEffect(() => {
    p.current && (p.current.scrollTop = p.current.scrollHeight);
  }, [i]);
  const N = () => {
      (l([]), u(!1), c(""), x.reset());
    },
    k = (h = !1) => {
      const j = h
        ? []
        : v.map((w, S) =>
            S === v.length - 1 ? { ...w, answer: o.trim() } : w,
          );
      if (!d && !h) {
        (l(j), c(""));
        return;
      }
      x.mutate(async (w) => {
        const S = j
            .slice(-6)
            .flatMap((P) => [
              "Lehrer: " + P.reply.slice(0, 1980),
              "Schüler: " + P.answer,
            ]),
          G = await z.run(
            "dialogue",
            { words: n.words, level: n.level, topic: s[0], history: S },
            w,
          );
        w.aborted || (l([...j, G]), u(!0), c(""));
      });
    };
  return e.jsxs("div", {
    className: "stack",
    children: [
      e.jsxs("div", {
        className: "row",
        children: [
          e.jsx("select", {
            "aria-label": "Тема диалога",
            disabled: x.isPending,
            value: t,
            onChange: (h) => {
              (N(), r(+h.target.value));
            },
            children: ne.map(([h], j) =>
              e.jsx("option", { value: j, children: h }, h),
            ),
          }),
          e.jsx("button", {
            className: "icon",
            "aria-label": "Начать диалог заново",
            title: "Начать заново",
            disabled: x.isPending,
            onClick: N,
            children: e.jsx(oe, {}),
          }),
        ],
      }),
      d
        ? e.jsxs("p", {
            className: "accent",
            children: ["Разговор с ИИ · ", n.level],
          })
        : e.jsxs("div", {
            className: "between flex-wrap",
            children: [
              e.jsx("p", {
                className: "muted",
                children: "Ролевая практика по образцу",
              }),
              n.enabled &&
                e.jsxs("button", {
                  className: "link",
                  onClick: () => k(!0),
                  disabled: x.isPending,
                  children: [e.jsx(D, { size: 16 }), "Начать с ИИ"],
                }),
            ],
          }),
      e.jsx("div", {
        className: "tutor-log stack",
        role: "log",
        ref: p,
        children: v.map((h, j) =>
          e.jsxs(
            "div",
            {
              className: "stack",
              children: [
                e.jsxs("div", {
                  className: "tutor-bubble",
                  children: [
                    e.jsxs("div", {
                      className: "between",
                      children: [
                        e.jsx("strong", { lang: "de", children: h.reply }),
                        e.jsx(_, { text: h.reply }),
                      ],
                    }),
                    e.jsxs("details", {
                      children: [
                        e.jsx("summary", { children: "Перевод" }),
                        h.translation,
                      ],
                    }),
                    d
                      ? e.jsx("p", { className: "muted", children: h.feedback })
                      : e.jsxs("details", {
                          children: [
                            e.jsx("summary", { children: "Пример ответа" }),
                            e.jsxs("div", {
                              className: "row",
                              children: [
                                h.feedback,
                                e.jsx(_, { text: h.feedback }),
                              ],
                            }),
                          ],
                        }),
                  ],
                }),
                h.answer &&
                  e.jsx("div", {
                    className: "tutor-bubble mine",
                    lang: "de",
                    children: h.answer,
                  }),
              ],
            },
            s[0] + String(d) + j,
          ),
        ),
      }),
      x.status,
      y
        ? e.jsxs("div", {
            className: "between flex-wrap",
            children: [
              e.jsx("p", { children: "Сравните свои реплики с примерами." }),
              e.jsx("button", {
                type: "button",
                className: "btn primary",
                onClick: () => {
                  N();
                  r((t + 1) % ne.length);
                },
                children: "Следующая тема",
              }),
              e.jsx("button", {
                className: "btn",
                onClick: N,
                children: "Повторить",
              }),
            ],
          })
        : e.jsxs("form", {
            className: "row",
            onSubmit: (h) => {
              (h.preventDefault(), !x.isPending && o.trim() && k());
            },
            children: [
              e.jsx("input", {
                "aria-label": "Реплика",
                placeholder: "Ответьте по-немецки",
                lang: "de",
                maxLength: 1e3,
                value: o,
                readOnly: x.isPending,
                onChange: (h) => c(h.target.value),
              }),
              !x.isPending && e.jsx(ie, { onText: c }),
              e.jsx("button", {
                className: "btn primary",
                "aria-label": d ? "Отправить ИИ" : "Ответить",
                disabled: !o.trim() || x.isPending,
                children: e.jsx(qe, {}),
              }),
            ],
          }),
    ],
  });
}
function $e({ course: n, word: t, reason: r }) {
  const s = C();
  return e.jsxs("div", {
    children: [
      e.jsxs("div", {
        className: "row",
        children: [
          e.jsxs("button", {
            onClick: () => E("word", t),
            className: "link",
            children: [e.jsx(Ce, { w: t }), e.jsx(re, { size: 15 })],
          }),
          e.jsx(_, { text: M(t) }),
        ],
      }),
      e.jsx("p", { children: t.translation }),
      n.enabled &&
        e.jsxs("button", {
          className: "link",
          disabled: s.isPending,
          onClick: () =>
            s.mutate((i) =>
              z.run(
                "mnemonic",
                {
                  word: M(t),
                  translation: t.translation || void 0,
                  error: r,
                  level: n.level,
                },
                i,
              ),
            ),
          children: [e.jsx(Pe, { size: 16 }), "Подобрать ассоциацию"],
        }),
      s.status,
      s.data &&
        e.jsxs("div", {
          className: "tutor-result",
          children: [
            e.jsx("p", { children: s.data.explanation }),
            e.jsxs("div", {
              className: "row",
              children: [s.data.example, e.jsx(_, { text: s.data.example })],
            }),
            e.jsx("p", { className: "muted", children: s.data.exampleRu }),
          ],
        }),
    ],
  });
}
function Ze({ d: n, plan: t, course: r }) {
  const s = t.issues[0],
    i = s && n.units.find((l) => l.wordId === s.word.id && l.skill === s.skill);
  return e.jsxs("section", {
    className: "panel stack p-5 tutor-insights",
    children: [
      e.jsxs("div", {
        className: "between",
        children: [
          e.jsxs("h3", {
            className: "row",
            children: [
              e.jsx(Oe, { size: 19, className: "accent" }),
              "Моя практика",
            ],
          }),
          e.jsx("span", { className: "muted", children: "30 дней" }),
        ],
      }),
      s
        ? e.jsxs(e.Fragment, {
            children: [
              e.jsxs("p", {
                children: [
                  U[s.skill],
                  " · ",
                  s.reason,
                  ". Ошибок по слову ",
                  e.jsx("b", { children: s.word.lemma }),
                  " —",
                  " ",
                  s.count,
                  " за ",
                  s.dates.size,
                  " дн.",
                ],
              }),
              i &&
                e.jsx("p", {
                  className: "muted",
                  children:
                    i.card.dueAt.getTime() <= n.now
                      ? "Пора повторить в разделе «Учить»"
                      : "Следующее повторение · " + Se(i.card.dueAt.getTime()),
                }),
              t.contrast &&
                e.jsxs("p", {
                  children: [
                    "Вы узнали «",
                    t.contrast.word.lemma,
                    "». Теперь закройте перевод и составьте с ним фразу по памяти.",
                  ],
                }),
              t.topic &&
                e.jsxs("p", {
                  children: [
                    "Несколько трудных слов из коллекции «",
                    t.topic,
                    "».",
                  ],
                }),
            ],
          })
        : e.jsx("p", {
            className: "muted",
            children: t.count
              ? "Пока нет повторяющихся ошибок за разные дни."
              : "Начните с мини-урока. После тренировок в разные дни здесь появится разбор ошибок.",
          }),
      t.followup.length > 0 &&
        e.jsxs("details", {
          children: [
            e.jsx("summary", { children: "Отложенные проверки" }),
            t.followup.map((l) => e.jsx("p", { children: l }, l)),
          ],
        }),
      t.focus &&
        e.jsx($e, { word: t.focus, course: r, reason: s?.reason }, t.focus.id),
      r.words.length > 0 &&
        r.enabled &&
        e.jsxs("details", {
          children: [
            e.jsx("summary", { children: "Слова для ИИ" }),
            e.jsx("p", { children: r.words.join(" · ") }),
            e.jsx("p", {
              className: "muted",
              children:
                "Для персонального урока также используется сводка ошибок и повторений.",
            }),
          ],
        }),
      e.jsx("small", {
        children: "Задания преподавателя не меняют расписание повторений.",
      }),
    ],
  });
}
function ss({ d: n }) {
  const [t, r] = m.useState(0),
    [visited, remember] = m.useState([0]),
    s = X((u) => u.config),
    i = X((u) => u.prefs.level),
    [l, o] = m.useState(),
    c = m.useMemo(
      () => Ie(n.active, n.reviews, i, n.now),
      [n.active, n.reviews, i, n.now],
    ),
    d = {
      level: l || c.suggested,
      words: c.vocabulary.map(M),
      enabled: s.enabled && z.enabled,
    };
  return e.jsxs("div", {
    className: "tutor stack",
    children: [
      e.jsxs("div", {
        className: "between flex-wrap",
        children: [
          e.jsxs("div", {
            className: "row",
            children: [
              e.jsx("label", {
                htmlFor: "tutor-level",
                children: "Уровень заданий",
              }),
              e.jsx("select", {
                id: "tutor-level",
                value: d.level,
                onChange: (u) => o(u.target.value),
                children: B.map((u) => e.jsx("option", { children: u }, u)),
              }),
            ],
          }),
          e.jsxs("button", {
            className: "link",
            onClick: () => E("ai"),
            children: [
              e.jsx(Re, { size: 17 }),
              d.enabled ? "Настройки ИИ" : "Подключить ИИ",
            ],
          }),
        ],
      }),
      c.suggested !== i &&
        !l &&
        e.jsxs("p", {
          className: "muted",
          children: [
            "Для практики выбран ",
            c.suggested,
            " по отложенным проверкам (",
            c.right,
            " из ",
            c.checks,
            " ",
            "верно). Это рекомендация для упражнений.",
          ],
        }),
      e.jsx("div", {
        className: "tutor-tabs",
        role: "group",
        "aria-label": "Формат занятия",
        children: Te.map(([u, x], p) =>
          e.jsxs(
            "button",
            {
              className: "row",
              onClick: () => {
                if (!visited.includes(p)) remember([...visited, p]);
                r(p);
              },
              "aria-pressed": p === t,
              children: [e.jsx(u, { size: 18 }), x],
            },
            x,
          ),
        ),
      }),
      e.jsxs("div", {
        className: "tutor-layout",
        children: [
          visited.map((tab) =>
            e.jsx(
              "section",
              {
                hidden: tab !== t,
                className: "panel p-5",
                children:
                  tab === 0
                    ? e.jsx(Ke, { plan: c, course: d })
                    : tab === 1
                      ? e.jsx(Le, { course: d })
                      : tab === 2
                        ? e.jsx(Je, { d: n, course: d })
                        : e.jsx(Ge, { course: d }),
              },
              d.level + String(d.enabled) + ":" + tab,
            ),
          ),
          e.jsx(Ze, { d: n, plan: c, course: d }),
        ],
      }),
    ],
  });
}
export { ss as default };
