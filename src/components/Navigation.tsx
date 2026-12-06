// 2026-11-12 (Frank): PRODUCT RENAME. SIGNAL is now HatfieldIQ and NEXUS is now
// HatfieldRISQ. Constant names and the dated comments below are unchanged.
// 2026-11-12, later (Frank): the product pages are now served at /iq and /risq
// (the old /signal and /nexus still open the same pages), and the three PDFs
// are renamed HatfieldIQ.pdf, HatfieldRISQ.pdf and
// HatfieldIQ_vs_HatfieldRISQ_Comparison.pdf (the old file names redirect to
// the new ones, see vercel.json). This overrides any line in this file that
// says the addresses or PDF file names are unchanged.
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import logoWhite from "@/assets/h-logo-white.png";
import logoBlack from "@/assets/h-logo-black.png";

// 2026-10-05 (Frank): "when i click on capabilities top header and then
// arrow back in browser, instead of taking back to homepage, i go back to
// search engine".
// Cause: on the homepage, handleNavClick cancelled the Capabilities link
// and scrolled with scrollIntoView, so no history entry was recorded and
// the address never became /#capabilities. Browser Back therefore left the
// site. Off the homepage it forced a full page reload instead.
// Fix (rev 2): the scrolling for /#capabilities lives in THIS file, in one
// place, for every link that goes there.
//   - The Capabilities link is a plain router Link to /#capabilities, like
//     every other item, so it records a history entry and needs no reload.
//   - The hash rule below (useEffect on location) does the scrolling:
//       on "/" with #capabilities -> scroll smoothly to Capabilities
//         (header click, the homepage "Explore Capabilities" button,
//         Forward button, a shared link, or arriving from another page
//         that shows this menu);
//       on "/" with no hash after a navigation -> jump to the top
//         (browser Back from Capabilities, or clicking Home).
//     The first render with no hash is left alone, so a normal page load
//     or refresh keeps the browser's own scroll position. The scroll waits
//     one animation frame so the page has laid out first.
//   Example: Google -> hatfield.ai -> click Capabilities (address becomes
//   /#capabilities, page scrolls) -> Back (address "/", page at top) ->
//   Back (Google).
// 2026-10-06 (Frank): the homepage "Explore Capabilities" button
// (src/pages/Index.tsx) is now also a link to /#capabilities and relies on
// this same rule, so Back behaves the same from both (confirmed by Frank
// 2026-10-06). The earlier "Known limit" note about that button is
// resolved and removed. The SIGNAL page (/signal) has its own header and
// does not show this menu (seen 2026-10-06), so this rule only runs on
// pages that render <Navigation />.
// Also: Home and Capabilities are no longer highlighted together. Home is
// active on "/" only when the address is not /#capabilities (see isActive).
// The mobile menu now closes on any item tap; before, only Capabilities
// closed it, which mattered because it is the one item that stays on the
// same page.

// 2026-11-12 (Frank): "can we make iq and risq blue". A menu item whose name
// is a product wordmark (HatfieldIQ, HatfieldRISQ) shows "Hatfield" in the
// item's own colour and the ending in Hatfield blue, matching the wordmark
// on the product pages and tear sheets: the lighter blue over the dark
// header, the deeper blue once the header turns light. Other items are
// returned unchanged.
// 2026-11-13 (Frank): ONE BRAND BLUE ("let's go option B"). Every blue in
// this header is now the brand blue, #2979FF, defined once as --brand-blue
// in src/index.css:
//   - ".ai" in the logo;
//   - the "IQ" / "RISQ" endings in the menu;
//   - the menu item for the page you are on;
//   - the colour a menu item takes when the pointer is over it.
// Before today ".ai", the current page and hover used the site accent,
// hsl(215,65%,48%), and the endings used two blues written into this file
// (#5A8CFF over the dark header, #2F6BFF over the light one). The brand blue
// reads on both, so the dark-header / light-header split is gone for blue;
// it is kept for the dark and white text.
// Also 2026-11-13 (Frank, "1. yes"): blue menu text is one weight bolder
// (semibold instead of medium) so that it is easier to read over the grey
// header bar: the current-page item and the "IQ" / "RISQ" endings, on
// desktop and in the phone menu. The current-page item is therefore a
// pixel or two wider than it was.
// 2026-11-14 (Frank): "yes let's make one step bolder". The blue endings
// and ".ai" go one weight step heavier than they were: the "IQ" / "RISQ"
// endings in the menu from semibold (600) to bold (700), and ".ai" in the
// logo from bold (700) to extrabold (800). They had looked thinner than the
// white text beside them. The current-page item keeps its semibold weight.
// The two constants below are written out in full, not built from pieces,
// because Tailwind only generates a class it can find as a whole word in
// the source.
const BRAND_TEXT = "text-[color:hsl(var(--brand-blue))]";
const BRAND_HOVER = "hover:text-[color:hsl(var(--brand-blue))]";

