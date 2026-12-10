import { LogoMark } from "./Logo";

/** north to south; spaced a little unevenly so the longer names never touch on a phone */
const STOPS = [
  { name: "Wayanad", at: 0 },
  { name: "Munnar", at: 31 },
  { name: "Alappuzha", at: 62 },
  { name: "Kovalam", at: 100 },
];

/**
 * Runs before the page paints. Shows the loading screen once per browser tab (not again on reloads in that
 * tab), never under reduced motion, and lifts it once the first hero photograph has loaded: no sooner than
 * the drive takes, no later than 4.2 seconds. Without JavaScript the screen never shows.
 */
const SCRIPT = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem("carloz-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;sessionStorage.setItem("carloz-intro","1")}catch(e){return}d.classList.add("intro");var t0=Date.now(),done=0;function out(){if(done)return;done=1;d.classList.add("intro-out");setTimeout(function(){d.classList.remove("intro","intro-out")},1150)}setTimeout(out,4200);function ready(){setTimeout(out,Math.max(0,1900-(Date.now()-t0)))}function watch(){var i=document.querySelector(".hero__slide img");if(!i||(i.complete&&i.naturalWidth))return ready();i.addEventListener("load",ready);i.addEventListener("error",ready)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",watch);else watch()})();`;

function Stops() {
  return (
    <ol className="intro__stops">
      {STOPS.map((s) => (
        <li key={s.name} style={{ ["--x" as string]: `${s.at}%` }}>
          <span>{s.name}</span>
        </li>
      ))}
    </ol>
  );
}

/** The first-visit loading screen: a sun rising over the Western Ghats while one of our cars drives the
    length of Kerala, north to south, lighting the route behind it. Decorative only. */
export function IntroLoader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
      <div className="intro-screen" aria-hidden="true">
        <div className="intro__inner">
          <div className="intro__brand">
            <LogoMark className="intro__mark" onGreen />
            <span className="intro__name">CARLOZ</span>
            <span className="intro__sub">Travel Hub</span>
          </div>

          <div className="intro__trip">
            <svg className="intro__hills" viewBox="0 0 440 72" focusable="false">
              <circle className="intro__sun" cx="330" cy="20" r="11" />
              <path className="intro__far" d="M0 72V48C30 45 52 33 80 35C104 37 118 27 146 29C178 31 196 45 226 43C256 41 270 23 300 23C330 23 350 38 380 38C404 38 420 32 440 30V72Z" />
              <path className="intro__near" d="M0 72V58C40 56 64 44 100 46C134 48 150 57 186 55C220 53 236 38 268 40C298 42 316 55 350 53C384 51 404 44 440 46V72Z" />
              <path className="intro__line intro__line--far" pathLength="1" d="M0 48C30 45 52 33 80 35C104 37 118 27 146 29C178 31 196 45 226 43C256 41 270 23 300 23C330 23 350 38 380 38C404 38 420 32 440 30" />
              <path className="intro__line" pathLength="1" d="M0 58C40 56 64 44 100 46C134 48 150 57 186 55C220 53 236 38 268 40C298 42 316 55 350 53C384 51 404 44 440 46" />
            </svg>

            <div className="intro__road">
              <Stops />
              <div className="intro__lit">
                <Stops />
              </div>
              <span className="intro__car">
                <svg viewBox="0 0 64 30" focusable="false">
                  <ellipse cx="32" cy="27.6" rx="27" ry="1.7" fill="rgb(0 0 0 / 0.35)" />
                  <g className="intro__body">
                    <path d="M3 20.5V12.5C3 9.5 5 7.5 8 7.5H38C41 7.5 43.2 8.6 45 10.6L50 16L57.5 17.2C60.3 17.7 62 19.4 62 22V22.5C62 23.3 61.3 24 60.5 24H4.5C3.7 24 3 23.3 3 22.5Z" fill="#f3f4ee" />
                    <rect x="7" y="10" width="13" height="5.6" rx="1.4" fill="#1d4a3d" />
                    <path d="M22.5 10H37.5C39.3 10 40.6 10.6 41.8 11.9L45.6 15.6H22.5Z" fill="#1d4a3d" />
                    <rect x="3" y="18.2" width="59" height="1.4" fill="#f2b630" />
                    <rect x="59.6" y="19.9" width="2.2" height="1.6" rx="0.6" fill="#fff4cf" />
                    <rect x="3" y="20.2" width="1.6" height="1.8" rx="0.5" fill="#d9583c" />
                  </g>
                  <g className="intro__wheel">
                    <circle cx="15" cy="24" r="4.6" fill="#07201a" />
                    <circle cx="15" cy="24" r="2.3" fill="none" stroke="#c9d3cc" strokeWidth="1" strokeDasharray="2 1.6" />
                  </g>
                  <g className="intro__wheel">
                    <circle cx="49" cy="24" r="4.6" fill="#07201a" />
                    <circle cx="49" cy="24" r="2.3" fill="none" stroke="#c9d3cc" strokeWidth="1" strokeDasharray="2 1.6" />
                  </g>
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
