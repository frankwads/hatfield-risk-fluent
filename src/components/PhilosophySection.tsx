// PhilosophySection.tsx - the homepage "Our Philosophy" section.
//
// 2026-12-05 (Frank, "Hatfield.ai - Our Philosophy: Website Design and
// Implementation Directive"). PROPOSED, NOT YET APPROVED FOR PRODUCTION.
// One self-contained section with three stages:
//   A. Introduction: OUR PHILOSOPHY label, the two-line headline, the
//      approved introduction and the complexity-to-clarity graphic.
//   B. The five guiding principles as a numbered editorial ledger (no boxed
//      cards): number, graphic, heading, text, divided by hairlines.
//   C. The closing statement and the brand signature.
// Every word of copy is the approved wording from the directive, section 3,
// unchanged. It lives in PHILOSOPHY_COPY / PRINCIPLES below and nowhere else.
//
// LOOK: built only from the site's existing tokens (src/index.css): navy
// backgrounds, white text, Space Grotesk, --brand-blue (#2979FF) for the
// resolved element of each graphic, --brand-blue-light (#7CADFF) for the
// small upper-case label, as on the product pages. No new colours, fonts,
// libraries, images or network requests. Blue is used in the graphics and
// hairlines only, never to highlight words (2026-12-05 text-colour ruling).
//
// HEADER COLOUR: the section is dark and carries NO data-light-section
// attribute. Navigation.tsx looks up the FIRST [data-light-section] on the
// page to decide when the header text turns dark; a second light section
// placed above Processing Intelligence would hijack that lookup. Keeping
// this section dark means the header needs no change.
//
// GRAPHICS: six inline SVGs drawn in one visual family - the same 1.25px
// line (vector-effect="non-scaling-stroke" keeps it 1.25px at every size),
// the same node sizes, white for structure and brand blue for the resolved,
// verified or protected element. The five principle graphics are hidden from
// screen readers (aria-hidden): the heading and text beside each one carry
// the meaning, so describing the picture would only repeat it. The hero
// graphic is announced once, as an image with a short description.
//
// MOTION: only the hero graphic moves, once, when it first scrolls into
// view: the tangled pathways are already there, then the ordered lines are
// drawn out from the centre line and the lattice settles. About 3 seconds,
// no loop. The finished picture is the default state: the animation only
// arms itself after the page loads, if the visitor has not asked for reduced
// motion, if the browser supports IntersectionObserver and if the graphic is
// still off screen. Otherwise the finished picture is simply shown. The CSS
// is also wrapped in prefers-reduced-motion: no-preference, as a second
// guard. No animation library.
// 2026-12-06 (Frank: "if i go back home and then back to philosophy
// animation is static"): the animation now also replays after every
// navigation on the homepage - a click on Home, Capabilities or Our
// Philosophy in the menu, or the browser's Back / Forward buttons - the
// next time the graphic comes into view. Example: Home -> Our Philosophy
// (plays) -> Home (page back at top) -> Our Philosophy (plays again).
// Scrolling up and down by hand without navigating still does not replay
// it, so a reader moving between the principles is not distracted. Before
// this change it played once per page load only.
//
// This file is kept to plain ASCII, like src/pages/AIGovernance.tsx: the em
// dash in principle 01 is written as \u2014 so the file survives any
// encoding it is saved in.

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";

// ---------------------------------------------------------------------------
// APPROVED COPY (directive section 3) - do not edit without authorization.
// ---------------------------------------------------------------------------
const PHILOSOPHY_COPY = {
  label: "Our Philosophy",
  headlineLine1: "Excellence by design.",
  headlineLine2: "Simplicity without compromise.",
  intro: [
    "At Hatfield.ai, we believe that sophisticated technology should simplify complexity, not create it. That intelligence should be grounded in evidence, not assumptions. And that innovation should never come at the expense of accuracy, reliability or integrity.",
    "These beliefs define how we think, how we build and how we serve our clients.",
  ],
  principlesHeading: "Our Guiding Principles",
  closing:
    "These are not simply words on a website. They are the principles that guide our decisions, our engineering, our innovation and our commitment to our clients.",
  signature: [
    "Built with purpose.",
    "Engineered with discipline.",
    "Driven by excellence.",
  ],
};

