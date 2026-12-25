import React from "react";
import { Star, Volume2, Undo2, Check, X } from "lucide-react";
import { Art, asset, say, Speaker } from "./common";
import { english, ka } from "./data";
import "./adventure.css";

export const adventures = {
  forge: "სიტყვების სამჭედლო",
  echo: "საიდუმლო სკივრი",
  trail: "ხიდის გადაკვეთა",
  dialogue: "მეფის მაცნე",
};
export const emblems = { forge: 3, echo: 4, trail: 7, dialogue: 6 };
const coordinates = [
  [0, 0, 33, 33],
  [34, 0, 32, 33],
  [66, 0, 34, 33],
  [0, 34, 33, 30],
  [34, 34, 32, 28],
  [67, 33, 33, 31],
  [0, 66, 33, 34],
  [33, 63, 32, 36],
  [66, 65, 34, 35],
];
export function Treasure({ index }) {
  const [x, y, width, height] = coordinates[index];
  return (
    <span className="questRelic" aria-hidden="true">
      <img
        alt=""
        draggable={false}
        src={asset("/treasures.webp")}
        style={{
          width: 10000 / width + "%",
          height: 10000 / height + "%",
          left: (-100 * x) / width + "%",
          top: (-100 * y) / height + "%",
        }}
      />
    </span>
  );
}
export function Stars({ count = 0 }) {
  return (
    <span
      className="gameStars"
      role="img"
      aria-label={count + " / 3 ვარსკვლავი"}
    >
      {[0, 1, 2].map((i) => (
        <Star
          key={i}
          className={i < count ? "earned" : ""}
          fill="currentColor"
        />
      ))}
    </span>
  );
}
export function Panorama({ type }) {
  const row = Object.keys(adventures).indexOf(type);
  return (
    <div className="panorama">
      <img
        alt=""
        src={asset("/adventures.webp")}
        style={{ top: -100 * row + "%" }}
      />
    </div>
  );
}
export function Adventure({ q, tokens, pick, answer, setAnswer, outcome }) {
  const { id, type, options, letters, route } = q;
  const forge = type === "forge";
  const echo = type === "echo";
  const pool = letters || options;
  const slots = letters || route;
  const undo = () => pick(tokens.slice(0, -1));
  return (
    <div className="adventure">
      <div className="questView">
        <Panorama type={type} />
        {route && (
          <div
            className="traveller"
            style={{ left: 9 + tokens.length * 27 + "%" }}
          >
            <Art i={19} size={49} />
          </div>
        )}
        {echo && outcome === "good" && (
          <div className="opened">
            <Treasure index={5} />
          </div>
        )}
        {echo && answer !== null && !outcome && (
          <div className="chosenKey" key={answer}>
            <Treasure index={options.indexOf(answer)} />
          </div>
        )}
        {forge && tokens.length > 0 && (
          <div className="strike" key={tokens.length}>
            <Treasure index={3} />
          </div>
        )}
        {route && (
          <div className="waypoints" aria-hidden="true">
            {[0, 1, 2, 3].map((n) => (
              <i key={n} className={tokens.length >= n ? "passed" : ""} />
            ))}
          </div>
        )}
        {type === "dialogue" && (
          <div className="letter">
            <Treasure index={outcome === "good" ? 8 : 6} />
          </div>
        )}
        {forge && (
          <div className="embers" aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: 22 + i * 5 + "%",
                  animationDelay: -i * 0.43 + "s",
                }}
              />
            ))}
          </div>
        )}
      </div>
      <fieldset disabled={!!outcome}>
        {slots ? (
          <>
            {forge ? (
              <div className="clue">
                <Speaker i={id} />
                {ka[id]}
              </div>
            ) : (
              <p>აირჩიე ინგლისური სიტყვები ამ თანმიმდევრობით</p>
            )}
            <div className={forge ? "anvil" : "crossing"}>
              {slots.map((item, i) => {
                const tile = pool[tokens[i]];
                return (
                  <button
                    key={i}
                    className={
                      outcome && route ? (tile === item ? "won" : "lost") : ""
                    }
                    disabled={tile === undefined}
                    onClick={() => pick(tokens.filter((_, j) => j !== i))}
                  >
                    {forge ? (
                      tile || "·"
                    ) : (
                      <>
                        {ka[item]}
                        <b lang="en">
                          {tile === undefined ? "…" : english[tile]}
                        </b>
                      </>
                    )}
                  </button>
                );
              })}
            </div>
            <div className={forge ? "runes" : "stones"}>
              {pool.map((value, i) => (
                <button
                  lang="en"
                  disabled={
                    tokens.includes(i) || tokens.length === slots.length
                  }
                  key={i}
                  onClick={() => {
                    pick([...tokens, i]);
                    if (!forge) say(value);
                  }}
                >
                  {forge ? value : english[value]}
                </button>
              ))}
            </div>
            <button
              className="undoTurn"
              disabled={!tokens.length}
              onClick={undo}
            >
              <Undo2 size={17} />
              უკან
            </button>
          </>
        ) : (
          <>
            {echo ? (
              <>
                <p>მოუსმინე და აირჩიე სწორი გასაღები</p>
                <div className="clue">{ka[id]}</div>
              </>
            ) : (
              <div className="clue dialogueLine" lang="en">
                {q.prompt}
              </div>
            )}
            <div className={echo ? "keys" : "replies"}>
              {options.map((value, i) => {
                const correct = outcome && value === (echo ? id : q.solution);
                const selected = answer === value;
                return (
                  <button
                    key={value}
                    aria-pressed={selected}
                    className={
                      correct ? "won" : selected && outcome ? "lost" : ""
                    }
                    onClick={() => {
                      setAnswer(value);
                      if (echo) say(value);
                    }}
                  >
                    {echo ? (
                      <>
                        <Treasure index={i} />
                        <span className="keySound">
                          {!outcome && <Volume2 size={18} />}
                          {outcome ? english[value] : i + 1}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="replyMark" aria-hidden="true" data-letter={String.fromCharCode(65 + i)} />
                        <span lang="en">{value}</span>
                      </>
                    )}
                    {correct ? <Check /> : selected && outcome ? <X /> : null}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </fieldset>
    </div>
  );
}
