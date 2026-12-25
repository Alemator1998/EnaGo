import React from "react";
import { KeyRound, Volume2, Undo2, Check, X } from "lucide-react";
import { Art, asset, say, Speaker } from "./common";
import { english, ka } from "./data";
import "./adventure.css";

export const adventures = {
  forge: "სიტყვების სამჭედლო",
  echo: "საიდუმლო სკივრი",
  trail: "ხიდის გადაკვეთა",
  dialogue: "მეფის მაცნე",
};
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
        {echo && (
          <div className="secretKey">
            {outcome === "good" ? <Check /> : <KeyRound />}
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
                        <Volume2 />
                        {outcome ? english[value] : i + 1}
                      </>
                    ) : (
                      value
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
