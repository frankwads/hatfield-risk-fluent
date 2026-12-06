import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
// 2026-10-06 (Frank): DialogTitle and DialogDescription added to this import
// for the hidden pop-up titles (see the two video dialogs below). Both are
// exported by src/components/ui/dialog.tsx (checked 2026-10-06).
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import JacarandaIcon from "@/components/JacarandaIcon";
import HoverBinaryLogo from "@/components/HoverBinaryLogo";
// 2026-10-19 (Frank): the PDF icon now lives in its own component so the
// NEXUS and SIGNAL product pages can use the same drawing (see
// src/components/PdfIcon.tsx). It was defined inline here from 2026-10-02
// (rev 16) until today; the drawing and the default size are unchanged.
import PdfIcon from "@/components/PdfIcon";
// 2026-11-12 (Frank): one definition of the product wordmark, shared with
// the product pages, so font and colour are the same everywhere.
// 2026-12-05 (Frank): on this page the two-tone wordmark is now used ONLY in
// the ticker's dark heading boxes (tickerWordmark below); see the
// 2026-12-05 entry in the rename notes.
import ProductName from "@/components/ProductName";
// 2026-12-05 (Frank, "Our Philosophy" directive): the homepage philosophy
// section, defined in its own file (src/components/PhilosophySection.tsx).
// It is placed after Processing Intelligence and before Schedule a Demo; see
// the note where it is rendered below.
import PhilosophySection from "@/components/PhilosophySection";
import heroNetwork from "@/assets/hero-network.jpg";
import logoColor from "@/assets/logo-color.png";
import heroHLogo from "@/assets/hero-h-logo.png";
import hero3dLogo from "@/assets/hero-3d-logo.png";
import { ArrowRight, Play } from "lucide-react";

// 2026-11-12 (Frank): PRODUCT RENAME. SIGNAL is now HatfieldIQ and NEXUS is
// now HatfieldRISQ ("rebrand both"; "visible wording only"). What changed in
// this file, and nothing else:
//   - every product name a visitor can read or a screen reader announces;
//   - the ticker heading boxes carry the new descriptor and tagline
//     (HatfieldIQ: "Enterprise Intelligence. Know what matters.";
//      HatfieldRISQ: "Intelligent Third-Party Risk Management. Manage what
//      matters."), replacing "Your GPS for business decisions." and "The
//     operating system for third-party risk.";
//   - the two-tone wordmark (white "Hatfield", blue "IQ" / "RISQ") in the
//     ticker heading boxes, drawn by tickerWordmark() below;
//   - the trademark symbol appears on the wordmark ONLY, once per product on
//     this page: on the bold product name that opens each hero panel. Running
//     text says plain HatfieldIQ / HatfieldRISQ;
//   - "Introducing SIGNAL / Hatfield.ai Real-Time Surveillance" reads
//     "INTRODUCING HatfieldIQ / Enterprise Intelligence";
//   - the two video buttons read "HatfieldRISQ Commercial" and "HatfieldIQ
//     Commercial". The VIDEOS THEMSELVES still say NEXUS and SIGNAL.
// 2026-11-12, later (Frank): the product pages are now served at /iq and /risq
// (the old /signal and /nexus still open the same pages), and the three PDFs
// are renamed HatfieldIQ.pdf, HatfieldRISQ.pdf and
// HatfieldIQ_vs_HatfieldRISQ_Comparison.pdf (the old file names redirect to
// the new ones, see vercel.json). This overrides any line in this file that
// says the addresses or PDF file names are unchanged.
// NOT changed, on purpose: web addresses (/signal, /nexus), file names
// (Hatfield.ai_SIGNAL.pdf, Hatfield.ai_NEXUS.pdf, the comparison PDF, the two
// .mp4 files), constant names (NEXUS_PDF_SRC, SIGNAL_HEADING ...) and the
// dated history comments below, which keep the names in use when they were
// written. The lower-case wordplay ("Signal. Not noise.", "You have a signal
// problem.") stays.
// 2026-11-13 (Frank): ONE BRAND BLUE ("let's go option B"; "hatfieldIQ and
// HatfieldRISQ in commercial boxes need to be blue consistently and in
// 'Together...' paragraph"). The brand blue is #2979FF, defined once as
// --brand-blue in src/index.css. What changed in this file, and nothing else:
//   - the "Together..." line, the two commercial buttons and the Platform
//     Capabilities panel now draw each product name as the two-tone wordmark
//     (ProductName: "Hatfield" in the colour of the text around it, "IQ" /
//     "RISQ" in brand blue). This overrides the 2026-11-12 line above that
//     says running text keeps the plain name, for those three places only;
//   - the wordmarks that were already two-tone (ticker heading boxes, hero
//     panels) pick up the brand blue through ProductName; nothing was edited
//     here for them.
// NOT changed: the trademark symbol still appears only on the two hero panel
// names; the names inside the pale ticker boxes stay plain text (the brand
// blue is too faint on that background); screen-reader titles, the video
// title attributes and the download fallback text stay plain text.
// 2026-11-13, later (Frank): "can we remove these 2 links". The "Explore
// Capabilities" button and the framed "INTRODUCING HatfieldIQ / Enterprise
// Intelligence" link are removed from the hero. The three video buttons
// stay, in the same order. Both destinations are still one click away:
// Capabilities from the header menu, and the HatfieldIQ page from the header
// menu and from the HatfieldIQ heading box in the ticker. The ArrowRight icon
// was used only by those two links and was dropped then; it is imported again
// since 2026-11-18 for the arrow on the launch announcement strip. Dated
// comments further down that describe the two links are history.
// 2026-11-13, later (Frank): "the .ai ... is still white instead of blue".
// ".ai" is now brand blue wherever the company name Hatfield.ai is shown in
// the hero, matching ".ai" in the header logo: in the opening sentence
// ("Hatfield.ai(TM) brings ...") and on the "Hatfield.ai Introduction" video
// button. Screen-reader titles and the video title stay plain text.
// 2026-11-14 (Frank): "yes let's make one step bolder". Those two blue ".ai"
// are one weight step heavier than the text around them: medium (500) in
// the regular-weight sentence, semibold (600) on the button. The product
// wordmarks on this page get the same treatment through ProductName.
// 2026-12-05 (Frank): TEXT-COLOUR REFINEMENT ("remove decorative blue text
// highlighting from company and product names throughout the main body";
// "keep the ticker's dark heading boxes as is"). Colour only, no redesign.
// What changed in this file, and nothing else:
//   - ".ai" in "Hatfield.ai" is no longer blue and no longer one weight step
//     heavier: the announcement strip, the opening sentence and the
//     "Hatfield.ai Introduction" button. It now matches "Hatfield" beside it.
//   - HatfieldIQ / HatfieldRISQ are plain text, in the colour of the text
//     around them, in: the announcement strip, the two hero panels, the
//     "Together..." line, the two commercial buttons and the Platform
//     Capabilities panel. "IQ" / "RISQ" lose the blue and the extra weight
//     step with it (Frank agreed both go together, 2026-12-05). This
//     overrides the 2026-11-13 and 2026-11-14 entries above for those places.
//   - The announcement strip and the hero panels kept the name white
//     (text-foreground) and heavier than the sentence around it; that is now
//     <strong className="font-semibold text-foreground">, the same lead-in
//     style the Platform Capabilities panel already uses.
// NOT changed: the header (Navigation) keeps its blue accents; the ticker's
// dark heading boxes keep the two-tone wordmark (tickerWordmark, ProductName
// with onDark); the blue "NEW" badge, focus outlines, the Schedule a Demo
// button, logos, images, PDFs and videos; the trademark symbol stays on the
// two hero panel names only; all wording, layout, sizes and spacing.

