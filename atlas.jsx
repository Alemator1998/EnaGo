import { WordIcon } from "./WordIcon";
import { badges } from "./badges";
import React, { useState, useMemo } from "react";
import {
  Sun,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Check,
  Headphones,
  Bookmark,
  Play,
  Search,
  PenLine,
  Flag,
  Layers,
  MapPin,
  ArrowLeft,
  ArrowRight,
  BookText,
} from "lucide-react";
import { Modal, asset, Fox, Speaker, Art, Bar, quiet } from "./common";
import {
  english,
  ka,
  ipa,
  levels,
  starts,
  names,
  tips,
  unitName,
  titleFor,
  levelUnits,
  unitLevel,
  seq,
  storyTitle,
} from "./data";
export function Words({ ids, u, update }) {
  return (
    <div className="words">
      {ids.map((id) => {
        const marked = u.saved.includes(id);
        return (
          <div className="word" key={id}>
            <Speaker i={id} />
            <WordIcon word={english[id]} />
            <div>
              <b lang="en">{english[id]}</b>
              <small>{ipa[id]}</small>
            </div>
            <span>{ka[id]}</span>
            <button
              aria-label="შენახვა"
              aria-pressed={marked}
              onClick={() =>
                update({
                  saved: marked
                    ? u.saved.filter((v) => v !== id)
                    : [...u.saved, id],
                })
              }
            >
              <Bookmark size={19} fill={marked ? "currentColor" : "none"} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
function Flashcards({ ids, start, close }) {
  const [position, setPosition] = useState(start);
  const [revealed, reveal] = useState(false);
  const id = ids[position];
  function move(delta) {
    quiet();
    reveal(false);
    setPosition(position + delta);
  }
  function finish() {
    quiet();
    close();
  }
  return (
    <Modal close={finish}>
      <div className="cardsTitle">
        ბარათები · {position + 1} / {ids.length}
      </div>
      <div className="studyCard" key={id}>
        <Speaker i={id} />
        <strong lang="en">{english[id]}</strong>
        <small>{ipa[id]}</small>
        <button
          className="translation"
          aria-expanded={revealed}
          onClick={() => reveal(!revealed)}
        >
          {revealed ? (
            <>
              <WordIcon word={english[id]} />
              <b>{ka[id]}</b>
            </>
          ) : (
            <>
              <Layers />
              თარგმანის ნახვა
            </>
          )}
        </button>
      </div>
      <div className="cardNav">
        <button
          disabled={!position}
          onClick={() => move(-1)}
          aria-label="წინა სიტყვა"
        >
          <ArrowLeft />
        </button>
        {position + 1 < ids.length ? (
          <button className="primary" onClick={() => move(1)}>
            შემდეგი <ArrowRight size={20} />
          </button>
        ) : (
          <button className="primary" onClick={finish}>
            დასრულება <Check size={20} />
          </button>
        )}
      </div>
    </Modal>
  );
}

export function Dictionary({ u, update, review }) {
  const [cards, showCards] = useState(false);
  const [query, search] = useState(""),
    [filter, choose] = useState(""),
    [page, set] = useState(0),
    [saved, toggle] = useState(false);
  const ids = useMemo(
    () =>
      seq(5000).filter(
        (i) =>
          (!filter || levels[unitLevel(Math.floor(i / 50))] === filter) &&
          (!saved || u.saved.includes(i)) &&
          (english[i].toLowerCase().includes(query.trim().toLowerCase()) ||
            ka[i].includes(query.trim())),
      ),
    [query, filter, saved, u.saved],
  );
  const index = Math.min(page, Math.max(0, Math.ceil(ids.length / 30) - 1));
  return (
    <div className="lex">
      {cards && ids.length > 0 && (
        <Flashcards
          ids={ids}
          start={index * 30}
          close={() => showCards(false)}
        />
      )}
      <div className="search">
        <Search />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            search(e.target.value);
            set(0);
          }}
          placeholder="ძიება ქართულად ან ინგლისურად"
        />
      </div>
      <div className="filters">
        {["", ...levels].map((l) => (
          <button
            key={l}
            className={filter === l ? "active" : ""}
            onClick={() => {
              set(0);
              choose(l);
            }}
          >
            {l || "ყველა"}
          </button>
        ))}
        <button
          className={saved ? "active" : ""}
          aria-label="შენახული სიტყვები"
          onClick={() => {
            set(0);
            toggle(!saved);
          }}
        >
          <Bookmark size={18} /> {u.saved.length}
        </button>
      </div>
      <div className="pager">
        <strong>{ids.length} სიტყვა</strong>
        {ids.length > 0 && (
          <button className="link openCards" onClick={() => showCards(true)}>
            <Layers size={16} />
            ბარათები
          </button>
        )}
        {ids.length > 0 && (
          <button className="link" onClick={() => review(ids)}>
            ვარჯიში <Play size={14} />
          </button>
        )}
      </div>
      {!ids.length ? (
        <p>
          {saved
            ? "შეინახე სიტყვები სანიშნის ღილაკით."
            : "სიტყვა ვერ მოიძებნა."}
        </p>
      ) : (
        <>
          <Words
            ids={ids.slice(index * 30, index * 30 + 30)}
            u={u}
            update={update}
          />
          <div className="pager">
            <button
              disabled={!index}
              onClick={() => {
                set(index - 1);
                window.scrollTo(0, 0);
              }}
            >
              <ChevronLeft />
            </button>
            {index + 1} / {Math.ceil(ids.length / 30)}
            <button
              disabled={(index + 1) * 30 >= ids.length}
              onClick={() => {
                set(index + 1);
                window.scrollTo(0, 0);
              }}
            >
              <ChevronRight />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
export function Atlas({ u, unit, selectUnit, show, update }) {
  const level = unitLevel(unit),
    first = starts[level],
    total = starts[level + 1] - first;
  const locations = [
    [49, 30],
    [35, 41],
    [38, 52],
    [64, 74],
    [49, 86],
  ];
  const progress = u.completed.filter(
    (n) => n >= unit * 5 && n < unit * 5 + 5,
  ).length;
  const count = u.completed.filter(
    (n) => n >= first * 5 && n < starts[level + 1] * 5,
  ).length;
  return (
    <>
      <div className="tabs">
        {levels.map((l, i) => (
          <button
            key={l}
            aria-pressed={i === level}
            onClick={() =>
              selectUnit(
                levelUnits(i).find((j) => !u.completed.includes(j * 5 + 4)) ??
                  starts[i],
              )
            }
          >
            {l}
          </button>
        ))}
      </div>
      <div className="chapter">
        <button onClick={() => show("course")}>
          <small>
            {names[level]} · თავი {unit - first + 1} / {total}{" "}
            <ChevronDown size={17} />
          </small>
          <strong>{unitName(unit)}</strong>
        </button>
        <button
          onClick={() => show("guide")}
          className="guide"
          aria-label="გზამკვლევი"
        >
          <Art i={11} size={27} /> <span>გზამკვლევი</span>
        </button>
      </div>
      <div className={"journey realm" + level}>
        <img
          className="landscape"
          alt=""
          draggable={false}
          src={asset("/kingdom.png")}
        />
        <div className="place">
          <MapPin size={16} />
          {["თბილისი", "მცხეთა", "გორი", "ლიხის ქედი", "ქუთაისი"][level]}
        </div>
        <svg viewBox="0 0 100 100" className="trail" preserveAspectRatio="none">
          <path
            d="M49 30 C44 35 35 35 35 41 S32 47 38 52 S50 58 54 63 S67 68 64 74 S54 82 49 86"
            stroke="white"
            strokeOpacity=".95"
            fill="none"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="6 13"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <button
          className="guideFox"
          onClick={() => show("story")}
          aria-label="ტიკო"
        >
          <span>
            {
              ["Hello!", "Follow me!", "Look!", "Almost there!", "Welcome!"][
                level
              ]
            }
          </span>
          <Fox />
        </button>
        <button
          className="guideBird"
          onClick={() => show("guide")}
          aria-label="მია"
        >
          <Art i={19} size="100%" />
        </button>
        <button
          className={
            "treasure " +
            (u.chests.includes(unit) ? "taken" : progress >= 3 ? "ready" : "")
          }
          aria-label="სკივრი"
          onClick={() => show("chest")}
        >
          <Art i={12} size="100%" />
          {u.chests.includes(unit) && <Check />}
        </button>
        {locations.map(([x, y], i) => {
          const n = unit * 5 + i,
            done = u.completed.includes(n),
            active = i === progress;
          const badge = done
            ? "done"
            : active
              ? "star"
              : i === 2
                ? "book"
                : "lock";
          return (
            <button
              key={i}
              aria-label={titleFor(n)}
              className={
                "stop " +
                (i !== 1 && i !== 2 ? "west " : "") +
                (active ? "current" : done ? "done" : "")
              }
              style={{ top: y + "%", left: x + "%" }}
              onClick={() => show({ l: i })}
            >
              <span className="marker">
                <img
                  className="medal"
                  alt=""
                  src={badges[badge]}
                  draggable={false}
                />
                {badge === "book" && <Art i={11} size="60%" />}
              </span>
              <span className="tag">
                {active
                  ? i === 0
                    ? "დაწყება"
                    : "გაგრძელება"
                  : "გაკვეთილი " + (i + 1)}
              </span>
            </button>
          );
        })}
        <button
          className="boost"
          aria-label="სურათების სიკაშკაშე"
          title="სურათების სიკაშკაშე"
          aria-pressed={!!u.boost}
          onClick={() => update({ boost: !u.boost })}
        >
          <Sun size={23} />
        </button>
        {progress === 5 && (
          <button
            className="next primary"
            onClick={() =>
              unit === 99 ? show("course") : selectUnit(unit + 1)
            }
          >
            შემდეგი თავი <ArrowRight size={17} />
          </button>
        )}
      </div>
      <div className="pager">
        <button disabled={!unit} onClick={() => selectUnit(unit - 1)}>
          <ChevronLeft />
          წინა
        </button>
        <button className="link" onClick={() => show("course")}>
          {progress} / 5
        </button>
        <button disabled={unit === 99} onClick={() => selectUnit(unit + 1)}>
          შემდეგი
          <ChevronRight />
        </button>
      </div>
      <button className="row" onClick={() => show("story")}>
        <Art i={3} size={34} />
        <b>
          {storyTitle[level]}
          <small>{levels[level]} · გრამატიკა და კითხვა</small>
        </b>
        <ChevronRight />
      </button>
    </>
  );
}
export function CourseList({ unit, u, selectUnit }) {
  const [l, choose] = useState(unitLevel(unit));
  return (
    <>
      <h2>ინგლისური · 5 000 სიტყვა</h2>
      <div className="filters">
        {levels.map((name, i) => (
          <button
            className={l === i ? "active" : ""}
            key={i}
            onClick={() => choose(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <p>
        {names[l]} · {(starts[l + 1] - starts[l]) * 50} სიტყვა
      </p>
      {levelUnits(l).map((j, i) => (
        <button
          className={"row " + (j === unit ? "chosen" : "")}
          key={j}
          onClick={() => selectUnit(j)}
        >
          <b>
            {i + 1}. {unitName(j)}
          </b>
          <small>
            {u.completed.filter((n) => Math.floor(n / 5) === j).length}/5
          </small>
          <ChevronRight size={16} />
        </button>
      ))}
    </>
  );
}
