import React, { useState, useEffect } from "react";
import { Volume2, X, Check, Lightbulb } from "lucide-react";
import {
  Art,
  Speaker,
  Modal,
  Bar,
  say,
  quiet,
  effect,
  Confetti,
} from "./common";
import { english, ka, clean, ipa, question } from "./data";

function matchesTranslation(id, text) {
  return (
    clean(english[id]).replaceAll("’", "'") === clean(text).replaceAll("’", "'")
  );
}
const titles = {
  read: "აირჩიე სწორი თარგმანი",
  reverse: "როგორ ვთქვათ ინგლისურად?",
  listen: "რას ისმენ?",
  build: "ააწყვე წინადადება ინგლისურად",
  type: "დაწერე ინგლისურად",
  pair: "იპოვე წყვილები",
};
export default function Lesson({ game, u, update, finish, returnHome }) {
  const [queue, setQueue] = useState(game.questions);
  const [answer, setAnswer] = useState(null),
    [typed, write] = useState(""),
    [tokens, pick] = useState([]),
    [matches, match] = useState([]);
  const [side, select] = useState(null),
    [wrong, fail] = useState(null),
    [hint, hinting] = useState(false);
  const [outcome, result] = useState(null),
    [exit, stop] = useState(false),
    [complete, win] = useState(false);
  const [correct, score] = useState(0),
    [miss, penalty] = useState(0);
  const practice = game.index < 0;
  const [xp] = useState(practice || u.completed.includes(game.index) ? 5 : 10);
  const q = queue[0],
    { id, type, options } = q,
    pair = type === "pair",
    input = type === "type",
    build = type === "build",
    listen = type === "listen",
    read = type === "read";
  const ready =
    (pair && matches.length === 4) ||
    !!typed.trim() ||
    tokens.length > 0 ||
    answer !== null;
  const text = tokens.map((i) => options[i]).join(" ");
  const exhausted = !practice && u.hp === 0;
  useEffect(() => {
    window.scrollTo(0, 0);
    if (id < 5000 && (listen || read)) say(id);
    return quiet;
  }, [q]);
  useEffect(() => {
    function key(e) {
      if (exit || complete) return;
      if (e.key === "Escape") {
        stop(true);
        return;
      }
      if (
        e.key === "Enter" &&
        !e.repeat &&
        (!e.target.closest("button") ||
          e.target.matches(":not(:focus-visible)"))
      ) {
        e.preventDefault();
        next();
      }
      if (
        ["reverse", "read", "listen"].includes(type) &&
        !outcome &&
        ["1", "2", "3"].includes(e.key)
      )
        setAnswer(options[Number(e.key) - 1]);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  function choose(col, n) {
    if (wrong || outcome) return;
    if (!col) say(n);
    if (!side || side.col === col) {
      select({ col, n });
      return;
    }
    if (side.n === n) {
      match([...matches, n]);
      effect("yes");
      select(null);
    } else {
      fail({ col, n });
      effect("no");
      penalty(miss + 1);
      update({ errors: [...new Set([...u.errors, side.col ? n : side.n])] });
      setTimeout(() => {
        fail(null);
        select(null);
      }, 550);
    }
  }
  function next() {
    if (exhausted) {
      returnHome();
      return;
    }
    if (!ready) return;
    if (outcome === null) {
      const ok =
        pair ||
        (input || build
          ? matchesTranslation(id, input ? typed : text)
          : answer === id);
      quiet();
      if (ok && id < 5000 && !pair && !listen && !read) say(id);
      if (ok) {
        effect("yes");
        score(correct + 1);
        if (!pair && !q.retry)
          update({ errors: u.errors.filter((e) => e !== id) });
      } else {
        effect("no");
        penalty(miss + 1);
        update({
          hp: practice ? u.hp : u.hp - 1,
          errors: [...new Set([...u.errors, id])],
        });
        setQueue([...queue, { ...question(type, id), retry: true }]);
      }
      result(ok ? "good" : "bad");
      return;
    }
    if (queue.length === 1) {
      quiet();
      effect("win");
      win(true);
      finish({ xp, right: correct, errors: u.errors });
      return;
    }
    result(null);
    setAnswer(null);
    write("");
    pick([]);
    match([]);
    select(null);
    hinting(false);
    setQueue(queue.slice(1));
  }
  const end =
    game.index >= 0 && game.index % 5 === 4 && xp === 10
      ? "თავი დასრულებულია! +25 ბრილიანტი"
      : null;
  if (complete)
    return (
      <div className="summary">
        <Confetti />
        <div>
          <Art i={20} size={155} />
          <h1>
            {u.completed.length === 500 ? "თავგადასავალი დასრულდა!" : "ყოჩაღ!"}
          </h1>
          <p>{end || "გაკვეთილი დასრულებულია!"}</p>
          <div className="totals">
            <div>
              <Art i={9} />+{xp} XP
            </div>
            <div>
              <Art i={10} />
              {Math.round((correct / (correct + miss)) * 100)}%
            </div>
            {practice && (
              <div>
                <Art i={8} />
                {u.hp}/5
              </div>
            )}
          </div>
          <button className="primary" onClick={returnHome}>
            გაგრძელება
          </button>
        </div>
      </div>
    );
  const solution = read ? ka[id] : english[id];
  const title = exhausted
    ? "სიცოცხლე ამოიწურა"
    : outcome === "good"
      ? "ყოჩაღ! სწორია!"
      : "სწორი პასუხი";
  return (
    <div className="lesson">
      <header>
        <button aria-label="გასვლა" onClick={() => stop(true)}>
          <X size={30} strokeWidth={3} />
        </button>
        <Bar
          value={game.questions.length - queue.length + (outcome ? 1 : 0)}
          max={game.questions.length}
        />
        <span>
          <Art i={8} size={30} />
          {practice ? "∞" : u.hp}
        </span>
      </header>
      <article key={queue.length + "-" + id} className={pair ? "pairs" : ""}>
        <small>{q.retry ? "კიდევ სცადე" : game.title}</small>
        <h1>{titles[type]}</h1>
        <div style={{ pointerEvents: outcome ? "none" : "auto" }}>
          {pair ? (
            <div className="columns">
              {[q.left, q.right].map((column, col) => (
                <div key={col}>
                  {column.map((n) => {
                    const selected = side?.col === col && side.n === n;
                    const invalid =
                      wrong &&
                      (selected || (wrong.col === col && wrong.n === n));
                    return (
                      <button
                        key={n}
                        className={
                          "option " +
                          (matches.includes(n)
                            ? "matched"
                            : invalid
                              ? "incorrect"
                              : selected
                                ? "chosen"
                                : "")
                        }
                        disabled={matches.includes(n) || !!outcome}
                        onClick={() => choose(col, n)}
                      >
                        {(col ? ka : english)[n]}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className={"prompt " + (outcome || "")}>
                {listen ? (
                  <div className="soundbuttons">
                    <button aria-label="მოსმენა" onClick={() => say(id)}>
                      <Volume2 size={38} />
                    </button>
                    <button aria-label="ნელა" onClick={() => say(id, 0.75)}>
                      0.75×
                    </button>
                  </div>
                ) : (
                  <div className="bubble">
                    {(input || read) && id < 5000 && <Speaker i={id} />}
                    <div>
                      {read ? english[id] : ka[id]}
                      {input && (
                        <small>
                          {english[id].length > 2
                            ? english[id][0] +
                              " ·".repeat(english[id].length - 1)
                            : "· ".repeat(english[id].length)}
                        </small>
                      )}
                      {read && id < 5000 && <small>{ipa[id]}</small>}
                    </div>
                  </div>
                )}
              </div>
              {input ? (
                <input
                  autoFocus
                  disabled={!!outcome}
                  value={typed}
                  onChange={(e) => write(e.target.value)}
                  autoCapitalize="off"
                  autoComplete="off"
                  spellCheck="false"
                  placeholder="პასუხი ინგლისურად"
                />
              ) : build ? (
                <>
                  <div className="bank">
                    {tokens.map((i) => (
                      <button
                        key={i}
                        className="tile"
                        disabled={!!outcome}
                        onClick={() => pick(tokens.filter((x) => x !== i))}
                      >
                        {options[i]}
                      </button>
                    ))}
                  </div>
                  <div className="bank pool">
                    {options.map((w, i) => (
                      <button
                        key={i}
                        className={"tile " + (tokens.includes(i) ? "used" : "")}
                        disabled={tokens.includes(i) || !!outcome}
                        onClick={() => pick([...tokens, i])}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                options.map((n, i) => (
                  <button
                    className={"option " + (answer === n ? "chosen" : "")}
                    key={n}
                    disabled={!!outcome}
                    onClick={() => {
                      setAnswer(n);
                      if (!read && !listen) say(n);
                    }}
                  >
                    <span>{i + 1}</span>
                    {read ? ka[n] : english[n]}
                  </button>
                ))
              )}
            </>
          )}
        </div>
        {!pair && !outcome && (
          <button className="hint" onClick={() => hinting(!hint)}>
            <Lightbulb size={19} />
            {hint ? (listen ? ka[id] : solution) : "მინიშნება"}
          </button>
        )}
      </article>
      <footer className={outcome || ""}>
        <div>
          {outcome && (
            <div className="feedback" role="status">
              <span>{outcome === "good" ? <Check /> : <X />}</span>
              <div>
                <h2>{title}</h2>
                {outcome === "bad" && <b>{solution}</b>}
                {!pair && outcome === "good" && (
                  <b>
                    {english[id]} — {ka[id]}
                  </b>
                )}
              </div>
            </div>
          )}
          <button
            className="primary"
            data-silent
            disabled={!ready}
            onClick={next}
          >
            {exhausted ? "დაბრუნება" : outcome ? "გაგრძელება" : "შემოწმება"}
          </button>
        </div>
      </footer>
      {exit && (
        <Modal close={() => stop(false)}>
          <Art i={17} size={76} />
          <h2>გაკვეთილიდან გასვლა?</h2>
          <p>ამ გაკვეთილის თავიდან დაწყება მოგიწევს.</p>
          <button className="primary" onClick={() => stop(false)}>
            გაგრძელება
          </button>
          <button className="leave" onClick={returnHome}>
            გასვლა
          </button>
        </Modal>
      )}
    </div>
  );
}