// 2026-11-18 (Frank): "have something on homepage announcing the launch and
// linking to the press release". A slim announcement strip sits above the
// hero headline: a blue "NEW" tag, "Hatfield.ai launches HatfieldIQ - read
// the announcement" and an arrow, linking to the press release page
// (LAUNCH_RELEASE_PATH, src/pages/insights/HatfieldIQLaunch.tsx). The
// product name is the two-tone wordmark WITHOUT the trademark symbol (the
// symbol stays on the two hero panel names only, per the 2026-11-12 rule
// above). One line tall; the hero already centres its content, so the hero
// and ticker still share the first screen. To retire the strip later, delete
// the block marked "LAUNCH ANNOUNCEMENT" in the hero; nothing else uses it.
const LAUNCH_RELEASE_PATH = "/insights/hatfieldiq-launch";

// 2026-09-19: Commercial video (button now labelled "Hatfield.ai Commercial",
// see the button comment below). Served as a static file from
// public/videos/ (not imported from src/assets) so Vite copies it verbatim
// and the browser can stream it. The file is a web re-encode of
// Commercial_revised.mp4 (141.8 MB -> 35.8 MB, H.264 + AAC, moov atom moved
// to the front with +faststart so playback starts before the download ends).
// The original was over GitHub's 100 MB per-file limit and could not be pushed.
// 2026-09-19 (rename): the file path and this constant name deliberately keep
// "nexus" so the already-pushed 35.8 MB video does not have to be renamed or
// re-pushed; only the visible wording changed.
// 2026-10-28 (Frank): the button is now "Hatfield.ai NEXUS Commercial" and a
// second button, "Hatfield.ai SIGNAL Commercial", sits beside it. The SIGNAL
// video is served the same way from public/videos/ and must be placed there
// under exactly this name (lower-case, hyphen, no spaces — Vercel's servers
// are case-sensitive and a space would become %20 in the URL):
//   public/videos/signal-commercial.mp4
const NEXUS_COMMERCIAL_SRC = "/videos/nexus-commercial.mp4";
const SIGNAL_COMMERCIAL_SRC = "/videos/signal-commercial.mp4";

// 2026-10-02 (rev 11, Frank): "add pdf icons to nexus and signal boxes and
// link to revised pdf docs for each if either box is clicked on". The two
// product overviews are served as static files from public/docs/, the same
// way the commercial video is served from public/videos/. The files must be
// placed there under exactly these names:
//   public/docs/Hatfield.ai_NEXUS.pdf
//   public/docs/Hatfield.ai_SIGNAL.pdf
// To publish a revised PDF, replace the file and keep the name.
const NEXUS_PDF_SRC = "/docs/HatfieldRISQ.pdf";
const SIGNAL_PDF_SRC = "/docs/HatfieldIQ.pdf";

// 2026-10-19 (Frank): the three-page SIGNAL vs NEXUS comparison PDF, served
// from public/docs/ like the two product overviews, under the name already
// in the tree:
//   public/docs/Hatfield_SIGNAL_vs_NEXUS_Comparison.pdf
// The panel that links to it is in the Platform Capabilities section below.
const COMPARISON_PDF_SRC = "/docs/HatfieldIQ_vs_HatfieldRISQ_Comparison.pdf";

// 2026-10-02 (rev 16, Frank): "a it is". The PDF icon on the NEXUS and
// SIGNAL boxes is option A: a WHITE page with a folded corner and a small
// RED label reading "PDF" across it. 2026-10-19: the drawing moved to
// src/components/PdfIcon.tsx (imported above) so the product pages share it.

// ---------------------------------------------------------------------------
// HOMEPAGE TICKER CONTENT
// 2026-10-02 (rev 20, Frank): "can we have signal/nexus deep blue heading
// box plus 3 equally sized content boxes slide in and then morph in and then
// slide and then morph" / "okay option a".
//
// The ticker is now a set of FRAMES. A frame is the deep blue NEXUS or
// SIGNAL heading box followed by three content boxes of equal width, filling
// the page width exactly, so nothing is cut off at the edge.
//
// Content is organised as four VISITS, alternating NEXUS, SIGNAL, NEXUS,
// SIGNAL. Each visit has exactly SIX content boxes, shown three at a time:
//   - when the product changes, the whole frame SLIDES out and the next
//     product's frame slides in;
//   - when the product stays the same, the heading box stays where it is
//     and the three content boxes MORPH (fade) into the next three.
// So a loop reads: NEXUS slides in, morphs; SIGNAL slides in, morphs; NEXUS
// slides in, morphs; SIGNAL slides in, morphs; then round again. Eight
// frames, about 45 seconds.
//
// Option A content changes (Frank, 2026-10-02), to give 12 NEXUS and 12
// SIGNAL boxes:
//   - REMOVED from NEXUS: "Stop managing third-party risk in pieces" (its
//     point is made by "Connected. Not stitched.") and "The relationship
//     changes". Both remain in the NEXUS PDF.
//   - ADDED to SIGNAL: "Built by a practitioner".
//   - REMOVED: the closing Hatfield.ai tile, which has no place in a
//     heading-plus-three layout.
// All other wording is unchanged from rev 10 and matches the final NEXUS
// and SIGNAL PDFs. The four original homepage stats remain without
// percentages ("Eliminate redundant processing", "Reduce assessment
// overhead", "Audit ready", "SLA tracking").
//
// EVERYTHING the ticker says is in TICKER_VISITS below and nowhere else.
//   - Edit a box:   change its headline or value text.
//   - Reorder:      move a box's line within its visit, or move a visit.
//   - Keep SIX boxes in every visit. With a different number the last frame
//     of that visit would show fewer than three boxes.
//   - The heading box wording and link are in NEXUS_HEADING,
//     SIGNAL_HEADING and GOVERNANCE_HEADING, defined once and reused.
//
// Content governance: no percentage, ranking, source count or list count
// appears in the ticker. The only figure is the three named
// financial-health models.
//
// Links: only the deep blue heading boxes are links. SIGNAL goes to
// /signal, the same address the hero's "Introducing SIGNAL" link uses.
// NEXUS went to /contact until 2026-10-19 because there was no dedicated
// NEXUS page; 2026-10-19 (Frank): it now goes to /nexus, the NEXUS product
// page (src/pages/Nexus.tsx), the same address the header NEXUS link and
// the email signature use.
// Punctuation: apostrophes are typographic, matching the rest of this page.
//
// 2026-10-13 (Frank, AI governance tranche, option A): AI governance is now
// a FIFTH visit, after the second SIGNAL visit: a deep blue "AI GOVERNANCE"
// heading box ("Intelligence without surrendering control.") linking to the
// new /about/ai-governance page, with SIX boxes, one per principle on that
// page (src/pages/AIGovernance.tsx). It replaces the slim governance band
// that briefly sat below the ticker; that band is removed. Product change
// GOVERNANCE -> NEXUS slides like any other. The loop is now ten frames on
// a desktop window, about 57 seconds (was eight, about 45).
// The governance boxes state principles in the same words as the
// governance page; they make no feature or percentage claim, in line with
// the content-governance rule above.
// ---------------------------------------------------------------------------
type TickerProduct = "HatfieldRISQ" | "HatfieldIQ" | "AI GOVERNANCE";
type TickerHeading = { headline: TickerProduct; value: string; href: string };
type TickerBox = { headline: string; value: string };
type TickerVisit = { heading: TickerHeading; boxes: TickerBox[] };
// 2026-11-12 (rename): the ticker used to upper-case its headings in CSS,
// which would print HATFIELDIQ and lose the brand's capitalisation. The CSS
// "uppercase" class is removed from the three ticker text spans; brandCase()
// upper-cases a box headline in code and then restores the two product names,
// and tickerWordmark() draws a product heading as the two-tone wordmark.
const brandCase = (text: string) =>
  text
    .toUpperCase()
    .replace(/HATFIELDIQ/g, "HatfieldIQ")
    .replace(/HATFIELDRISQ/g, "HatfieldRISQ");

