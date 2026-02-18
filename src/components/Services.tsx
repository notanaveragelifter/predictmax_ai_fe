"use client";

import FadeInSection from "./FadeInSection";

const steps = [
  {
    label: "Connect",
    text: "Plug in via REST API or open a WebSocket chat session \u2014 start asking questions in plain English",
  },
  {
    label: "Aggregate",
    text: "Market data is fetched from Kalshi and Polymarket APIs in parallel and normalized into a unified format",
  },
  {
    label: "Analyze",
    text: "The intelligence layer calculates fair value, detects edges, assesses risk, and scores every opportunity",
  },
  {
    label: "Recommend",
    text: "Claude Sonnet processes raw data through domain-specific prompts and returns structured trade analysis",
  },
  {
    label: "Execute",
    text: "Get actionable recommendations with Kelly criterion position sizing, arbitrage alerts, and risk metrics",
  },
];

export default function Services() {
  return (
    <section
      id="platform"
      className="relative py-24 md:py-32"
    >
      <div className="max-w-[1000px] mx-auto px-6">
        <FadeInSection>
          <h2 className="text-white text-[28px] sm:text-[33px] font-light tracking-[0.07em] mb-6">
            HOW IT WORKS
          </h2>
        </FadeInSection>

        <FadeInSection>
          <p className="text-white/70 text-[17px] font-light leading-[1.4em] max-w-[700px] mb-10">
            predictmax.ai aggregates data from Kalshi and Polymarket, runs it
            through a multi-layer intelligence engine, and delivers
            institutional-grade analysis &mdash; all accessible through a simple
            API or conversational chat.
          </p>
        </FadeInSection>

        <FadeInSection>
          <h3 className="text-white text-[22px] sm:text-[26px] font-semibold mb-12">
            From raw market data to actionable insight in seconds
          </h3>
        </FadeInSection>

        {/* Process steps */}
        <div className="space-y-0 mb-14">
          {steps.map((step, i) => (
            <FadeInSection key={i} delay={i + 1}>
              <div className="flex items-start gap-5 py-5 border-b border-white/10 group hover:bg-white/[0.02] transition-colors duration-300 px-2 -mx-2 rounded">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[rgba(232,115,42,0.1)] border border-[rgba(232,115,42,0.25)] flex items-center justify-center text-[#E8732A] text-[15px] font-semibold group-hover:bg-[rgba(232,115,42,0.2)] transition-colors duration-300">
                  {i + 1}
                </div>
                <div className="pt-1">
                  <span className="text-[#E8732A] text-[14px] font-semibold tracking-wider uppercase">
                    {step.label}
                  </span>
                  <p className="text-white/90 text-[17px] font-light leading-[1.5] mt-1">
                    {step.text}
                  </p>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>

        <FadeInSection>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#"
              className="inline-block bg-[#E8732A] hover:bg-[#F08A3A] text-white text-[17px] font-light px-10 py-3.5 rounded transition-all duration-400 shadow-[0_1px_4px_rgba(0,0,0,0.6)] hover:shadow-[0_4px_16px_rgba(232,115,42,0.4)] hover:-translate-y-0.5"
            >
              View API Docs
            </a>
            <a
              href="#"
              className="inline-block border border-white/20 hover:border-white/40 text-white/80 hover:text-white text-[17px] font-light px-10 py-3.5 rounded transition-all duration-300 hover:-translate-y-0.5"
            >
              Try the Chat
            </a>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
