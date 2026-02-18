"use client";

import FadeInSection from "./FadeInSection";

const features = [
  {
    title: "Real-Time Data",
    description:
      "Live pricing and order book analysis across Kalshi and Polymarket in one unified dashboard",
  },
  {
    title: "AI Analysis",
    description:
      "Claude Sonnet\u2011powered trade recommendations with confidence levels and risk assessment",
  },
  {
    title: "Cross-Platform",
    description:
      "Unified data normalization across Kalshi and Polymarket for seamless market comparison",
  },
  {
    title: "Arbitrage Detection",
    description:
      "Automatically identify cross-platform price discrepancies and profit opportunities net of fees",
  },
  {
    title: "Natural Language",
    description:
      "Just ask questions \u2014 no expertise needed. Let AI handle the complex analysis for you",
  },
];

export default function Hero() {
  return (
    <section
      id="features"
      className="relative min-h-screen flex flex-col items-center justify-center"
    >
      <div className="relative max-w-[1200px] mx-auto px-6 text-center pt-28 pb-16">
        {/* Tagline pill */}
        <FadeInSection>
          <div className="inline-flex items-center gap-2 bg-[rgba(232,115,42,0.12)] border border-[rgba(232,115,42,0.25)] rounded-lg px-5 py-2.5 mb-10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-white/80 text-[17px] font-light">
              Live on Kalshi &amp; Polymarket
            </span>
          </div>
        </FadeInSection>

        {/* Main heading */}
        <FadeInSection>
          <h1 className="text-white text-[42px] sm:text-[52px] md:text-[60px] font-bold leading-tight mb-4">
            The Intelligence Layer for Prediction Markets
          </h1>
        </FadeInSection>

        {/* Subheading */}
        <FadeInSection>
          <p className="text-[#F26522] text-[22px] sm:text-[28px] md:text-[33px] font-light leading-normal mb-10 max-w-[800px] mx-auto">
            Built to observe uncertainty, quantify belief, and move before consensus forms.
          </p>
        </FadeInSection>

        {/* CTA buttons */}
        <FadeInSection>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="inline-block bg-[#F26522] hover:bg-[#FF7B3D] text-white text-[17px] font-semibold px-10 py-3.5 rounded transition-all duration-400 shadow-[0_2px_8px_rgba(242,101,34,0.4)] hover:shadow-[0_4px_20px_rgba(242,101,34,0.6)] hover:-translate-y-0.5"
            >
              Get Started
            </a>
            <a
              href="#platform"
              className="inline-block border border-white/20 hover:border-white/40 text-white/80 hover:text-white text-[17px] font-light px-10 py-3.5 rounded transition-all duration-300 hover:-translate-y-0.5"
            >
              See How It Works
            </a>
          </div>
        </FadeInSection>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-16">
          {features.map((feature, i) => (
            <FadeInSection key={feature.title} delay={i + 1}>
              <div className="bg-[rgba(232,115,42,0.07)] border border-[rgba(232,115,42,0.15)] rounded-xl p-6 text-center hover:bg-[rgba(232,115,42,0.15)] hover:border-[rgba(232,115,42,0.3)] hover:-translate-y-1 transition-all duration-300 group h-full">
                <h2 className="text-white text-[20px] font-semibold mb-3">
                  {feature.title}
                </h2>
                <p className="text-white/70 text-[14px] font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