const tickerWordmark = (headline: TickerProduct) =>
  headline === "HatfieldIQ" ? (
    <ProductName product="IQ" onDark />
  ) : headline === "HatfieldRISQ" ? (
    <ProductName product="RISQ" onDark />
  ) : (
    headline
  );


const NEXUS_HEADING: TickerHeading = {
  headline: "HatfieldRISQ",
  value: "Intelligent Third-Party Risk Management. Manage what matters.",
  href: "/risq", // 2026-11-12: the HatfieldRISQ page; /nexus still works
};
const SIGNAL_HEADING: TickerHeading = {
  headline: "HatfieldIQ",
  value: "Enterprise Intelligence. Know what matters.",
  href: "/iq", // 2026-11-12: the HatfieldIQ page; /signal still works
};
// 2026-10-13: governance heading box. On a 768-1279px window the heading box
// is narrower, so "AI GOVERNANCE" may wrap onto two lines; the 112px box has
// room for that plus the two-line value below it.
const GOVERNANCE_HEADING: TickerHeading = {
  headline: "AI GOVERNANCE",
  value: "Intelligence without surrendering control.",
  href: "/about/ai-governance",
};

const TICKER_VISITS: TickerVisit[] = [
  {
    heading: NEXUS_HEADING,
    boxes: [
      { headline: "Connected. Not stitched.", value: "You don’t have a third-party problem. You have a fragmentation problem." },
      { headline: "One authoritative identity", value: "Every third party resolves to one legal entity." },
      { headline: "Eliminate redundant processing", value: "Onboard once. Assess once." },
      { headline: "Reduce assessment overhead", value: "Valid prior assessments and evidence are reused, not repeated." },
      { headline: "Contract right", value: "Reviewed by two AI models and mapped to the regulators that govern you." },
      { headline: "Watch always", value: "HatfieldIQ built in. One register entry per issue, not hundreds of alerts." },
    ],
  },
  {
    heading: SIGNAL_HEADING,
    boxes: [
      { headline: "The signal is already there", value: "Know before risk alerts become your news headline." },
      { headline: "Signal. Not noise.", value: "You don’t have an information problem. You have a signal problem." },
      { headline: "The company is the story", value: "HatfieldIQ sees the whole picture." },
      { headline: "Know what changed", value: "Financials, cyber, sanctions, litigation, regulation and supply chain." },
      { headline: "Know what matters", value: "Tested for materiality and consolidated into one event." },
      { headline: "Know where to act", value: "Severity-ranked and summed up in one daily brief." },
    ],
  },
  {
    heading: NEXUS_HEADING,
    boxes: [
      { headline: "AI automates. You decide.", value: "AI proposes. Logic verifies. Your people decide." },
      { headline: "Audit ready", value: "Every decision on the record." },
      { headline: "SLA tracking", value: "Days outstanding and performance, by domain and team." },
      { headline: "The examiner arrives", value: "Eight regulatory reports on demand." },
      { headline: "Built to replace, not to add", value: "One platform. No suite to buy. No per-vendor data fees." },
      { headline: "Your risk appetite, not ours", value: "Settings your administrators change on screen. No code." },
    ],
  },
  {
    heading: SIGNAL_HEADING,
    boxes: [
      { headline: "Three financial-health models", value: "Piotroski F-Score, Altman Z-Score, Merton." },
      { headline: "Are we watching the right company?", value: "Every name resolved to its registered legal entity." },
      { headline: "Not separate feeds", value: "One intelligence picture." },
      { headline: "A thirteenth question? Ask HatfieldIQ.", value: "Answers from your own portfolio evidence." },
      { headline: "10 users or 1,000. One price.", value: "Priced for the portfolio, not the person." },
      { headline: "Built by a practitioner", value: "Designed around how the work actually gets done." },
    ],
  },
  {
    // 2026-10-13: one box per governance principle, in the order of the
    // six principles on /about/ai-governance.
    heading: GOVERNANCE_HEADING,
    boxes: [
      { headline: "Human accountability", value: "Material risk decisions remain with your people." },
      { headline: "Transparent and traceable", value: "AI insight kept distinct from verified source evidence." },
      { headline: "Controlled AI authority", value: "Defined permissions. Autonomy is not accountability." },
      { headline: "Security built in", value: "Data protection across the whole AI lifecycle." },
      { headline: "Resilient by design", value: "Prepared for failure, compromise and the unexpected." },
      { headline: "Always improving", value: "Tested and reviewed as models and threats change." },
    ],
  },
];

