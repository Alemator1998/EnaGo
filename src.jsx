import { flagIcon } from "./badges";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Settings,
  ChevronDown,
  BookOpen,
  Star,
  LockKeyhole,
  Check,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import {
  english,
  ka,
  seq,
  unitLevel,
  levels,
  starts,
  unitName,
  titleFor,
  tips,
  storyTitle,
  journal,
  plan,
  question,
  goals,
  shuffle,
  initial,
  today,
  streak,
} from "./data";
import {
  Art,
  asset,
  Bar,
  Speaker,
  Modal,
  say,
  quiet,
  effect,
  Confetti,
} from "./common";
import { embassy } from "./quests";
import { Panorama, adventures, Stars, Treasure, emblems } from "./Adventure";
import Lesson from "./Lesson";
import "@fontsource-variable/nunito";
import "@fontsource-variable/noto-sans-georgian";
import "./style.css";

import { Atlas, Dictionary, Words, CourseList } from "./atlas";
import {
  Compass,
  Headphones,
  Bookmark,
  ArrowRightCircle,
  BookText,
} from "lucide-react";
import "./adult.css";
import "./kingdom.css";
import "./theme.css";
import "./lesson.css";
import "./royal.css";
document.documentElement.style.setProperty(
  "--velvet",
  "url(" + asset("/velvet.webp") + ")",
);
const menu = [
  "სწავლა",
  "ვარჯიში",
  "ლიდერბორდი",
  "დავალებები",
  "მაღაზია",
  "პროფილი",
  "ლექსიკონი",
];
const characters = [
  ["მია", 21, 120],
  ["გიო", 5, 65],
  ["ტიკო", 18, 40],
  ["ლუკა", 15, 15],
];
function read() {
  try {
    const raw = JSON.parse(localStorage.getItem("tiko1"));
    if (raw && !raw.completed)
      return {
        ...initial,
        ...raw,
        oldCount: raw.done,
        kingdom: true,
        done: 0,
        errors: [],
        chests: [],
      };
    return {
      ...initial,
      ...raw,
      ...(raw?.kingdom
        ? {}
        : {
            kingdom: true,
            journals: [],
            errors: (raw?.errors || []).filter((i) => i < 5000),
          }),
    };
  } catch {
    return initial;
  }
}
function App() {
  const [u, set] = useState(read);
  const [unit, change] = useState(u.unit);
  const [page, setPage] = useState(0),
    [modal, show] = useState(null),
    [game, play] = useState(null);
  const [edit, rename] = useState(u.name);
  const [date, setDate] = useState(today);
  const offset = unit * 5,
    level = unitLevel(unit);
  const [warning, warn] = useState(false);
  useEffect(() => {
    const fn = () => {
      warn(true);
      setTimeout(() => warn(false), 3500);
    };
    window.addEventListener("tikoAudioError", fn);
    return () => window.removeEventListener("tikoAudioError", fn);
  }, []);
  const alert = warning && (
    <div role="status" className="warning">
      აუდიო ვერ ჩაიტვირთა. სცადე ხელახლა.
    </div>
  );
  const daily =
    u.daily.date === date
      ? u.daily
      : { date, xp: 0, lessons: 0, answers: 0, claimed: [] };
  const league = [...characters, [u.name, u.avatar, u.xp, true]].sort(
    (a, b) => b[2] - a[2],
  );
  const rank = league.findIndex((x) => x[3]) + 1;
  const streakCount = streak(u.days);
  const won = u.completed.length === 500;
  function update(p) {
    set((prev) => ({ ...prev, ...p }));
  }
  function close() {
    show(null);
    quiet();
  }
  function go(i) {
    close();
    setPage(i);
    window.scrollTo(0, 0);
  }
  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => window.applyTikoTheme(u.theme);
    apply();
    system.addEventListener("change", apply);
    return () => system.removeEventListener("change", apply);
  }, [u.theme]);
  useEffect(() => {
    document.documentElement.dataset.boost = u.boost ? "on" : "off";
    document.documentElement.dataset.sound = u.sound ? "on" : "off";
    document.documentElement.dataset.motion = u.motion ? "on" : "off";
    try {
      localStorage.setItem("tiko1", JSON.stringify(u));
    } catch {}
  }, [u]);
  useEffect(() => {
    function click(e) {
      if (
        e.target.closest("button:not(:disabled)") &&
        !e.target.closest("[data-silent]")
      )
        effect("pop");
    }
    const t = setInterval(() => setDate(today()), 10000);
    document.addEventListener("click", click, true);
    return () => {
      clearInterval(t);
      document.removeEventListener("click", click, true);
    };
  }, []);
  function selectUnit(i) {
    change(i);
    update({ unit: i });
    go(0);
  }
  function begin(index, questions, title, mode) {
    if (index >= 0 && !u.hp) {
      show("hearts");
      return;
    }
    close();
    window.scrollTo(0, 0);
    play({ index, questions, title, mode });
  }
  function start(l) {
    const n = offset + l;
    begin(n, plan(n), titleFor(n));
  }
  function review(ids) {
    begin(
      -1,
      shuffle(ids)
        .slice(0, 10)
        .map((id, i) =>
          question(
            id >= 5000 ? "read" : ["read", "reverse", "listen", "type"][i % 4],
            id,
          ),
        ),
      "გამეორება",
    );
  }
  function practice(mode) {
    const pool = u.completed.filter(
      (n) => n >= starts[level] * 5 && n < starts[level + 1] * 5,
    );
    const ids = shuffle(
      (pool.length ? pool : [offset]).flatMap((n) => seq(10, n * 10)),
    ).slice(0, 10);
    if (mode === "dialogue")
      return begin(-1, embassy(level), adventures.dialogue, mode);
    if (adventures[mode]) {
      const candidates =
        mode === "forge" ? ids.filter((id) => english[id].length >= 3) : ids;
      const rounds = (
        candidates.length
          ? candidates
          : seq(10, offset * 10).filter((id) => english[id].length >= 3)
      ).slice(0, 5);
      return begin(
        -1,
        rounds.map((id) => question(mode, id)),
        adventures[mode],
        mode,
      );
    }
    if (!mode) return review(u.errors);
    if (mode === 3) return review(ids);
    begin(
      -1,
      mode === 2
        ? [...new Set(ids.map((i) => i - (i % 10)))]
            .slice(0, 4)
            .map((i) => question("pair", i))
        : ids.map((i) => question("listen", i)),
      mode === 2 ? "წყვილები" : "მოსმენა",
    );
  }
  function finish({ right, xp, errors, stars }) {
    const best = u.gameStars?.[level] || {};
    const gameStars = game.mode
      ? {
          ...u.gameStars,
          [level]: {
            ...best,
            [game.mode]: Math.max(stars, best[game.mode] || 0),
          },
        }
      : u.gameStars;
    const completed =
      game.index >= 0
        ? [...new Set([...u.completed, game.index])]
        : u.completed;
    const journals =
      game.index === -2 ? [...new Set([...u.journals, level])] : u.journals;
    const reward =
      completed.length > u.completed.length && game.index % 5 === 4 ? 25 : 0;
    update({
      days: [...new Set([...u.days, date])],
      gameStars,
      xp: u.xp + xp,
      errors,
      completed,
      journals,
      diamonds: u.diamonds + reward,
      done: completed.length,
      hp: game.index < 0 ? Math.min(5, u.hp + 1) : u.hp,
      daily: {
        ...daily,
        xp: daily.xp + xp,
        lessons: daily.lessons + 1,
        answers: daily.answers + right,
      },
    });
  }
  function returnHome() {
    quiet();
    play(null);
    if (
      game.index >= 0 &&
      game.index % 5 === 4 &&
      u.completed.includes(game.index) &&
      unit < 99
    ) {
      selectUnit(unit + 1);
      return;
    }
    go(game.index === -1 ? 1 : 0);
    if (game.index >= 0)
      setTimeout(() => {
        const node = document.querySelector(".current");
        if (
          node &&
          node.getBoundingClientRect().bottom > window.innerHeight - 110
        )
          node.scrollIntoView({ block: "center" });
      }, 70);
  }
  function quests(full = false) {
    return (
      <section className={"panel quests " + (full ? "full" : "")}>
        <div className="heading">
          <h2>დღის დავალებები</h2>
          {!full && (
            <button className="link" onClick={() => go(3)}>
              ყველა <ChevronRight size={16} strokeWidth={3} />
            </button>
          )}
        </div>
        {goals.map(([label, icon, k, total], i) => {
          const count = Math.min(total, daily[k]),
            eligible = count === total,
            claimed = daily.claimed.includes(i);
          return (
            <div className="quest" key={k}>
              <Art i={icon} size={43} />
              <div className="grow">
                <b>{label}</b>
                <div className="progress">
                  <Bar value={count} max={total} />
                  <strong>
                    {count} / {total}
                  </strong>
                </div>
              </div>
              {full && (
                <button
                  className={"gift " + (eligible ? "ready" : "")}
                  disabled={!eligible || claimed}
                  onClick={() => {
                    effect("win");
                    update({
                      daily: { ...daily, claimed: [...daily.claimed, i] },
                      diamonds: u.diamonds + 15,
                    });
                  }}
                >
                  {claimed ? (
                    <Check />
                  ) : (
                    <>
                      <Art i={7} size={23} />
                      15
                    </>
                  )}
                </button>
              )}
            </div>
          );
        })}
      </section>
    );
  }
  function week() {
    let start = -((new Date().getDay() + 6) % 7);
    return (
      <div className="week">
        {["ორ", "სა", "ოთ", "ხუ", "პა", "შა", "კვ"].map((d, i) => (
          <div key={d} className={start + i === 0 ? "today" : ""}>
            {d}
            <span className={u.days.includes(today(start + i)) ? "lit" : ""}>
              {u.days.includes(today(start + i)) ? (
                <Check strokeWidth={4} size={17} />
              ) : null}
            </span>
          </div>
        ))}
      </div>
    );
  }
  function refill() {
    effect("win");
    update({ hp: 5, diamonds: u.diamonds - 50 });
    close();
  }
  function stats() {
    return (
      <div className="stats">
        <button onClick={() => show("language")} aria-label="EnaGo • ინგლისური">
          <span className="miniBrand">EnaGo</span>
          <img className="flag" alt="" src={flagIcon} />
        </button>
        <button onClick={() => show("streak")}>
          <Art i={6} size={31} />
          {streakCount}
        </button>
        <button onClick={() => go(4)}>
          <Art i={7} size={30} />
          {u.diamonds}
        </button>
        <button onClick={() => show("hearts")}>
          <Art i={8} size={30} />
          {u.hp}
        </button>
      </div>
    );
  }
  const open = modal?.l;
  function popup() {
    if (open !== undefined) {
      const n = offset + open,
        done = u.completed.includes(n),
        locked = open > 0 && !u.completed.includes(n - 1);
      return (
        <>
          <div>
            <Art i={locked ? 14 : done ? 20 : 18} size={98} />
          </div>
          <small>
            {levels[level]} · გაკვეთილი {open + 1} / 5
          </small>
          <h2>{titleFor(n)}</h2>
          {locked ? (
            <>
              <p>ჯერ წინა გაკვეთილი დაასრულე.</p>
              <button className="primary" onClick={close}>
                გასაგებია
              </button>
            </>
          ) : (
            <>
              <p>10 სიტყვა · {plan(n).length} სავარჯიშო</p>
              <button className="primary" onClick={() => start(open)}>
                {done ? "გამეორება +5 XP" : "დაწყება +10 XP"}
              </button>
              <details className="wordlist">
                <summary>სიტყვები და გამოთქმა</summary>
                <Words ids={seq(10, n * 10)} u={u} update={update} />
              </details>
            </>
          )}
        </>
      );
    }
    switch (modal) {
      case "chest": {
        const collected = u.chests.includes(unit),
          ready = u.completed.includes(offset + 2);
        return (
          <>
            <Art i={12} size={100} />
            <h2>{collected ? "საჩუქარი მიღებულია!" : "განძის სკივრი"}</h2>
            <p>
              {!ready
                ? "სკივრის გასახსნელად დაასრულე თემის პირველი 3 გაკვეთილი."
                : collected
                  ? "შენ მიიღე 25 ბრილიანტი."
                  : "შენ გელოდება 25 ბრილიანტი!"}
            </p>
            <button
              className="primary"
              onClick={() => {
                if (!ready || collected) return close();
                update({
                  chests: [...u.chests, unit],
                  diamonds: u.diamonds + 25,
                });
                effect("win");
              }}
            >
              {ready && !collected ? "გახსნა" : "გასაგებია"}
            </button>
            {collected && <Confetti />}
          </>
        );
      }

      case "course":
        return <CourseList {...{ unit, u, selectUnit }} />;
      case "guide":
        return (
          <>
            <Art i={21} size={78} />
            <h2>{unitName(unit)}</h2>
            <p>{tips[level]}</p>
            <button className="primary" onClick={() => show("story")}>
              {storyTitle[level]}
            </button>
            <Words ids={seq(50, unit * 50)} u={u} update={update} />
          </>
        );
      case "story":
        return (
          <>
            <Art i={[13, 18, 5, 19, 15][level]} size={91} />
            <h2>{storyTitle[level]}</h2>
            <p>{tips[level]}</p>
            <div className="reading">
              {seq(8, 5000 + level * 8).map((i) => (
                <details key={i}>
                  <summary>{english[i]}</summary>
                  <p>{ka[i]}</p>
                </details>
              ))}
            </div>
            <button
              className="primary"
              onClick={() => begin(-2, journal(level), storyTitle[level])}
            >
              ვარჯიში +5 XP
            </button>
          </>
        );
      case "streak":
        return (
          <>
            <Art i={6} size={90} />
            <h2>{streakCount} დღე ზედიზედ</h2>
            <p>
              დაასრულე მინიმუმ ერთი გაკვეთილი ყოველდღე და გაზარდე შენი სერია.
            </p>
            {week()}
          </>
        );
      case "language":
        return (
          <>
            <img className="flag large" alt="" src={flagIcon} />
            <h2>ინგლისური</h2>
            <p>
              კურსი ქართულად · A1 – C1
              <br />5 000 სიტყვა · 500 გაკვეთილი
            </p>
            <button className="primary" onClick={() => show("course")}>
              კურსის ნახვა
            </button>
          </>
        );
      case "hearts":
        return (
          <>
            <Art i={8} size={80} />
            <h2>{u.hp} / 5 სიცოცხლე</h2>
            <p>შეცდომისას ერთ გულს კარგავ. ვარჯიშით ერთი გული დაგიბრუნდება.</p>
            <button className="primary" onClick={() => practice(3)}>
              ვარჯიში +1
            </button>
            {u.hp < 5 && (
              <button
                className="row"
                disabled={u.diamonds < 50}
                onClick={refill}
              >
                შევსება · 50 ბრილიანტი <Art i={7} />
              </button>
            )}
          </>
        );
      case "settings":
        return (
          <>
            <h2>პარამეტრები</h2>
            <fieldset className="themePicker">
              <legend>თემა</legend>
              {[
                ["auto", "სისტემური"],
                ["light", "ღია"],
                ["dark", "მუქი"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  aria-pressed={(u.theme || "auto") === value}
                  onClick={() => update({ theme: value })}
                >
                  {label}
                </button>
              ))}
            </fieldset>
            {[
              ["boost", "სურათების სიკაშკაშე"],
              ["sound", "ხმოვანი ეფექტები"],
              ["motion", "ანიმაციები"],
            ].map(([key, label]) => (
              <button
                key={key}
                role="switch"
                aria-checked={!!u[key]}
                className="row"
                onClick={() => update({ [key]: !u[key] })}
              >
                {label}
                <span className={"switch " + (u[key] ? "on" : "")} />
              </button>
            ))}
            <p>პროგრესი ამ ბრაუზერში ინახება.</p>
          </>
        );
      case "edit":
        return (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (edit.trim()) {
                update({ name: edit.trim() });
                close();
              }
            }}
          >
            <h2>შენი სახელი</h2>
            <input
              value={edit}
              maxLength={20}
              onChange={(e) => rename(e.target.value)}
              aria-label="სახელი"
            />
            <button disabled={!edit.trim()} className="primary">
              შენახვა
            </button>
          </form>
        );
    }
  }
  function content() {
    return (
      <div className="sub">
        <button className="link" onClick={() => go(0)}>
          <ArrowLeft size={20} />
          სწავლა
        </button>
        <h1>{menu[page]}</h1>
        {page !== 1 && (
          <div className="hall" key={page}>
            <img
              alt=""
              src={asset("/halls.webp")}
              style={{ top: -100 * [0, 1, 3, 2, 4, 5, 0][page] + "%" }}
            />
          </div>
        )}
        {page === 6 && <Dictionary {...{ u, update, review }} />}
        {page === 1 && (
          <>
            <div className="arcadeTop">
              <span>{levels[level]} · თამაშები</span>
              <span>
                <Star fill="currentColor" size={16} />
                {Object.values(u.gameStars?.[level] || {}).reduce(
                  (sum, n) => sum + n,
                  0,
                )}{" "}
                / 12
              </span>
            </div>
            <div className="arcade">
              {Object.entries(adventures).map(([mode, label]) => (
                <button key={mode} onClick={() => practice(mode)}>
                  <Panorama type={mode} />
                  <div className="menuPlate">
                    <b>{label}</b>
                    <Stars count={u.gameStars?.[level]?.[mode]} />
                  </div>
                  <Treasure index={emblems[mode]} />
                  <span className="questLaunch">
                    <ChevronRight size={17} />
                  </span>
                </button>
              ))}
            </div>
            <button className="row" onClick={() => show("story")}>
              <Art i={3} size={32} />
              <b>
                {storyTitle[level]}
                <small>{levels[level]} · გრამატიკა</small>
              </b>
              <ChevronRight />
            </button>
            <p>გაიმეორე ნასწავლი და დაიბრუნე ერთი გული.</p>
            {[
              "შეცდომების გასწორება",
              "მოსმენა",
              "წყვილების პოვნა",
              "სწრაფი გამეორება",
            ].map((name, i) => (
              <button
                className="row"
                key={name}
                disabled={!i && !u.errors.length}
                onClick={() => practice(i)}
              >
                <Art i={[10, 21, 1, 9][i]} size={52} />
                <b>
                  {name}
                  <small>{i ? "+5 XP" : u.errors.length + " შეცდომა"}</small>
                </b>
                <ChevronRight />
              </button>
            ))}
          </>
        )}
        {page === 2 && (
          <>
            <Art i={14} size={95} />
            <h2>იისფერი ლიგა</h2>
            <p>
              შეეჯიბრე ჩვენი ამბის პერსონაჟებს. დააგროვე XP და დაიკავე პირველი
              ადგილი!
            </p>
            {league.map(([name, i, xp, me], j) => (
              <div key={j} className={"row " + (me ? "chosen" : "")}>
                {j + 1}
                <Art i={i} />
                <b>
                  {name}
                  {me ? " (შენ)" : ""}
                </b>
                {xp} XP
              </div>
            ))}
          </>
        )}
        {page === 3 && (
          <>
            <p>შეასრულე დავალებები და აიღე ჯილდო ბრილიანტზე დაჭერით.</p>
            {quests(true)}
            <button className="primary" onClick={() => go(0)}>
              სწავლა
            </button>
          </>
        )}
        {page === 4 && (
          <>
            <h2>
              <Art i={7} />
              {u.diamonds} ბრილიანტი
            </h2>
            <button
              className="row"
              disabled={u.diamonds < 50 || u.hp === 5}
              onClick={refill}
            >
              <Art i={8} />
              <b>
                სიცოცხლის შევსება<small>{u.hp} / 5</small>
              </b>
              50 <Art i={7} size={26} />
            </button>
            <h2>ავატარები</h2>
            {[
              [18, "ტიკო"],
              [21, "მია"],
              [14, "სამეფო მცველი"],
              [2, "ჩემპიონი"],
              [12, "განძის მაძიებელი"],
            ].map(([i, n]) => (
              <button
                key={i}
                className="row"
                disabled={u.owned.includes(i) || u.diamonds < 60}
                onClick={() => {
                  update({
                    avatar: i,
                    owned: [...u.owned, i],
                    diamonds: u.diamonds - 60,
                  });
                  effect("win");
                }}
              >
                <Art i={i} />
                <b>{n}</b>
                {u.owned.includes(i) ? (
                  <Check />
                ) : (
                  <>
                    60 <Art i={7} size={26} />
                  </>
                )}
              </button>
            ))}
          </>
        )}
        {page === 5 && (
          <>
            <Art i={u.avatar} size={102} />
            <h2>
              {u.name}{" "}
              <button
                className="link"
                onClick={() => {
                  rename(u.name);
                  show("edit");
                }}
              >
                შეცვლა
              </button>
            </h2>
            <div className="avatars">
              {u.owned.map((i) => (
                <button
                  className={i === u.avatar ? "chosen" : ""}
                  key={i}
                  onClick={() => update({ avatar: i })}
                >
                  <Art i={i} />
                </button>
              ))}
            </div>
            <div className="row">
              <Art i={9} />
              <b>სულ</b>
              {u.xp} XP
            </div>
            <div className="row">
              <Art i={11} />
              <b>გაკვეთილები</b>
              {u.completed.length} / 500
            </div>
            <div className="row">
              <Art i={6} />
              <b>დღეების სერია</b>
              {streakCount}
            </div>
            {won && <p>ყველა გაკვეთილი დასრულებულია!</p>}
            {u.oldCount > 0 && (
              <p>წინა კურსში შესრულებულია {u.oldCount} გაკვეთილი.</p>
            )}
            <p>
              ლექსიკის დონეები საორიენტაციოა. კურსი არ გასცემს CEFR სერტიფიკატს.
            </p>
            <details className="credits">
              <summary>წყაროები და ლიცენზიები</summary>
              <p>
                CEFR-J Wordlist 1.5 · Yukio Tono, TUFS. Octanove Vocabulary
                Profile 1.0 · CC BY-SA 4.0. LexiCore-5000 · CC BY 4.0. IPA Dict
                · MIT. Word Vault Audio · Learn Smarty, MIT. English Georgian
                Dictionary · Shako Gegia, GPL-3.0.
              </p>
              <a
                href={window.tikoMedia?.["/credits.txt"] || "/credits.txt"}
                target="_blank"
              >
                ლიცენზიები
              </a>{" "}
              ·{" "}
              <a
                href={window.tikoMedia?.["/words.tsv"] || "/words.tsv"}
                download="EnaGo.tsv"
              >
                სიტყვების ჩამოტვირთვა
              </a>
            </details>
            <button className="row" onClick={() => show("settings")}>
              <Settings />
              პარამეტრები
              <ChevronRight />
            </button>
          </>
        )}
      </div>
    );
  }
  if (game)
    return (
      <>
        {alert}
        <Lesson {...{ game, u, update, finish, returnHome }} />
      </>
    );
  return (
    <div className="shell">
      {alert}
      <aside>
        <div className="side">
          <button className="brand" onClick={() => go(0)}>
            <Art i={14} size={47} />
            EnaGo
          </button>
          <nav>
            {[0, 6, 1, 3, 2, 4, 5]
              .map((i) => menu[i])
              .map((text, j) => {
                const i = [0, 6, 1, 3, 2, 4, 5][j];
                return (
                  <button
                    key={i}
                    aria-label={text}
                    className={i === page ? "chosen" : ""}
                    onClick={() => go(i)}
                  >
                    <Art i={i === 6 ? 16 : i === 5 ? u.avatar : i} />
                    <span>{text}</span>
                  </button>
                );
              })}
          </nav>
          <button className="settings" onClick={() => show("settings")}>
            <Settings size={29} strokeWidth={2.8} />
            პარამეტრები
          </button>
        </div>
      </aside>
      <main>
        {page ? (
          content()
        ) : (
          <Atlas {...{ u, unit, selectUnit, show, update }} />
        )}
      </main>
      <aside className="right">
        {stats()}
        <div className="widgets">
          <section className="panel fire" onClick={() => show("streak")}>
            <div className="heading">
              <Art i={6} size={51} />
              <div>
                <h2>{streakCount} დღე ზედიზედ</h2>
                <div className="muted">
                  {u.days.includes(date)
                    ? "დღის მიზანი მიღწეულია!"
                    : "ისწავლე ყოველდღე!"}
                </div>
              </div>
              <button className="more" aria-label="დღეების სერია">
                <ChevronRight strokeWidth={3} />
              </button>
            </div>
            {week()}
          </section>
          {quests()}
          <section className="panel levelbox">
            <div className="heading">
              <h2>ჩემი პროგრესი</h2>
              <button className="link" onClick={() => show("course")}>
                A1 – C1
              </button>
            </div>
            <div className="pager">
              <b>{u.completed.length * 10} / 5 000</b>
              <small>სიტყვა</small>
            </div>
            <Bar value={u.completed.length} max={500} />
            <button className="row" onClick={() => show("story")}>
              <Art i={3} size={32} />
              <b>
                {storyTitle[level]}
                <small>{levels[level]} · გრამატიკა</small>
              </b>
              {u.journals.includes(level) ? <Check /> : <ChevronRight />}
            </button>
          </section>
        </div>
      </aside>
      {modal && <Modal close={close}>{popup()}</Modal>}
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