// ---------------------------------------------------------------------------
// Shared drawing conventions for all six graphics.
// ---------------------------------------------------------------------------
const BLUE = "hsl(var(--brand-blue))";
const LINE = "rgba(255,255,255,0.42)"; // structure
const LINE_SOFT = "rgba(255,255,255,0.18)"; // background structure
const LINE_STRONG = "rgba(255,255,255,0.72)"; // ordered / resolved lines
const NODE = "rgba(255,255,255,0.85)";

// Every stroke: 1.25px on screen whatever the drawing's size.
const stroke = (color: string, width = 1.25) => ({
  stroke: color,
  strokeWidth: width,
  fill: "none",
  vectorEffect: "non-scaling-stroke" as const,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

const Node = ({ x, y, color = NODE, r = 2.5 }: { x: number; y: number; color?: string; r?: number }) => (
  <circle cx={x} cy={y} r={r} fill={color} />
);

// The "resolved" node: a solid blue core inside a thin blue ring.
const KeyNode = ({ x, y, ring = 7 }: { x: number; y: number; ring?: number }) => (
  <g>
    <circle cx={x} cy={y} r={ring} {...stroke(BLUE)} />
    <circle cx={x} cy={y} r={3.5} fill={BLUE} />
  </g>
);

// Principle graphics share one 160 x 160 drawing area (content inside 20-140).
const PrincipleSvg = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 160 160"
    className="h-full w-full overflow-visible"
    aria-hidden="true"
    focusable="false"
  >
    {children}
  </svg>
);

// 01 - 10/10 Always. Ten equal spokes, every one reaching the same perfect
// circle: excellence in every dimension, not an average of some long and
// some short. No scale, no numbers, no stars - nothing that reads as a score.
const TEN = Array.from({ length: 10 }, (_, k) => {
  const a = ((-90 + k * 36) * Math.PI) / 180;
  return {
    x: +(80 + 56 * Math.cos(a)).toFixed(3),
    y: +(80 + 56 * Math.sin(a)).toFixed(3),
  };
});
const GraphicTenTen = () => (
  <PrincipleSvg>
    <path
      d={`M${TEN.map((p) => `${p.x} ${p.y}`).join(" L")} Z`}
      {...stroke(BLUE)}
    />
    {TEN.map((p, k) => (
      <path key={k} d={`M80 80 L${p.x} ${p.y}`} {...stroke(LINE)} />
    ))}
    <circle cx={80} cy={80} r={11} {...stroke(LINE)} />
    <Node x={80} y={80} r={3} />
    {TEN.map((p, k) => (
      <Node key={k} x={p.x} y={p.y} color={BLUE} />
    ))}
  </PrincipleSvg>
);

// 02 - Simplicity Without Compromise. Five tangled pathways converge on one
// point and leave it as one direct line. Every input arrives - nothing is
// lost - but only one path goes forward.
const GraphicSimplicity = () => (
  <PrincipleSvg>
    <path d="M20 34 C44 34 36 66 58 60 S78 44 98 80" {...stroke(LINE)} />
    <path d="M20 57 C40 57 50 94 66 86 S84 62 98 80" {...stroke(LINE)} />
    <path d="M20 80 C32 64 46 104 60 92 S86 70 98 80" {...stroke(LINE)} />
    <path d="M20 103 C40 103 34 70 54 74 S80 112 98 80" {...stroke(LINE)} />
    <path d="M20 126 C46 126 44 96 64 104 S88 96 98 80" {...stroke(LINE)} />
    {[34, 57, 80, 103, 126].map((y) => (
      <Node key={y} x={20} y={y} />
    ))}
    <path d="M98 80 L140 80" {...stroke(BLUE, 1.5)} />
    <Node x={98} y={80} color={BLUE} r={3} />
    <KeyNode x={140} y={80} />
  </PrincipleSvg>
);

// 03 - Evidence Over Assumptions. Five independent evidence points, each on
// its own straight, traceable line with a checkpoint, converge on one
// verified conclusion (double ring).
const EVIDENCE = [
  { x: 24, y: 28 },
  { x: 60, y: 22 },
  { x: 22, y: 80 },
  { x: 28, y: 132 },
  { x: 64, y: 140 },
];
const CONCLUSION = { x: 124, y: 80 };
const GraphicEvidence = () => (
  <PrincipleSvg>
    <circle cx={CONCLUSION.x} cy={CONCLUSION.y} r={15} {...stroke(LINE_SOFT)} />
    {EVIDENCE.map((p, k) => {
      const cx = +(p.x + (CONCLUSION.x - p.x) * 0.55).toFixed(2);
      const cy = +(p.y + (CONCLUSION.y - p.y) * 0.55).toFixed(2);
      return (
        <g key={k}>
          <path d={`M${p.x} ${p.y} L${CONCLUSION.x} ${CONCLUSION.y}`} {...stroke(LINE)} />
          <circle cx={p.x} cy={p.y} r={5} {...stroke(LINE)} />
          <Node x={p.x} y={p.y} r={2} />
          <Node x={cx} y={cy} r={1.75} color={LINE_STRONG} />
        </g>
      );
    })}
    <KeyNode x={CONCLUSION.x} y={CONCLUSION.y} ring={8} />
  </PrincipleSvg>
);

// 04 - Progress Without Regression. Five columns on one continuous
// foundation. Each column keeps every block of the one before it (white,
// intact) and adds one new block (blue): growth that never removes what
// already works.
const UNIT = 16;
const GraphicProgress = () => (
  <PrincipleSvg>
    <path d="M18 134 L142 134" {...stroke(LINE_STRONG)} />
    <path d="M18 139 L142 139" {...stroke(LINE)} />
    {[0, 1, 2, 3, 4].map((col) => {
      const x = 24 + col * 24;
      return Array.from({ length: col + 1 }, (_, row) => {
        const y = 134 - (row + 1) * UNIT - row * 4 - 4;
        const isNew = row === col;
        return (
          <rect
            key={`${col}-${row}`}
            x={x}
            y={y}
            width={UNIT}
            height={UNIT}
            rx={1.5}
            {...stroke(isNew ? BLUE : LINE)}
            fill={isNew ? "hsl(var(--brand-blue) / 0.16)" : "none"}
          />
        );
      });
    })}
  </PrincipleSvg>
);

// 05 - No Shortcuts. The visible surface (top layers, with the symptom on
// it) is cut through: one line goes down past the layers to the root system
// below and ends at the root cause (double ring), where it is resolved.
const GraphicRootCause = () => (
  <PrincipleSvg>
    <path d="M20 36 L140 36" {...stroke(LINE_STRONG)} />
    <path d="M20 50 L140 50" {...stroke(LINE)} strokeDasharray="3 5" />
    <path d="M20 64 L140 64" {...stroke(LINE_SOFT)} strokeDasharray="3 5" />
    <circle cx={80} cy={36} r={5} {...stroke(LINE_STRONG)} />
    <path d="M80 41 L80 96" {...stroke(BLUE, 1.5)} />
    <path d="M80 104 C80 116 62 118 50 132" {...stroke(LINE)} />
    <path d="M80 104 C80 116 98 118 110 132" {...stroke(LINE)} />
    <path d="M80 104 L80 140" {...stroke(LINE)} />
    <path d="M62 118 C54 120 42 120 32 126" {...stroke(LINE_SOFT)} />
    <path d="M98 118 C106 120 118 120 128 126" {...stroke(LINE_SOFT)} />
    <Node x={50} y={132} r={2} />
    <Node x={110} y={132} r={2} />
    <Node x={80} y={140} r={2} />
    <Node x={32} y={126} r={1.75} color={LINE_STRONG} />
    <Node x={128} y={126} r={1.75} color={LINE_STRONG} />
    <KeyNode x={80} y={102} />
  </PrincipleSvg>
);

// ---------------------------------------------------------------------------
// HERO GRAPHIC - Complexity resolved through intelligence.
// Left: seven pathways from irregular sources, crossing and cross-linked.
// Centre: one vertical line (intelligence) receives all seven, in order.
// Right: the seven leave as evenly spaced parallel lines and become a
// precise 7 x 7 lattice inside a blue frame; a single line leaves the
// lattice - sophisticated capability, delivered simply.
// ---------------------------------------------------------------------------
const OUT_Y = [140, 160, 180, 200, 220, 240, 260];
const TANGLE = [
  "M24 72 C96 60 120 214 176 196 S226 124 250 220",
  "M24 118 C88 118 104 40 160 70 S214 182 250 140",
  "M24 168 C70 210 124 306 172 260 S220 196 250 260",
  "M24 206 C84 196 96 104 150 132 S222 176 250 180",
  "M24 252 C78 262 130 150 178 168 S208 252 250 240",
  "M24 300 C92 318 110 112 166 108 S220 140 250 160",
  "M24 340 C92 352 142 236 186 230 S226 214 250 200",
];
const TANGLE_SOURCES = [72, 118, 168, 206, 252, 300, 340];
const CROSS_LINKS = [
  "M88 92 L120 150",
  "M70 196 L118 236",
  "M132 98 L150 132",
  "M104 282 L140 256",
];
const LATTICE_X = [360, 380, 400, 420, 440, 460, 480];

const HeroGraphic = () => (
  <svg
    viewBox="0 36 560 324"
    className="h-auto w-full overflow-visible"
    role="img"
    aria-labelledby="philosophy-graphic-title"
    focusable="false"
  >
    <title id="philosophy-graphic-title">
      Abstract illustration: tangled pathways pass through a single line of
      intelligence and emerge as an ordered, precise structure.
    </title>

    {/* Complexity */}
    <g className="philo-tangle">
      {CROSS_LINKS.map((d) => (
        <path key={d} d={d} {...stroke(LINE_SOFT)} />
      ))}
      {TANGLE.map((d) => (
        <path key={d} d={d} {...stroke(LINE)} />
      ))}
      {TANGLE_SOURCES.map((y) => (
        <Node key={y} x={24} y={y} />
      ))}
      <Node x={88} y={92} r={1.75} color={LINE_STRONG} />
      <Node x={120} y={150} r={1.75} color={LINE_STRONG} />
      <Node x={70} y={196} r={1.75} color={LINE_STRONG} />
      <Node x={118} y={236} r={1.75} color={LINE_STRONG} />
      <Node x={140} y={256} r={1.75} color={LINE_STRONG} />
    </g>

    {/* Intelligence */}
    <g className="philo-gate">
      <path d="M250 112 L250 288" {...stroke(BLUE, 1.5)} />
      <path d="M244 112 L256 112" {...stroke(BLUE, 1.5)} />
      <path d="M244 288 L256 288" {...stroke(BLUE, 1.5)} />
      {OUT_Y.map((y) => (
        <Node key={y} x={250} y={y} color={BLUE} />
      ))}
    </g>

    {/* Clarity: ordered lines, then the lattice */}
    <g className="philo-order">
      {OUT_Y.map((y) => (
        <path key={y} d={`M250 ${y} L480 ${y}`} {...stroke(LINE_STRONG)} />
      ))}
    </g>
    <g className="philo-lattice">
      {LATTICE_X.map((x) => (
        <path key={x} d={`M${x} 140 L${x} 260`} {...stroke(LINE_SOFT)} />
      ))}
      {LATTICE_X.flatMap((x) =>
        OUT_Y.map((y) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={1.6} fill={NODE} />
        )),
      )}
    </g>
    <g className="philo-frame">
      <rect x={360} y={140} width={120} height={120} rx={2} {...stroke(BLUE, 1.5)} />
    </g>
    <g className="philo-output">
      <path d="M480 200 L532 200" {...stroke(BLUE, 1.5)} />
      <KeyNode x={532} y={200} />
    </g>
  </svg>
);

