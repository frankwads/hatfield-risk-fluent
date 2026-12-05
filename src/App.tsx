import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import Signal from "./pages/Signal";
// 2026-10-19 (Frank): NEXUS product page, the counterpart of the SIGNAL
// page, built from the NEXUS tear sheet. Lives in src/pages/Nexus.tsx.
import Nexus from "./pages/Nexus";
import Insights from "./pages/Insights";
import About from "./pages/About";
import Consulting from "./pages/Consulting";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import ManagingThirdPartyRisks from "./pages/insights/ManagingThirdPartyRisks";
import RealTimeRiskMonitoring from "./pages/insights/RealTimeRiskMonitoring";
// 2026-10-13 (Frank, AI governance tranche): the new Insights article and
// the new AI Governance & Assurance page. Both files live in src/pages/.
import AIGovernanceArticle from "./pages/AIGovernanceArticle";
import AIGovernance from "./pages/AIGovernance";
// 2026-11-17 (Frank): "In Just One Week, the World Changed" article,
// src/pages/insights/OneWeekExposure.tsx.
import OneWeekExposure from "./pages/insights/OneWeekExposure";
// 2026-11-18 (Frank): HatfieldIQ launch press release,
// src/pages/insights/HatfieldIQLaunch.tsx. Linked from the News & Insights
// card and the announcement strip on the homepage.
import HatfieldIQLaunch from "./pages/insights/HatfieldIQLaunch";
// 2026-11-20 (Frank): Privacy Notice, src/pages/Privacy.tsx, served at /privacy.
// The footer (src/components/Footer.tsx) links to it on every page.
import Privacy from "./pages/Privacy";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />

        <Routes>
          <Route path="/" element={<Index />} />

          {/* Products */}
          {/* 2026-10-19: /nexus added next to /signal; the header menu
              (src/components/Navigation.tsx) links to both. */}
          {/* 2026-11-12 (Frank): the HatfieldRISQ page (formerly NEXUS) is now
              at /risq. /nexus is kept and serves the same page. */}
          <Route path="/risq" element={<Nexus />} />
          <Route path="/nexus" element={<Nexus />} />
          {/* 2026-11-12 (Frank): the HatfieldIQ page (formerly SIGNAL) is now
              at /iq, the address printed on the tear sheet. /signal is kept
              and serves the same page, so tear sheets, email signatures and
              emails already sent still work. */}
          <Route path="/iq" element={<Signal />} />
          <Route path="/signal" element={<Signal />} />

          {/* Insights */}
          <Route path="/insights" element={<Insights />} />
          <Route
            path="/insights/managing-third-party-risks"
            element={<ManagingThirdPartyRisks />}
          />
          <Route
            path="/insights/real-time-risk-monitoring"
            element={<RealTimeRiskMonitoring />}
          />
          {/* 2026-10-13: "AI at the Crossroads" article. The address
              matches the card in src/pages/Insights.tsx and the links on
              the AI Governance page. */}
          <Route
            path="/insights/ai-intelligence-without-surrendering-control"
            element={<AIGovernanceArticle />}
          />
          {/* 2026-11-17: "In Just One Week" article. The address matches
              the card in src/pages/Insights.tsx. */}
          <Route
            path="/insights/one-week-the-world-changed"
            element={<OneWeekExposure />}
          />
          {/* 2026-11-18: HatfieldIQ launch press release. The address
              matches the card in src/pages/Insights.tsx and the homepage
              announcement strip (src/pages/Index.tsx). */}
          <Route
            path="/insights/hatfieldiq-launch"
            element={<HatfieldIQLaunch />}
          />

          {/* Corporate */}
          <Route path="/about" element={<About />} />
          {/* 2026-10-13: AI Governance & Assurance page, opened from the
              About page's third "What We Offer" card, the AI GOVERNANCE
              heading box in the homepage ticker and the article. */}
          <Route path="/about/ai-governance" element={<AIGovernance />} />
          <Route path="/consulting" element={<Consulting />} />
          <Route path="/contact" element={<Contact />} />
          {/* 2026-11-20 (Frank): Privacy Notice. Also entered in Stripe as the
              privacy policy URL and linked from the footer. */}
          <Route path="/privacy" element={<Privacy />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Analytics />
      </BrowserRouter>
      <Analytics />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;