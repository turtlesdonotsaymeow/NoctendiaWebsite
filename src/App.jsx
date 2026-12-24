import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Maximize,
  X,
  Pause,
  Play,
  Layers,
} from "lucide-react";
import { socials } from "./socials";
import { Dial, Rain, Seal, VitalSigns, Mark } from "./Instruments";
import Uniform from "./Uniform";
import Cartridge from "./Cartridge";
import "./App.css";

const pages = ["overview", "combat", "loadout", "studio"];
const cover = "/images/concept.png";
const alt = "A lone figure faces a towering winged statue in the rain.";
const email = "contact@noctendia.com";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function currentPage() {
  const hash = window.location.hash.slice(1);
  if (hash === "contact") return "studio";
  return pages.includes(hash) ? hash : "overview";
}

function Header({ page }) {
  return (
    <header>
      <a href="#overview" className="brand">
        <Mark />
        <span>
          Noctendia<small>Interactive</small>
        </span>
      </a>
      <nav aria-label="Main">
        {pages.map((name) => (
          <a
            key={name}
            aria-current={page === name ? "page" : undefined}
            href={"#" + name}
          >
            {name}
          </a>
        ))}
      </nav>
      <a className="mail" href={"mailto:" + email}>
        Contact <ArrowUpRight />
      </a>
    </header>
  );
}

function Plate({ number, label, note, children }) {
  return (
    <div className="plate">
      <div className="rail">
        Fig. {number}
        <span>{label}</span>
      </div>
      {children}
      <div className="note">{note}</div>
      <span className="scale" aria-hidden="true" />
      <b />
      <b />
      <b />
      <b />
    </div>
  );
}

function Overview() {
  const viewer = useRef(null);
  const expand = () => viewer.current.showModal();
  return (
    <>
      <div className="copy">
        <div className="tag">Survival horror</div>
        <h1 aria-label="Noctendia: Company 12">
          <span className="title">Noctendia</span>
          <span className="subtitle">Company 12</span>
        </h1>
        <a className="action" href="#combat">
          Explore combat <ArrowRight />
        </a>
      </div>
      <Plate
        number="01"
        label="Key art"
        note={
          <button onClick={expand}>
            <Maximize />
            View full artwork
          </button>
        }
      >
        <button
          className="photo"
          aria-label="Enlarge cover art"
          onClick={expand}
        >
          <img src={cover} alt={alt} fetchPriority="high" />
          <Rain />
        </button>
      </Plate>
      <dialog
        ref={viewer}
        aria-label="Company 12 key art"
        onClick={(e) => {
          if (e.target === viewer.current) viewer.current.close();
        }}
      >
        <button onClick={() => viewer.current.close()}>
          Close <X size={18} />
        </button>
        <img src={cover} alt={alt} />
      </dialog>
    </>
  );
}

function Combat() {
  const [assembled, setAssembled] = useState(false);
  const toggle = () => setAssembled((value) => !value);
  const action = assembled ? "Disassemble cartridge" : "Assemble cartridge";
  return (
    <>
      <div className="copy">
        <div className="tag">Real-time movement. ATB-style combat.</div>
        <h2>
          Hold your ground
          <br />
          or keep moving.
        </h2>
        <p>
          Stand still and your action gauge fills faster. Every second you wait
          brings them closer.
        </p>
        <p>
          Move to stay out of reach. Pause to line up your attacks. The moment
          you commit, the fight resumes in real time.
        </p>
        <a className="action" href="#loadout">
          Explore loadouts <ArrowRight />
        </a>
      </div>
      <Plate
        number="02"
        label={assembled ? "Assembled view" : "Exploded view"}
        note={
          <button onClick={toggle}>
            <Layers />
            {action}
          </button>
        }
      >
        <button
          className={"cartridge" + (assembled ? " assembled" : "")}
          onClick={toggle}
          aria-label={action}
        >
          <Cartridge />
        </button>
      </Plate>
    </>
  );
}

function Loadout() {
  const [harness, setHarness] = useState(true);
  const toggle = () => setHarness((on) => !on);
  const action = harness ? "Remove harness" : "Add harness";
  return (
    <>
      <div className="copy">
        <div className="tag">Gunblade mods</div>
        <h2>
          One gunblade.
          <br />
          Your build.
        </h2>
        <p>
          Mod the gun and blade independently. Build for faster reloads, or
          pair tracer rounds with a sharpened edge for more frequent, more
          powerful critical strikes in melee.
        </p>
        <h3 className="tag">Uniforms</h3>
        <p>
          Mix jackets, harnesses and legwear for a look that ranges from
          sharply tailored to daringly minimal. Uniform crafting is planned.
        </p>
        <a className="action" href="#studio">
          About the studio <ArrowRight />
        </a>
      </div>
      <Plate
        number="03"
        label="Uniform study"
        note={
          <button onClick={toggle}>
            <Layers />
            {action}
          </button>
        }
      >
        <button className="fitting" onClick={toggle} aria-label={action}>
          <Uniform harness={harness} />
        </button>
      </Plate>
    </>
  );
}

function Studio() {
  return (
    <>
      <div className="copy">
        <div className="tag">The studio</div>
        <h2>
          Noctendia
          <br />
          Interactive
        </h2>
        <p>
          We’re an independent game studio founded in 2026. We’re making Company
          12, the first game in the Noctendia series.
        </p>
        <a className="action" href={"mailto:" + email}>
          {email}
          <ArrowUpRight />
        </a>
        <div className="socials">
          {socials.map(({ label, href, path }) => (
            <a
              key={href}
              href={href}
              aria-label={"Noctendia on " + label}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d={path} />
              </svg>
            </a>
          ))}
        </div>
      </div>
      <Plate number="04" label="Studio" note="Independent game studio">
        <Seal />
      </Plate>
    </>
  );
}

export default function App() {
  const [page, setPage] = useState(currentPage);
  const [paused, setPaused] = useState(reducedMotion.matches);
  const main = useRef(null);
  useEffect(() => {
    const change = () => {
      setPage(currentPage());
      window.scrollTo(0, 0);
      main.current.focus({ preventScroll: true });
    };
    const motion = () => setPaused(reducedMotion.matches);
    window.addEventListener("hashchange", change);
    reducedMotion.addEventListener("change", motion);
    return () => {
      window.removeEventListener("hashchange", change);
      reducedMotion.removeEventListener("change", motion);
    };
  }, []);
  const Page = {
    overview: Overview,
    combat: Combat,
    loadout: Loadout,
    studio: Studio,
  }[page];
  return (
    <div className={paused ? "site paused" : "site"}>
      <Header page={page} />
      <main ref={main} tabIndex={-1} aria-label={page} className={page}>
        <Page />
        <Dial />
      </main>
      <footer>
        <span className="status">In development</span>
        <button
          className="motion"
          aria-label={paused ? "Play motion" : "Pause motion"}
          title={paused ? "Play motion" : "Pause motion"}
          onClick={() => setPaused(!paused)}
        >
          <VitalSigns />
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
        <span>© {new Date().getFullYear()} Noctendia Interactive LLC</span>
      </footer>
    </div>
  );
}