// ---------------------------------------------------------------------------
// The five principles (approved wording, directive section 3).
// ---------------------------------------------------------------------------
const PRINCIPLES = [
  {
    number: "01",
    title: "10/10 Always.",
    body: "Excellence is our standard, not our aspiration. We pursue the highest standards across every dimension of our solutions \u2014 accuracy, functionality, security, performance and user experience.",
    Graphic: GraphicTenTen,
  },
  {
    number: "02",
    title: "Simplicity Without Compromise.",
    body: "We never over-engineer what can be achieved simply, accurately, reliably and efficiently. Complexity must be justified, not assumed.",
    Graphic: GraphicSimplicity,
  },
  {
    number: "03",
    title: "Evidence Over Assumptions.",
    body: "We challenge assumptions, independently validate outcomes and ground our intelligence in evidence. Trust must be earned through rigor and transparency.",
    Graphic: GraphicEvidence,
  },
  {
    number: "04",
    title: "Progress Without Regression.",
    body: "Innovation should build upon what works, not compromise it. Every enhancement must respect and protect the integrity of the capabilities that came before it.",
    Graphic: GraphicProgress,
  },
  {
    number: "05",
    title: "No Shortcuts.",
    body: "We address root causes, not symptoms. We believe that doing things properly is fundamental to building lasting value and earning the confidence of our clients.",
    Graphic: GraphicRootCause,
  },
];

