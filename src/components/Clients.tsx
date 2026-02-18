"use client";

import FadeInSection from "./FadeInSection";

const useCases = [
  {
    title: "Traders",
    description:
      "AI-powered trade recommendations with confidence levels, Kelly criterion position sizing, and real-time edge detection across Kalshi and Polymarket",
  },
  {
    title: "Researchers",
    description:
      "Deep market analysis with fair value calculations, probability engines, and professional reporting in full, markdown, or quick formats",
  },
  {
    title: "Developers",
    description:
      "33 AI tools accessible via REST and WebSocket APIs. Integrate cross-platform prediction market intelligence directly into your applications",
  },
  {
    title: "Newcomers",
    description:
      "No expertise needed \u2014 just ask questions in natural language. predictmax.ai handles the complex analysis and explains results clearly",
  },
];

const capabilities = [
  { label: "Markets Tracked", value: "1,000+" },
  { label: "AI Tools Available", value: "33" },
  { label: "Platforms Integrated", value: "Kalshi & Polymarket" },
  { label: "Analysis Latency", value: "< 3s" },
];

export default function Clients() {
  return (
    <section
      id="use-cases"
      className="relative py-24 md:py-32"
    >
      <div className="max-w-[1000px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16">
          {/* Left column */}
          <div>
            <FadeInSection>
              <h2 className="text-white text-[28px] sm:text-[33px] font-light tracking-[0.2em] mb-6">
                WHO IT&apos;S FOR
              </h2>
            </FadeInSection>

            <FadeInSection>
              <p className="text-white/70 text-[17px] font-light leading-[1.4em] mb-8">
                Whether you&apos;re a seasoned trader, a market researcher, a
                developer building on prediction markets, or someone just
                getting started &mdash; predictmax.ai meets you where you are.
              </p>
            </FadeInSection>

            {/* Stats */}
            <FadeInSection>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {capabilities.map((cap) => (
                  <div
                    key={cap.label}
                    className="text-center py-5 px-3 rounded-lg bg-[rgba(232,115,42,0.08)] border border-[rgba(232,115,42,0.12)]"
                  >
                    <div className="text-[#E8732A] text-[22px] font-bold mb-1">
                      {cap.value}
                    </div>
                    <div className="text-white/50 text-[12px] font-light">
                      {cap.label}
                    </div>
                  </div>
                ))}
              </div>
            </FadeInSection>
          </div>

          {/* Right column: use-case cards + quote */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {useCases.map((uc, i) => (
                <FadeInSection key={uc.title} delay={i + 1}>
                  <div className="bg-[rgba(232,115,42,0.07)] border border-[rgba(232,115,42,0.12)] rounded-xl p-5 hover:bg-[rgba(232,115,42,0.15)] hover:border-[rgba(232,115,42,0.25)] hover:-translate-y-1 transition-all duration-300 h-full">
                    <h3 className="text-white text-[20px] font-semibold mb-3">
                      {uc.title}
                    </h3>
                    <p className="text-white/65 text-[14px] font-light leading-relaxed">
                      {uc.description}
                    </p>
                  </div>
                </FadeInSection>
              ))}
            </div>

            {/* Mission quote */}
            <FadeInSection>
              <div className="border-l-2 border-[#E8732A] pl-6 py-2">
                <p className="text-white/85 text-[18px] sm:text-[20px] font-light leading-[1.4em] text-justify mb-4">
                  &ldquo;Prediction markets are powerful tools for forecasting
                  real-world events, but they remain inaccessible to newcomers
                  due to complex data formats and the need for deep analysis
                  expertise. predictmax.ai changes that &mdash; just add the skill
                  and let Claude Sonnet handle the analysis.&rdquo;
                </p>
                <p className="text-white/60 text-[18px] sm:text-[20px] font-light italic text-right">
                  The predictmax.ai Team
                </p>
              </div>
            </FadeInSection>
          </div>
        </div>
      </div>
    </section>
  );
}
