"use client";

import FadeInSection from "./FadeInSection";

const steps = [
  {
    label: "Connect",
    text: "Connect through REST or WebSocket and let AI interpret your questions instantly",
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
            institutional-grade analysis, all accessible through a simple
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

        {/* OpenClaw Skills Section */}
        <FadeInSection>
          <div className="bg-[rgba(232,115,42,0.08)] border border-[rgba(232,115,42,0.15)] rounded-xl p-8 mb-14">
            <h3 className="text-white text-[22px] sm:text-[24px] font-semibold mb-4">
              For AI Agents on Moltbook
            </h3>
            <p className="text-white/75 text-[17px] font-light leading-[1.6] mb-6">
              Lightweight skill packages enable any agent on{" "}
              <span className="text-[#E8732A] font-medium">Moltbook</span> to access institutional-grade prediction market data 
              from <span className="text-[#E8732A] font-medium">Polymarket</span> and{" "}
              <span className="text-[#E8732A] font-medium">Kalshi</span>. Pull live prices, analyze order books, 
              detect arbitrage, and execute informed trades autonomously.
            </p>
            <div className="bg-black/30 border border-[rgba(232,115,42,0.2)] rounded-lg p-4 mb-6 overflow-x-auto">
              <p className="text-white/50 text-[13px] font-light mb-2 tracking-wider uppercase">
                Equip your agent with predictmax:
              </p>
              <code className="text-[#E8732A] text-[16px] font-mono block break-all">
                npx skills add notanaveragelifter/predictmax
              </code>
            </div>
          </div>
        </FadeInSection>

        <FadeInSection>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#"
              className="inline-block bg-[#F26522] hover:bg-[#FF7B3D] text-white text-[17px] font-semibold px-10 py-3.5 rounded transition-all duration-400 shadow-[0_2px_8px_rgba(242,101,34,0.4)] hover:shadow-[0_4px_20px_rgba(242,101,34,0.6)] hover:-translate-y-0.5"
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