// ---------------------------------------------------------------------------
// Hero motion (see MOTION at the top). "static" = finished picture.
// ---------------------------------------------------------------------------
const PHILOSOPHY_CSS = `
@media (prefers-reduced-motion: no-preference) {
  [data-motion="armed"] .philo-gate,
  [data-motion="armed"] .philo-order,
  [data-motion="armed"] .philo-lattice,
  [data-motion="armed"] .philo-frame,
  [data-motion="armed"] .philo-output { opacity: 0; }
  [data-motion="play"] .philo-gate { animation: philo-wipe-down 600ms cubic-bezier(0.4,0,0.2,1) 150ms both; }
  [data-motion="play"] .philo-order { animation: philo-wipe-right 1000ms cubic-bezier(0.4,0,0.2,1) 650ms both; }
  [data-motion="play"] .philo-lattice { animation: philo-fade 700ms ease 1450ms both; }
  [data-motion="play"] .philo-frame { animation: philo-fade 600ms ease 1950ms both; }
  [data-motion="play"] .philo-output { animation: philo-wipe-right 600ms cubic-bezier(0.4,0,0.2,1) 2400ms both; }
}
@keyframes philo-wipe-down { from { opacity: 0; clip-path: inset(0 0 100% 0); } to { opacity: 1; clip-path: inset(0 0 0 0); } }
@keyframes philo-wipe-right { from { opacity: 0; clip-path: inset(0 100% 0 0); } to { opacity: 1; clip-path: inset(0 0 0 0); } }
@keyframes philo-fade { from { opacity: 0; } to { opacity: 1; } }
`;