// ---------------------------------------------------------------------------
// HOMEPAGE TICKER MECHANICS (no wording below this line)
//
// History, briefly: revs 9 to 18 tried to make a continuous crawl of small
// text look smooth and could not (tests on 2026-10-02 showed the movement
// was steady and the strip's width was not the cause; small sharp text
// simply looks jerky while sliding slowly). Rev 19 replaced the crawl with
// "rest, then glide one tile". Rev 20 replaces that with frames.
//
// How it works now:
//   - A frame RESTS, perfectly still, for TICKER_REST_MS. Text at rest is
//     drawn sharp.
//   - Then it changes to the next frame, taking TICKER_CHANGE_MS: a SLIDE
//     if the product changes, a MORPH (fade) if it does not.
//   - Hovering over the ticker, or tabbing into it, holds the current frame.
//   - Reduced-motion setting: frames still change, but instantly, with no
//     slide or fade.
//   - How many content boxes a frame holds depends on the window width, so
//     the text always fits: three on a desktop window (1280px and wider),
//     two on a small laptop or tablet (768px to 1279px), one on a phone,
//     where the heading box sits above the content box. The six boxes of a
//     visit are simply dealt out three, two or one at a time.
//   - Tiles are 112px tall (h-28; 96px before) so a value line can wrap to
//     two lines inside an equal-width box.
//   - Two frames are drawn during a change: the outgoing one and the
//     incoming one. The outgoing one is hidden from screen readers and its
//     link is skipped by the Tab key.
// To tune: TICKER_REST_MS is how long a frame stays (5 seconds);
// TICKER_CHANGE_MS is how long a slide or morph takes (0.7 seconds).
// ---------------------------------------------------------------------------
const TICKER_REST_MS = 5000;
const TICKER_CHANGE_MS = 700;

type TickerFrame = { heading: TickerHeading; boxes: TickerBox[] };

const buildTickerFrames = (boxesPerFrame: number): TickerFrame[] => {
  const frames: TickerFrame[] = [];
  TICKER_VISITS.forEach((visit) => {
    for (let i = 0; i < visit.boxes.length; i += boxesPerFrame) {
      frames.push({
        heading: visit.heading,
        boxes: visit.boxes.slice(i, i + boxesPerFrame),
      });
    }
  });
  return frames;
};

const pickBoxesPerFrame = () =>
  window.innerWidth >= 1280 ? 3 : window.innerWidth >= 768 ? 2 : 1;

const TICKER_CSS = `
@keyframes hatfield-frame-slide-in { from { transform: translateX(100%); } to { transform: translateX(0); } }
@keyframes hatfield-frame-slide-out { from { transform: translateX(0); } to { transform: translateX(-100%); } }
@keyframes hatfield-frame-fade-in { from { opacity: 0; } to { opacity: 1; } }
.hatfield-frame-slide-in { animation: hatfield-frame-slide-in ${TICKER_CHANGE_MS}ms cubic-bezier(0.4, 0, 0.2, 1) both; }
.hatfield-frame-slide-out { animation: hatfield-frame-slide-out ${TICKER_CHANGE_MS}ms cubic-bezier(0.4, 0, 0.2, 1) both; }
.hatfield-frame-morph-in { animation: hatfield-frame-fade-in ${TICKER_CHANGE_MS}ms ease both; }
@media (prefers-reduced-motion: reduce) {
  .hatfield-frame-slide-in, .hatfield-frame-morph-in { animation: none; }
  .hatfield-frame-slide-out { animation: none; visibility: hidden; }
}
`;

type TickerView = {
  current: number;
  previous: number | null;
  mode: "none" | "slide" | "morph";
};