// 2026-12-05 (Frank): "change risq and iq back" / "Back to white". The menu
// items HatfieldRISQ and HatfieldIQ are plain text again, in the same colour
// and weight as every other menu item; the blue, bold "RISQ" / "IQ" endings
// are gone. navLabel(), which drew the two-tone ending, is deleted and the
// menu prints item.name directly. This overrides the 2026-11-12, 2026-11-13
// and 2026-11-14 notes above for the menu endings only. Still brand blue:
// ".ai" in the logo, the current-page item and the hover colour.

// 2026-12-06 (Frank, "let's go with your recommendations"): OUR PHILOSOPHY
// IN THE MENU, AND THE FULL MENU ONLY FROM 1280px.
//   - New item "Our Philosophy" after "Capabilities", going to /#philosophy,
//     the homepage section in src/components/PhilosophySection.tsx. Both
//     items are sections of the homepage, so they sit together.
//   - The 2026-10-05 Capabilities hash rule below now serves every homepage
//     section listed in HOMEPAGE_SECTIONS (#capabilities, #philosophy) the
//     same way: a router Link records a history entry, the page scrolls
//     smoothly to the section, browser Back returns to the top of the page.
//     Example: Home -> Our Philosophy (address /#philosophy, page scrolls)
//     -> Back (address "/", page at top). Capabilities behaves exactly as
//     before.
//   - Highlighting: a section item is blue only while the address carries
//     its hash; Home is blue on "/" only when the address carries no section
//     hash (see isActive).
//   - Breakpoint: the row of menu items now shows from 1280px wide (xl)
//     instead of 768px (md); below 1280px the menu button opens the same
//     drop-down list phones already use. Measured on 2026-12-06 before this
//     change: from 768px to about 1150px the existing seven items already
//     did not fit ("News & Insights" broke over two lines; at 820px Contact
//     Us and the logo mark were pushed past the edge), and a ninth item made
//     it worse. At 1280px and wider the row is unchanged apart from the new
//     item. Only the three md: classes on the row, the menu button and the
//     drop-down changed to xl:.
// Homepage sections the menu links to with /#id. To add one, give the
// section that id on the homepage and add it here and to navItems.
const HOMEPAGE_SECTIONS = ["#capabilities", "#philosophy"];

// 2026-12-06: true only until the first time any page of the site has
// rendered this menu. Every page draws its own <Navigation />, so the
// component's own first-run flag cannot tell "opened from outside" from
// "arrived from another page of the site"; this module-level flag can,
// because it lives as long as the site is open in the tab.
let isFirstPageOfVisit = true;