type MotionState = "static" | "armed" | "play";

// How the replay works (2026-12-06):
//   - "rearm pending" is set when the page loads and after every navigation
//     (useLocation's key changes on every Link click and Back / Forward).
//   - While a re-arm is pending and the graphic is entirely off screen, it
//     is "armed" (ordered lines, lattice and frame hidden, ready to draw).
//   - When an armed graphic is at least 35% on screen it plays.
//   - On page load, a graphic that is already on screen is left finished.
const useHeroMotion = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [motion, setMotion] = useState<MotionState>("static");
  const motionRef = useRef<MotionState>("static");
  const rearmPending = useRef(true);
  const firstObservation = useRef(true);
  const location = useLocation();
  const firstLocation = useRef(true);

  const motionAllowed = () =>
    typeof window !== "undefined" &&
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const set = (m: MotionState) => {
    motionRef.current = m;
    setMotion(m);
  };

  const fullyOffScreen = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return r.bottom <= 0 || r.top >= window.innerHeight;
  };

  // One observer for the life of the section.
  useEffect(() => {
    const el = ref.current;
    if (!el || !motionAllowed()) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        const isFirst = firstObservation.current;
        firstObservation.current = false;
        if (entry.intersectionRatio === 0 && !entry.isIntersecting) {
          if (rearmPending.current) {
            rearmPending.current = false;
            set("armed");
          }
        } else if (entry.intersectionRatio >= 0.35) {
          if (motionRef.current === "armed") set("play");
          else if (isFirst) rearmPending.current = false; // on screen at load
        } else if (isFirst) {
          rearmPending.current = false; // partly on screen at load
        }
      },
      { threshold: [0, 0.35] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // After every navigation, ask for a replay the next time it comes into
  // view. If it is already off screen, arm it straight away.
  useEffect(() => {
    if (firstLocation.current) {
      firstLocation.current = false;
      return;
    }
    const el = ref.current;
    if (!el || !motionAllowed()) return;
    rearmPending.current = true;
    if (fullyOffScreen(el)) {
      rearmPending.current = false;
      set("armed");
    }
  }, [location.key]);

  return { ref, motion };
};

// ---------------------------------------------------------------------------
// The section.
// ---------------------------------------------------------------------------
const PhilosophySection = () => {
  const { ref: heroRef, motion } = useHeroMotion();

  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="relative overflow-hidden"
      style={{
        // Deep navy, rising at the bottom edge to hsl(220 45% 25%), the top
        // colour of the Schedule a Demo band that follows, so the brand
        // signature leads straight into the call to action.
        background:
          "radial-gradient(ellipse 60% 40% at 78% 14%, hsl(217.6 100% 58% / 0.10) 0%, transparent 70%), linear-gradient(180deg, hsl(220 50% 9%) 0%, hsl(220 48% 12%) 55%, hsl(220 45% 25%) 100%)",
      }}
    >
      <style>{PHILOSOPHY_CSS}</style>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 lg:pt-32 lg:pb-28">
        {/* ---------------- Stage A: introduction ----------------
            The headline runs the full width so it is the dominant element
            and each of its two lines stays on one line from 1024px up
            (measured at 320-1920px); the
            introduction and the graphic sit side by side beneath it. */}
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:hsl(var(--brand-blue-light))] mb-6">
          {PHILOSOPHY_COPY.label}
        </p>
        <h2
          id="philosophy-heading"
          className="text-[2.5rem] sm:text-6xl xl:text-7xl text-foreground leading-[1.05] tracking-tight"
        >
          <span className="block font-bold">{PHILOSOPHY_COPY.headlineLine1}</span>
          <span className="block font-light">{PHILOSOPHY_COPY.headlineLine2}</span>
        </h2>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-y-14 lg:gap-x-12 items-center">
          <div className="lg:col-span-5 max-w-xl space-y-5 text-lg leading-relaxed text-white/80">
            {PHILOSOPHY_COPY.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="lg:col-span-7" ref={heroRef} data-motion={motion}>
            <div className="mx-auto max-w-[620px]">
              <HeroGraphic />
              {/* Labels sit under the three parts of the drawing: centred
                  at x = 125, 250 and 420 of its 560 units. */}
              <div
                aria-hidden="true"
                className="relative mt-3 h-4 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60"
              >
                <span className="absolute left-[22.3%] -translate-x-1/2">Complexity</span>
                <span className="absolute left-[44.6%] -translate-x-1/2">Intelligence</span>
                <span className="absolute left-[75%] -translate-x-1/2">Clarity</span>
              </div>
            </div>
          </div>
        </div>

        {/* ---------------- Stage B: five guiding principles ---------------- */}
        <div className="mt-24 lg:mt-32">
          <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70 mb-8">
            {PHILOSOPHY_COPY.principlesHeading}
          </h3>

          <ol className="border-t border-white/15">
            {PRINCIPLES.map(({ number, title, body, Graphic }) => (
              <li
                key={number}
                className="relative grid grid-cols-[auto_1fr] md:grid-cols-12 gap-x-6 md:gap-x-8 gap-y-5 border-b border-white/15 py-10 lg:py-14"
              >
                {/* a short brand-blue tick where each hairline begins */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 -top-px h-px w-10 bg-[color:hsl(var(--brand-blue))]"
                />

                <div className="md:col-span-1 pt-1">
                  <span className="block text-3xl lg:text-4xl font-light tabular-nums leading-none text-white/70">
                    <span className="sr-only">Principle </span>
                    {number}
                  </span>
                </div>

                <div className="col-start-2 row-start-1 md:col-start-auto md:row-start-auto md:col-span-3 lg:col-span-2 flex justify-end md:justify-start">
                  <div className="h-24 w-24 sm:h-32 sm:w-32 lg:h-36 lg:w-36">
                    <Graphic />
                  </div>
                </div>

                {/* Heading and text travel together: side by side on a
                    desktop window, the text directly under the heading on
                    tablet and phone. */}
                <div className="col-span-2 md:col-span-8 lg:col-span-9 lg:grid lg:grid-cols-9 lg:gap-x-8">
                  <h4 className="lg:col-span-4 text-2xl lg:text-[1.75rem] font-semibold leading-tight text-foreground md:pt-1">
                    {title}
                  </h4>
                  <p className="mt-4 lg:mt-0 lg:col-span-5 text-lg leading-relaxed text-white/80 lg:pt-1">
                    {body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* ---------------- Stage C: closing statement + signature ----------------
            On a phone the signature size follows the screen width (5.4vw)
            so each of its three lines stays on one line down to 320px. */}
        <div className="mt-24 lg:mt-32 grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12 items-end">
          <p className="lg:col-span-5 text-lg lg:text-xl leading-relaxed text-white/80 max-w-xl">
            {PHILOSOPHY_COPY.closing}
          </p>

          <p className="lg:col-span-7 border-l border-[color:hsl(var(--brand-blue))] pl-4 sm:pl-8 text-[clamp(1.125rem,5.4vw,1.75rem)] sm:text-4xl xl:text-5xl font-semibold leading-[1.15] tracking-tight text-foreground">
            {PHILOSOPHY_COPY.signature.map((line, i) => (
              <span
                key={line}
                className={
                  "block " +
                  (i === 1 ? "sm:pl-10 xl:pl-16 " : "") +
                  (i === 2 ? "sm:pl-20 xl:pl-32 " : "")
                }
              >
                {line}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;