const HomepageTicker = () => {
  const [boxesPerFrame, setBoxesPerFrame] = useState(3);
  const [view, setView] = useState<TickerView>({
    current: 0,
    previous: null,
    mode: "none",
  });
  const heldRef = useRef({ hover: false, focus: false });

  // Three, two or one content boxes per frame, following the window width.
  useEffect(() => {
    const apply = () => setBoxesPerFrame(pickBoxesPerFrame());
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);

  const frames = useMemo(
    () => buildTickerFrames(boxesPerFrame),
    [boxesPerFrame],
  );

  // A different number of boxes per frame means a different set of frames,
  // so start again from the first one.
  useEffect(() => {
    setView({ current: 0, previous: null, mode: "none" });
  }, [boxesPerFrame]);

  // Rest, then change. This runs once per frame change, not per animation
  // frame; the slide and the morph themselves are CSS animations.
  useEffect(() => {
    if (frames.length < 2) return;
    const timer = window.setInterval(() => {
      if (heldRef.current.hover || heldRef.current.focus) return;
      setView((v) => {
        const from = v.current % frames.length;
        const next = (from + 1) % frames.length;
        const productChanges =
          frames[next].heading.headline !== frames[from].heading.headline;
        return {
          current: next,
          previous: from,
          mode: productChanges ? "slide" : "morph",
        };
      });
    }, TICKER_REST_MS + TICKER_CHANGE_MS);
    return () => window.clearInterval(timer);
  }, [frames]);

  const renderFrame = (frameIndex: number, role: "current" | "previous") => {
    const frame = frames[frameIndex % frames.length];
    const isCurrent = role === "current";
    const animationClass = isCurrent
      ? view.mode === "slide"
        ? " hatfield-frame-slide-in"
        : view.mode === "morph"
          ? " hatfield-frame-morph-in"
          : ""
      : view.mode === "slide"
        ? " hatfield-frame-slide-out"
        : "";

    return (
      <div
        key={`${role}-${frameIndex}`}
        aria-hidden={!isCurrent}
        className={
          "absolute inset-0 flex flex-col md:flex-row gap-3 md:gap-4 px-4 bg-white" +
          animationClass
        }
      >
        <a
          href={frame.heading.href}
          tabIndex={isCurrent ? undefined : -1}
          className="h-20 md:h-28 md:w-56 xl:w-72 flex-shrink-0 px-6 rounded-lg flex flex-col justify-center bg-[hsl(215,45%,15%)] text-white transition-opacity duration-300 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(215,65%,48%)]"
        >
          <span className="block font-bold leading-tight text-xl tracking-[0.18em]">
            {tickerWordmark(frame.heading.headline)}
          </span>
          <span className="block mt-1.5 text-sm font-medium leading-snug text-white/80">
            {frame.heading.value}
          </span>
        </a>

        {frame.boxes.map((box, boxIndex) => (
          <div
            key={boxIndex}
            className="h-28 flex-1 basis-0 min-w-0 overflow-hidden px-6 rounded-lg flex flex-col justify-center bg-[hsl(215,25%,75%)] text-[hsl(215,45%,15%)] border border-gray-300"
          >
            <span className="block mb-1 text-[10px] font-semibold leading-none tracking-[0.12em] opacity-70">
              {frame.heading.headline}
            </span>
            <span className="block font-bold leading-tight text-sm xl:text-base tracking-[0.08em]">
              {brandCase(box.headline)}
            </span>
            <span className="block mt-1.5 text-xs xl:text-sm font-medium leading-snug">
              {box.value}
            </span>
          </div>
        ))}
      </div>
    );
  };

  const current = view.current % frames.length;
  const previous =
    view.previous === null ? null : view.previous % frames.length;

  return (
    <section
      data-stat-section
      aria-label="HatfieldRISQ, HatfieldIQ and AI governance highlights"
      className="bg-white py-3"
    >
      <style>{TICKER_CSS}</style>

      {/* Height: on a phone the heading box (80px) sits above the content
          box (112px) with a 12px gap = 204px; from tablet up it is one row
          of 112px. */}
      <div
        className="relative overflow-hidden h-[12.75rem] md:h-28"
        onMouseEnter={() => {
          heldRef.current.hover = true;
        }}
        onMouseLeave={() => {
          heldRef.current.hover = false;
        }}
        onFocus={() => {
          heldRef.current.focus = true;
        }}
        onBlur={() => {
          heldRef.current.focus = false;
        }}
      >
        {previous !== null &&
          previous !== current &&
          renderFrame(previous, "previous")}
        {renderFrame(current, "current")}
      </div>
    </section>
  );
};

const Index = () => {
  // 2026-10-06 (Frank): "Process Automation" description no longer claims
  // "70% reduction in assessment overhead". The ticker dropped that figure
  // on 2026-10-02 because no published evidence backs it, and this section
  // now matches. Wording is Frank's own (2026-10-06).
  const features = [
    {
      title: "AI-Powered Intelligence",
      description:
        "Third-party normalization and corporate hierarchy mapping with intelligent entity resolution",
    },
    {
      title: "Automated Screening",
      description:
        "Integrated OFAC screening and automated financial viability assessments using Piotroski F-Score",
    },
    {
      title: "Dynamic Risk Assessment",
      description:
        "Configurable risk tolerance thresholds with intelligent reuse of prior due diligence",
    },
    {
      title: "Smart Contracts",
      description:
        "Auto-populated contract templates with risk and engagement data",
    },
    {
      title: "Flexible Integration",
      description:
        "Rapid systems integration using hub-and-spoke architecture with sophisticated reporting",
    },
    {
      title: "Process Automation",
      description:
        "Eliminate redundant processing resulting in a significant reduction in assessment overhead",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      {/* 2026-09-22 (Frank): hero moved up one line. Top padding reduced
          from pt-32 (128px) to pt-24 (96px) — 32px, which is one line of
          the hero body text (text-xl, leading-relaxed = ~32.5px). The
          heading and everything below it in the hero rise together; no
          other spacing, text or layout changed.
          2026-10-01 (Frank, option B): the hero is now a two-column split
          on desktop (lg, 1024px+ windows) so that it and the scrolling
          banner below fit in one screen. Left column: headline, opening
          sentence, the "Together..." line and the four actions. Right
          column: the 3D logo with the NEXUS and SIGNAL paragraphs as two
          panels beneath it. Every word of the copy and every button is
          unchanged; only their arrangement and sizes changed. Bottom
          padding drops from pb-20 to pb-10; pt-24 is kept.
          The grid has three blocks. On desktop blocks 1 and 3 stack in the
          left column and block 2 spans the right column. On tablet and
          phone they simply stack in reading order 1, 2, 3 — headline and
          opening sentence, then logo + NEXUS + SIGNAL, then "Together..."
          and the buttons — the same order the page read in before.
          2026-10-01 (rev 2, Frank): "the home page should be sized so you
          don't see beyond the scrolling banner". The hero and the banner
          are now wrapped in one first-screen block that is exactly as tall
          as the browser window (min-h-screen = 100% of the window height).
          The banner keeps its natural height at the bottom of that block
          and the hero stretches (flex-1) to fill everything above it, with
          its content centred vertically in the space, so the bottom edge
          of the banner sits on the bottom edge of the window and Platform
          Capabilities only appears once the visitor scrolls. This works
          because the Navigation bar floats over the top of the hero rather
          than taking up its own row (that is what pt-24 has always made
          room for). If the window is too short to hold the hero and the
          banner, the block grows past the window instead of cutting
          anything off, so nothing is ever clipped.
          Also rev 2: "third-party" in the headline can no longer split
          across two lines (it was breaking as "third-" / "party"). */}
      <div className="min-h-screen flex flex-col">
        <section
          className="relative pt-24 pb-10 overflow-hidden flex-1 flex items-center"
          style={{ background: "var(--gradient-hero)" }}
        >
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-6">
              {/* Block 1: headline + opening sentence (left column, top) */}
              <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
                {/* LAUNCH ANNOUNCEMENT (2026-11-18) - see LAUNCH_RELEASE_PATH. */}
                <Link
                  to={LAUNCH_RELEASE_PATH}
                  className="group mb-5 inline-flex max-w-full items-center gap-3 rounded-full border border-white/25 bg-white/5 py-1.5 pl-1.5 pr-4 text-sm text-muted-foreground transition-colors duration-300 hover:bg-white/10 hover:border-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="shrink-0 rounded-full bg-[color:hsl(var(--brand-blue))] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                    New
                  </span>
                  {/* 2026-12-05: names plain, no blue (see rename notes). */}
                  <span className="min-w-0">
                    Hatfield.ai launches{" "}
                    <strong className="font-semibold text-foreground">HatfieldIQ</strong>
                    <span className="hidden sm:inline"> &mdash; read the announcement</span>
                  </span>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-foreground leading-tight mb-5">
                  AI-powered{" "}
                  <span className="whitespace-nowrap">third-party</span>{" "}
                  risk&nbsp;management
                </h1>

                {/* 2026-09-19 (Frank): hero copy replaced. The old three
                    paragraphs (secure TPRM platform / developed as a prototype /
                    inviting beta clients) now describe the two products, NEXUS
                    and SIGNAL. 2026-09-19 (rev 2, Frank): the product names
                    that open the NEXUS and SIGNAL paragraphs are bold
                    (<strong>) so each paragraph leads with its product, same
                    colour and size as the sentence around them.
                    2026-10-01 (option B): body copy is text-lg (was
                    text-lg/md:text-xl) so the hero is short enough to share
                    the screen with the banner.
                    2026-11-13 (Frank): ".ai" in brand blue, as in the
                    header logo. Wording unchanged.
                    2026-12-05 (Frank): ".ai" back to the sentence's own
                    colour and weight. */}
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Hatfield.ai&trade; brings third-party risk management and real-world
                  risk intelligence together on one AI-native platform.
                </p>
              </div>

              {/* Block 2: logo + NEXUS and SIGNAL panels (right column) */}
              <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center flex flex-col gap-4">
                {/* 2026-10-01 (rev 3, Frank): logo made more prominent.
                    Desktop width goes from w-36 (144px) to w-56 (224px),
                    about one and a half times the size; phone and tablet
                    go from w-32/w-40 to w-40/w-48. Position is unchanged
                    (right-aligned above the NEXUS panel on desktop, centred
                    on phone and tablet).
                    2026-10-01 (rev 5, Frank): "center h logo over nexus and
                    signal boxes and increase size". The logo is now centred
                    above the two panels at every screen size (the desktop
                    right-alignment, lg:justify-end, is removed) and grows
                    again: desktop w-56 (224px) to w-72 (288px), twice the
                    original 144px; phone and tablet w-40/w-48 to
                    w-44/w-52.
                    2026-10-01 (rev 6, Frank): "slightly bigger". One step
                    up at every size: desktop w-72 (288px) to w-80 (320px),
                    about 11% larger; phone and tablet w-44/w-52 to
                    w-48/w-56. Still centred above the two panels. */}
                <div className="flex justify-center">
                  <img
                    src={hero3dLogo}
                    alt="Hatfield 3D Logo"
                    // 2026-12-06 (Frank, "fix it"): width and height give
                    // the browser the image's real size (500 x 500 pixels)
                    // before it downloads, so it reserves the space from the
                    // first frame. Without them the hero grew by about 140px
                    // when the logo arrived (~0.6s after load), pushing the
                    // whole page down: a link such as /#philosophy or
                    // /#capabilities landed about 40px short of its section,
                    // and the homepage scored 0.106 for layout shift. The
                    // classes below still set the size shown on screen, so
                    // the logo looks exactly as before.
                    width={500}
                    height={500}
                    className="w-48 sm:w-56 lg:w-80 h-auto object-contain"
                  />
                </div>

                {/* 2026-10-02 (rev 11, Frank): the NEXUS and SIGNAL panels
                    are now links. Clicking anywhere on a panel opens that
                    product's three-page PDF in a new browser tab. The
                    wording, border, background, padding and text size of the
                    panels are unchanged; the panel brightens slightly on
                    hover and shows a focus outline for keyboard users. The
                    files come from public/docs/ (NEXUS_PDF_SRC and
                    SIGNAL_PDF_SRC at the top of this file).
                    2026-10-02 (rev 16, Frank): the icon at the right of each
                    panel is the white page with a red "PDF" label (PdfIcon,
                    src/components/PdfIcon.tsx). Panel size, copy, spacing
                    and click behaviour are unchanged.
                    2026-12-05 (Frank): the product name opening each panel
                    is plain white text, no blue suffix; trademark kept. */}
                <a
                  href={NEXUS_PDF_SRC}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="HatfieldRISQ overview, PDF, opens in a new tab"
                  className="group flex items-start gap-4 rounded-lg border border-white/20 bg-white/5 p-5 transition-colors duration-300 hover:bg-white/10 hover:border-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="flex-1 text-base text-muted-foreground leading-relaxed">
                    <strong className="font-semibold text-foreground">HatfieldRISQ&trade;</strong> provides the
                    operating system for third-party risk —
                    managing the entire lifecycle from intake and legal-entity
                    resolution through contracting, risk assessment, operational
                    resilience, regulatory compliance and reporting.
                  </span>

                  <span className="flex-shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5">
                    <PdfIcon />
                  </span>
                </a>

                <a
                  href={SIGNAL_PDF_SRC}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="HatfieldIQ overview, PDF, opens in a new tab"
                  className="group flex items-start gap-4 rounded-lg border border-white/20 bg-white/5 p-5 transition-colors duration-300 hover:bg-white/10 hover:border-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="flex-1 text-base text-muted-foreground leading-relaxed">
                    <strong className="font-semibold text-foreground">HatfieldIQ&trade;</strong> provides the
                    intelligence layer — continuously monitoring
                    the companies that matter across financial health,
                    cybersecurity, sanctions, litigation, regulatory developments,
                    corporate actions, adverse media, geographic risk and other
                    emerging threats.
                  </span>

                  <span className="flex-shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5">
                    <PdfIcon />
                  </span>
                </a>
              </div>

              {/* Block 3: "Together..." line + actions (left column, bottom) */}
              <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
                {/* 2026-11-13 (Frank): the two product names in this line
                    are the two-tone wordmark, "RISQ" and "IQ" in brand blue.
                    Wording unchanged.
                    2026-12-05 (Frank): both names plain, same white and
                    weight as the rest of the line. */}
                <p className="text-lg lg:text-xl text-foreground font-semibold mb-6 leading-relaxed">
                  Together, HatfieldRISQ and HatfieldIQ give organizations a connected view
                  of third-party risk — assess what you know, monitor what
                  changes, and act on what matters.
                </p>

                {/* Primary Actions + SIGNAL Introduction */}
                {/* 2026-09-19 (rev 2, Frank): order is Explore Capabilities,
                    Introducing SIGNAL, Hatfield.ai Introduction, Hatfield.ai
                    Commercial (renamed from Nexus Commercial, rev 3).
                    2026-10-28 (Frank): the Commercial button is now
                    "Hatfield.ai NEXUS Commercial" and a fifth button,
                    "Hatfield.ai SIGNAL Commercial", follows it. The row
                    already wraps, so the extra button simply flows onto the
                    next line; nothing else in the row changed.
                    2026-10-01 (option B): the row now lives in the left half
                    of the hero, which is too narrow for four in a line, so
                    the old xl:flex-nowrap is removed and the row wraps: on
                    desktop Explore Capabilities + Introducing SIGNAL sit on
                    the first line and the two video buttons on the second.
                    Order, labels, sizes and behaviour are unchanged. On a
                    phone the four still stack one per line. */}
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4">
                  {/* 2026-11-13 (Frank): "can we remove these 2 links". The
                      "Explore Capabilities" button and the framed
                      "INTRODUCING HatfieldIQ" link that opened this row are
                      removed. The row now holds the three video buttons
                      only. */}
                  {/* 2026-09-19: label renamed from "Watch Introduction" to
                      "Hatfield.ai Introduction" (Frank). Video unchanged.
                      2026-09-22 (Frank): the video now starts playing by itself
                      as soon as the button is clicked, always from 0:00. The
                      embed URL carries autoplay=1 (play on load) and start=0
                      (begin at the start). The iframe's allow list already
                      includes "autoplay", which the browser requires before an
                      embedded player may start on its own. The dialog removes
                      the iframe when it closes, so every click loads a fresh
                      player from the beginning; closing the dialog stops the
                      video.
                      2026-10-06 (Frank): the pop-up now carries a title and
                      a one-line description for screen readers. Both use
                      the sr-only class, so they are invisible on screen and
                      the pop-up looks exactly as before. They clear the
                      browser warnings "DialogContent requires a DialogTitle"
                      and "Missing Description".
                      2026-11-13 (Frank): ".ai" on this button is brand blue,
                      as in the header logo. Name and "Introduction" share
                      one <span> so the space between them is kept.
                      2026-12-05 (Frank): ".ai" plain, same colour and weight
                      as the rest of the label. */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="secondary"
                        size="lg"
                        className="text-base px-6 whitespace-nowrap"
                      >
                        <Play className="mr-2" size={18} />
                        <span>
                          Hatfield.ai Introduction
                        </span>
                      </Button>
                    </DialogTrigger>

                    <DialogContent className="max-w-4xl w-full p-0 bg-card">
                      <DialogTitle className="sr-only">
                        Hatfield.ai Introduction
                      </DialogTitle>
                      <DialogDescription className="sr-only">
                        Video introduction to the Hatfield.ai platform.
                      </DialogDescription>
                      <div className="aspect-video w-full">
                        <iframe
                          width="100%"
                          height="100%"
                          src="https://www.youtube.com/embed/l_w4UKB8KWQ?autoplay=1&start=0"
                          title="Hatfield.ai Platform Demo"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          className="w-full h-full rounded-lg"
                        />
                      </div>
                    </DialogContent>
                  </Dialog>

                  {/* 2026-09-19: Commercial button (Frank), after
                      Hatfield.ai Introduction. Same secondary style and
                      modal pattern as the introduction button. The <video>
                      only mounts while the dialog is open, so closing the
                      dialog stops playback and the page does not download the
                      video until someone clicks.
                      2026-09-19 (rev 3, Frank): label renamed from "Nexus
                      Commercial" to "Hatfield.ai Commercial", matching the
                      "Hatfield.ai Introduction" button beside it.
                      2026-10-06 (Frank): hidden title and description for
                      screen readers, same as the Introduction pop-up above.
                      2026-10-28 (Frank): label is now "Hatfield.ai NEXUS
                      Commercial" so it reads as the NEXUS product's video
                      next to the new SIGNAL one below. The title attribute,
                      hidden dialog title/description and the no-video
                      fallback link text are renamed with it. Video file
                      unchanged.
                      2026-11-13 (Frank): the product name on this button and
                      on the HatfieldIQ Commercial button below is the
                      two-tone wordmark, "RISQ" / "IQ" in brand blue. The
                      name and the word "Commercial" share one <span> so the
                      space between them is kept (a button lays its contents
                      out in a row and would otherwise drop it).
                      2026-12-05 (Frank): product names on both commercial
                      buttons are plain, same colour and weight as the label. */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="secondary"
                        size="lg"
                        className="text-base px-6 whitespace-nowrap"
                      >
                        <Play className="mr-2" size={18} />
                        <span>
                          HatfieldRISQ Commercial
                        </span>
                      </Button>
                    </DialogTrigger>

                    <DialogContent className="max-w-4xl w-full p-0 bg-card">
                      <DialogTitle className="sr-only">
                        HatfieldRISQ Commercial
                      </DialogTitle>
                      <DialogDescription className="sr-only">
                        The HatfieldRISQ commercial video.
                      </DialogDescription>
                      <div className="aspect-video w-full">
                        <video
                          src={NEXUS_COMMERCIAL_SRC}
                          title="HatfieldRISQ Commercial"
                          controls
                          autoPlay
                          playsInline
                          preload="metadata"
                          className="w-full h-full rounded-lg bg-black"
                        >
                          Your browser can't play this video.{" "}
                          <a href={NEXUS_COMMERCIAL_SRC}>Download the HatfieldRISQ Commercial</a>.
                        </video>
                      </div>
                    </DialogContent>
                  </Dialog>

                  {/* 2026-10-28 (Frank): "add an additional box called
                      Hatfield.ai SIGNAL commercial". Identical to the NEXUS
                      Commercial button above — same secondary style, same
                      modal, same mount-only-while-open <video> — pointing at
                      SIGNAL_COMMERCIAL_SRC (public/videos/signal-commercial.mp4).
                      Last in the row. */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="secondary"
                        size="lg"
                        className="text-base px-6 whitespace-nowrap"
                      >
                        <Play className="mr-2" size={18} />
                        <span>
                          HatfieldIQ Commercial
                        </span>
                      </Button>
                    </DialogTrigger>

                    <DialogContent className="max-w-4xl w-full p-0 bg-card">
                      <DialogTitle className="sr-only">
                        HatfieldIQ Commercial
                      </DialogTitle>
                      <DialogDescription className="sr-only">
                        The HatfieldIQ commercial video.
                      </DialogDescription>
                      <div className="aspect-video w-full">
                        <video
                          src={SIGNAL_COMMERCIAL_SRC}
                          title="HatfieldIQ Commercial"
                          controls
                          autoPlay
                          playsInline
                          preload="metadata"
                          className="w-full h-full rounded-lg bg-black"
                        >
                          Your browser can't play this video.{" "}
                          <a href={SIGNAL_COMMERCIAL_SRC}>Download the HatfieldIQ Commercial</a>.
                        </video>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Homepage Ticker (was "Key Stats Section") */}
        {/* 2026-10-01 (Frank, option B): a slim band directly under the hero
            so both are visible on one screen, the full width of the page.
            2026-10-02 (rev 20, Frank): frames. Each frame is the deep blue
            NEXUS or SIGNAL heading box with three equal content boxes,
            filling the width. A change of product slides; more of the same
            product morphs. The component, its wording (TICKER_VISITS) and
            its rules are defined above Index. The band is 16px taller than
            before (112px tiles) so a line can wrap inside an equal-width
            box; on a phone the heading box sits above one content box. */}
        <HomepageTicker />
      </div>

      {/* Features Section */}
      <section
        id="capabilities"
        className="py-20 relative"
        style={{ background: "var(--gradient-capabilities)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-5xl font-bold text-foreground mb-4">
                Platform Capabilities
              </h2>

              <p className="text-xl text-muted-foreground">
                Comprehensive tools to manage, monitor, and mitigate third-party
                risks at scale
              </p>

              {/* 2026-10-19 (Frank): "use attached description ... left side
                  of page 1/3 way down under platform capabilities". How
                  SIGNAL and NEXUS work together, under the section intro in
                  the left column. mt-16 / lg:mt-28 sets it about a third of
                  the way down the section beside the capabilities list on
                  desktop; on phone and tablet the column stacks and the
                  smaller gap keeps it close to the intro. Same colours and
                  sizes as the intro above it (text-foreground for the
                  lead-in, text-muted-foreground for the body).
                  2026-10-19 (Frank, rev 2): "frame the text in a shaded box
                  similar to what we have for nexus and signal ... and
                  include the pdf link with pdf image". The two paragraphs
                  now sit inside the same panel as the hero NEXUS and SIGNAL
                  boxes (same border, background, padding, hover brightening
                  and focus outline), with the PdfIcon on the right. The
                  whole panel is a link that opens the SIGNAL vs NEXUS
                  comparison PDF in a new tab (COMPARISON_PDF_SRC, top of
                  this file). Wording and position unchanged.
                  2026-11-13 (Frank): the four product names in this panel
                  are the two-tone wordmark, "IQ" / "RISQ" in brand blue.
                  Wording unchanged.
                  2026-12-05 (Frank): the four names are plain text in the
                  colour of the text around them; no blue. */}
              <a
                href={COMPARISON_PDF_SRC}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="How HatfieldIQ and HatfieldRISQ work together, PDF, opens in a new tab"
                className="group mt-16 lg:mt-28 max-w-xl flex items-start gap-4 rounded-lg border border-white/20 bg-white/5 p-5 transition-colors duration-300 hover:bg-white/10 hover:border-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span className="flex-1 space-y-5">
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    <strong className="font-semibold text-foreground">
                      Discover how HatfieldIQ and HatfieldRISQ work together.
                    </strong>{" "}
                    HatfieldIQ delivers continuous company intelligence: it
                    identifies emerging risks and explains what matters across
                    financial, regulatory, cybersecurity and other developments.{" "}
                    HatfieldRISQ connects that intelligence to your third-party
                    relationships, so risk assessment, governance and action rest
                    on it.
                  </p>

                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Explore how each platform works on its own, and how together
                    they turn intelligence into better-informed decisions.
                  </p>
                </span>

                <span className="flex-shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5">
                  <PdfIcon />
                </span>
              </a>
            </div>

            <div className="flex flex-col gap-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold mb-2 text-foreground">
                      {feature.title}
                    </h3>

                    <p className="text-lg text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Processing Intelligence Section */}
      <section
        data-light-section
        className="pt-20 pb-12 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, hsl(215 20% 90%) 0%, hsl(215 25% 92%) 35%, hsl(215 28% 88%) 70%, hsl(215 30% 85%) 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-6xl font-bold text-[hsl(215,45%,15%)] mb-6">
              Processing Intelligence
            </h2>

            {/* 2026-10-06 (Frank, "fix"): "agenticAI" corrected to
                "agentic AI" (missing space). No other wording changed. */}
            <p className="text-xl text-[hsl(215,45%,25%)] max-w-5xl mx-auto leading-relaxed">
              Harnessing AI-driven automation and adaptive agentic AI frameworks
              to orchestrate intelligent workflows, enabling continuous risk
              sensing, dynamic assessment, and autonomous decision-making
              across the TPRM lifecycle
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {/* Real-Time Risk Sensing */}
            <div className="bg-white backdrop-blur-sm p-8 rounded-lg border border-gray-200 shadow-sm">
              <h3 className="text-2xl font-bold text-[hsl(215,45%,15%)] mb-6">
                Real-Time Risk Sensing
              </h3>

              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-[hsl(215,45%,25%)] text-lg">
                  <span className="text-[hsl(215,65%,48%)] mt-1">▸</span>
                  <span>Cybersecurity threat intelligence</span>
                </li>

                <li className="flex items-start gap-3 text-[hsl(215,45%,25%)] text-lg">
                  <span className="text-[hsl(215,65%,48%)] mt-1">▸</span>
                  <span>Social media sentiment analysis</span>
                </li>

                <li className="flex items-start gap-3 text-[hsl(215,45%,25%)] text-lg">
                  <span className="text-[hsl(215,65%,48%)] mt-1">▸</span>
                  <span>Negative news and reputational alerts</span>
                </li>

                <li className="flex items-start gap-3 text-[hsl(215,45%,25%)] text-lg">
                  <span className="text-[hsl(215,65%,48%)] mt-1">▸</span>
                  <span>Litigation tracking</span>
                </li>

                <li className="flex items-start gap-3 text-[hsl(215,45%,25%)] text-lg">
                  <span className="text-[hsl(215,65%,48%)] mt-1">▸</span>
                  <span>Corporate action and M&A alerts</span>
                </li>
              </ul>
            </div>

            {/* Advanced Analytics */}
            <div className="bg-white backdrop-blur-sm p-8 rounded-lg border border-gray-200 shadow-sm">
              <h3 className="text-2xl font-bold text-[hsl(215,45%,15%)] mb-6">
                Advanced Analytics
              </h3>

              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-[hsl(215,45%,25%)] text-lg">
                  <span className="text-[hsl(215,65%,48%)] mt-1">▸</span>
                  <span>AI-powered risk analytics</span>
                </li>

                <li className="flex items-start gap-3 text-[hsl(215,45%,25%)] text-lg">
                  <span className="text-[hsl(215,65%,48%)] mt-1">▸</span>
                  <span>Next-generation reporting</span>
                </li>

                <li className="flex items-start gap-3 text-[hsl(215,45%,25%)] text-lg">
                  <span className="text-[hsl(215,65%,48%)] mt-1">▸</span>
                  <span>SLA tracking and governance</span>
                </li>

                <li className="flex items-start gap-3 text-[hsl(215,45%,25%)] text-lg">
                  <span className="text-[hsl(215,65%,48%)] mt-1">▸</span>
                  <span>ESG risk integration</span>
                </li>

                <li className="flex items-start gap-3 text-[hsl(215,45%,25%)] text-lg">
                  <span className="text-[hsl(215,65%,48%)] mt-1">▸</span>
                  <span>Automated incident management</span>
                </li>
              </ul>
            </div>

            {/* Platform Evolution */}
            <div className="bg-white backdrop-blur-sm p-8 rounded-lg border border-gray-200 shadow-sm">
              <h3 className="text-2xl font-bold text-[hsl(215,45%,15%)] mb-6">
                Platform Evolution
              </h3>

              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-[hsl(215,45%,25%)] text-lg">
                  <span className="text-[hsl(215,65%,48%)] mt-1">▸</span>
                  <span>Smart contract lifecycle management</span>
                </li>

                <li className="flex items-start gap-3 text-[hsl(215,45%,25%)] text-lg">
                  <span className="text-[hsl(215,65%,48%)] mt-1">▸</span>
                  <span>Third-party collaboration portal</span>
                </li>

                <li className="flex items-start gap-3 text-[hsl(215,45%,25%)] text-lg">
                  <span className="text-[hsl(215,65%,48%)] mt-1">▸</span>
                  <span>Risk event detection</span>
                </li>

                <li className="flex items-start gap-3 text-[hsl(215,45%,25%)] text-lg">
                  <span className="text-[hsl(215,65%,48%)] mt-1">▸</span>
                  <span>Continuous monitoring</span>
                </li>

                <li className="flex items-start gap-3 text-[hsl(215,45%,25%)] text-lg">
                  <span className="text-[hsl(215,65%,48%)] mt-1">▸</span>
                  <span>Predictive risk modeling</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy (2026-12-05, Frank's "Our Philosophy" directive).
          Placed here, after the visitor has seen what the platform is
          (hero, ticker) and what it does (Platform Capabilities, Processing
          Intelligence), as the reason to trust how it is built, directly
          before the one call to action. Its bottom edge fades into the
          colour at the top of the Schedule a Demo band, so the brand
          signature leads into the button. The section is dark and has no
          data-light-section attribute, so the header colour rule in
          src/components/Navigation.tsx is unaffected. Nothing else on the
          page changed. */}
      <PhilosophySection />

      {/* CTA Section */}
      {/* 2026-10-13 (Frank, "restore"): "relative z-10" put back on the
          inner container below. It had dropped out of the saved copy during
          the AI governance tranche; restored so golden matches the original
          layering (content above the section background). */}
      <section
        className="pt-12 pb-4 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, hsl(220 45% 25%) 0%, hsl(220 48% 18%) 50%, hsl(220 50% 8%) 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Button asChild size="lg" variant="default" className="text-lg">
            <Link to="/contact">Schedule a Demo</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Index;