const Navigation = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkText, setIsDarkText] = useState(false);
  const firstRunRef = useRef(true);

  // 2026-10-05: the Capabilities hash rule (see the header comment).
  // 2026-12-06: the same rule for every hash in HOMEPAGE_SECTIONS.
  useEffect(() => {
    const isFirstRun = firstRunRef.current;
    firstRunRef.current = false;
    const openedFromOutside = isFirstRun && isFirstPageOfVisit;
    isFirstPageOfVisit = false;
    if (location.pathname !== "/") return;

    let frame = 0;
    let cancelled = false;
    const cleanups: Array<() => void> = [];
    if (HOMEPAGE_SECTIONS.includes(location.hash)) {
      const sectionId = location.hash.slice(1);
      const section = () => document.getElementById(sectionId);

      if (openedFromOutside) {
        // 2026-12-06, later (Frank: "https://www.hatfield.ai/#philosophy
        // ... works but iphone still goes to hatfield.ai home page"). A link
        // opened straight from outside (email, Messages, a bookmark, typed
        // in) now JUMPS to the section instead of gliding. On a phone the
        // page is still settling at that moment (the font arriving, the
        // address bar resizing the screen), and a gliding scroll can be
        // cancelled part-way - the iPhone stayed at the top. A jump cannot
        // be cancelled. Because the section can still move while the page
        // finishes loading, the position is checked again when the font is
        // ready, when the page has fully loaded, and at 0.5s, 1.5s and 3s,
        // and corrected if it is more than 2px out. The checks stop the
        // moment the visitor touches, scrolls or presses a key, so the page
        // never fights the visitor. Not tested on a real iPhone by Claude
        // (no Safari available in its test environment); tested in Chrome
        // with the font held back up to 2.5 seconds.
        let userMoved = false;
        const jump = () => {
          if (cancelled || userMoved) return;
          const el = section();
          if (!el) return;
          if (Math.abs(el.getBoundingClientRect().top) > 2) {
            el.scrollIntoView({ behavior: "auto", block: "start" });
          }
        };
        const stop = () => {
          userMoved = true;
        };
        const userEvents = ["touchstart", "wheel", "keydown", "pointerdown"];
        userEvents.forEach((ev) =>
          window.addEventListener(ev, stop, { passive: true, once: true }),
        );
        cleanups.push(() =>
          userEvents.forEach((ev) => window.removeEventListener(ev, stop)),
        );
        frame = window.requestAnimationFrame(jump);
        document.fonts?.ready.then(jump);
        if (document.readyState !== "complete") {
          window.addEventListener("load", jump, { once: true });
          cleanups.push(() => window.removeEventListener("load", jump));
        }
        [500, 1500, 3000].forEach((ms) => {
          const t = window.setTimeout(jump, ms);
          cleanups.push(() => window.clearTimeout(t));
        });
      } else {
        // A click inside the site (menu, Back / Forward, or arriving from
        // another page of the site): the page is already settled, so glide
        // smoothly as before. The font wait below
        // (2026-12-06, "fix it") only matters if the font is somehow still
        // loading; it is capped at 1.2 seconds.
        const scroll = () => {
          if (cancelled) return;
          section()?.scrollIntoView({ behavior: "smooth" });
        };
        frame = window.requestAnimationFrame(() => {
          const fonts = document.fonts;
          if (!fonts || fonts.status === "loaded") {
            scroll();
            return;
          }
          Promise.race([
            fonts.ready,
            new Promise((resolve) => window.setTimeout(resolve, 1200)),
          ]).then(scroll);
        });
      }
    } else if (location.hash === "" && !isFirstRun) {
      frame = window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      });
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      cleanups.forEach((fn) => fn());
    };
  }, [location]);

  useEffect(() => {
    // Check if we're on an article page
    const isArticlePage = location.pathname.startsWith("/insights/");

    if (isArticlePage) {
      setIsDarkText(true);
      return;
    }

    const handleScroll = () => {
      const statSection = document.querySelector("[data-stat-section]");
      const lightSection = document.querySelector("[data-light-section]");

      const navHeight = 80;

      // Check stat section overlap
      if (statSection) {
        const rect = statSection.getBoundingClientRect();
        const isOverlappingStatSection =
          rect.top < navHeight && rect.bottom > 0;

        if (isOverlappingStatSection) {
          setIsDarkText(true);
          return;
        }
      }

      // Check light section overlap
      if (lightSection) {
        const rect = lightSection.getBoundingClientRect();
        const isOverlappingLightSection =
          rect.top < navHeight && rect.bottom > 0;

        if (isOverlappingLightSection) {
          setIsDarkText(true);
          return;
        }
      }

      setIsDarkText(false);
    };

    if (location.pathname === "/") {
      window.addEventListener("scroll", handleScroll);
      handleScroll();

      return () => window.removeEventListener("scroll", handleScroll);
    } else {
      setIsDarkText(false);
    }
  }, [location.pathname]);

  // 2026-10-19 (Frank): menu label "Insights" renamed "News & Insights".
  // The /insights path is unchanged, so the active-state rule below and the
  // /insights/ article check above are unaffected, and existing links keep
  // working. The page heading was renamed to match in src/pages/Insights.tsx.
  // 2026-10-19 (Frank, later): "add NEXUS to navigation as we have with
  // signal". NEXUS sits directly before SIGNAL and goes to /nexus, the new
  // product page (src/pages/Nexus.tsx). Like /signal, that page carries its
  // own header rather than this menu.
  const navItems = [
    { name: "Home", path: "/" },
    { name: "Capabilities", path: "/#capabilities" },
    { name: "Our Philosophy", path: "/#philosophy" }, // 2026-12-06
    { name: "HatfieldRISQ", path: "/risq" }, // 2026-11-12: was /nexus, which still works
    { name: "HatfieldIQ", path: "/iq" }, // 2026-11-12: was /signal, which still works
    { name: "News & Insights", path: "/insights" },
    { name: "About", path: "/about" },
    { name: "Consulting", path: "/consulting" },
  ];

  // 2026-10-05: Capabilities is active only at /#capabilities; Home is
  // active on "/" only when the address is not /#capabilities.
  // 2026-12-06: the same for every homepage section (HOMEPAGE_SECTIONS):
  // a section item is active only at its own /#id, and Home only on "/"
  // with no section hash.
  const isActive = (path: string) => {
    const onHomeSection =
      location.pathname === "/" && HOMEPAGE_SECTIONS.includes(location.hash);
    if (path.startsWith("/#")) {
      return location.pathname === "/" && location.hash === path.slice(1);
    }
    if (path === "/") return location.pathname === "/" && !onHomeSection;
    return location.pathname === path;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/15 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Hatfield.ai Brand */}
          <Link to="/" className="flex flex-col">
            <div
              className={`text-2xl font-bold transition-colors duration-300 ${
                isDarkText
                  ? "text-[hsl(215,45%,15%)]"
                  : "text-foreground"
              }`}
            >
              Hatfield
              <span className={`font-extrabold ${BRAND_TEXT}`}>.ai</span>
            </div>

            {/* 2026-12-05 (Frank): "make it electric blue and remove the
                period". The tagline is brand blue (BRAND_TEXT, #2979FF), the
                same blue as ".ai" above it, over both the dark and the light
                header, so it no longer switches colour on scroll. Wording is
                now "The intelligent choice" with no full stop. Size, weight
                (extralight), spacing and position unchanged.
                2026-12-05, later (Frank): "the blue for intelligent choice
                and other heading names needs to be same electric blue". It
                already was the same colour value (BRAND_TEXT), but at text-xs
                the extralight strokes are so thin that the blue renders
                darker and duller than ".ai" and the "IQ" / "RISQ" endings.
                Weight raised from extralight (200) to medium (500) so the
                same blue reads the same. Size, spacing, wording unchanged.
                2026-12-05, later again (Frank): "Change the intelligent
                choice to white and capitalize as follows: The Intelligent
                Choice". No longer blue: white over the dark header, and the
                same dark navy as "Hatfield" once the header turns light over
                the ticker and light sections (white would vanish there), so
                the tagline always matches "Hatfield" above it. Wording is
                "The Intelligent Choice", still no full stop. Weight stays
                medium (500); size, spacing and position unchanged. */}
            <div
              className={`text-xs font-medium -mt-1 transition-colors duration-300 ${
                isDarkText
                  ? "text-[hsl(215,45%,15%)]"
                  : "text-foreground"
              }`}
            >
              The Intelligent Choice
            </div>
          </Link>

          {/* Desktop Navigation (from 1280px, xl: since 2026-12-06) */}
          <div className="hidden xl:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm transition-colors duration-300 ${
                  isActive(item.path)
                    ? `font-semibold ${BRAND_TEXT}`
                    : isDarkText
                      ? `font-medium text-[hsl(215,45%,15%)] ${BRAND_HOVER}`
                      : `font-medium text-foreground ${BRAND_HOVER}`
                }`}
              >
                {item.name}
              </Link>
            ))}

            {/* Contact */}
            <Button
              asChild
              variant="outline"
              size="sm"
              className={`bg-transparent border-2 border-gray-400 hover:bg-gray-400/10 transition-colors duration-300 ${
                isDarkText
                  ? "text-gray-900 border-gray-900"
                  : "text-foreground"
              }`}
            >
              <Link to="/contact">Contact Us</Link>
            </Button>

            {/* Hatfield Advisory Mark */}
            <img
              src={isDarkText ? logoBlack : logoWhite}
              alt="Hatfield Advisory Logo"
              className="h-10 w-auto transition-opacity duration-300"
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`xl:hidden transition-colors duration-300 ${
              isDarkText
                ? "text-[hsl(215,45%,15%)]"
                : "text-foreground"
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation (below 1280px since 2026-12-06) */}
        {mobileMenuOpen && (
          <div className="xl:hidden py-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 text-sm ${
                  isActive(item.path)
                    ? `font-semibold ${BRAND_TEXT}`
                    : "font-medium text-foreground"
                }`}
              >
                {item.name}
              </Link>
            ))}

            <Button
              asChild
              variant="outline"
              className="w-full mt-4 bg-transparent border-2 border-gray-400"
              size="sm"
            >
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact Us
              </Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;