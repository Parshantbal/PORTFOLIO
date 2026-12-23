import { useState, useRef, useLayoutEffect } from "react";
import { S, IC } from "./skillsData";
import "./SkillsCarousel.css";

export default function SkillsCarousel() {
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const pt = useRef("mouse");
  const vp = useRef(null);
  const tr = useRef(null);

  useLayoutEffect(() => {
    function go() {
      const w = tr.current.children[0].offsetWidth;
      const g = parseFloat(getComputedStyle(tr.current).columnGap) || 0;
      tr.current.style.transform =
        "translateX(" + (vp.current.clientWidth / 2 - (i * (w + g) + w / 2)) + "px)";
    }
    go();
    window.addEventListener("resize", go);
    return () => window.removeEventListener("resize", go);
  }, [i]);

  const move = (k) => {
    if (k < 0 || k > S.length - 1) return;
    setI(k);
    setShow(false);
  };

  return (
    <>
      <h2 className="sr-only">
        Skills
      </h2>
      <div id="skills-section">
        <p className="skills-heading"><i></i>Skills</p>
        <div className="carousel">
          <button className="carousel-arrow" aria-label="Previous skill" disabled={i === 0} onClick={() => move(i - 1)}>
            <svg viewBox="0 0 512 512">
              <path
                transform="translate(512 0) scale(-1 1)" fill="#8A3534"
                d="M41 71H270Q282 71 291 79L474 243Q480 248 480 256Q480 264 474 269L291 433Q282 441 270 441H41Q32 441 32 432Q32 429 35 426L224 256L35 86Q32 83 32 80Q32 71 41 71Z"
              />
            </svg>
          </button>

          <div className="carousel-window" ref={vp}>
            <div className="carousel-track" ref={tr}>
              {S.map(([name, icon, level, by, desc, tileBg], k) => (
                <div
                  key={name}
                  className={"skill-card" + (k === i ? " is-active" : "") + (k === i && show ? " is-open" : "")}
                  tabIndex={0}
                  onPointerDown={(e) => (pt.current = e.pointerType)}
                  onClick={() => {
                    if (i !== k) move(k);
                    else if (pt.current !== "mouse") setShow((v) => !v);
                  }}
                  onKeyDown={(e) => {
                    if (e.key !== "Enter" && e.key !== " ") return;
                    e.preventDefault();
                    if (i !== k) move(k);
                    else setShow((v) => !v);
                  }}
                >
                  <div className="skill-header">
                    <div className="skill-logo" style={tileBg ? { "--tb": tileBg } : undefined}>
                      <svg
                        viewBox="0 0 48 48"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        dangerouslySetInnerHTML={{ __html: IC[icon] }}
                      />
                    </div>
                    <div className="skill-name">{name}</div>
                  </div>
                  <div className="skill-details">
                    <p className="skill-creator">{by}</p>
                    <p className="skill-description">{desc}</p>
                    <div className="proficiency">
                      <div className="proficiency-label"><span>Proficiency</span><span>{level}%</span></div>
                      <div className="proficiency-bar"><div className="proficiency-fill" style={{ "--p": level + "%" }}></div></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="carousel-arrow" aria-label="Next skill" disabled={i === S.length - 1} onClick={() => move(i + 1)}>
            <svg viewBox="0 0 512 512">
              <path
                fill="#8A3534"
                d="M41 71H270Q282 71 291 79L474 243Q480 248 480 256Q480 264 474 269L291 433Q282 441 270 441H41Q32 441 32 432Q32 429 35 426L224 256L35 86Q32 83 32 80Q32 71 41 71Z"
              />
            </svg>
          </button>
        </div>
        <p className="carousel-hint">
          <span className="hint-desktop">Hover over the center card</span>
          <span className="hint-mobile">Tap the center card</span>
        </p>
      </div>
    </>
  );
}