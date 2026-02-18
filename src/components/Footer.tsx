import FadeInSection from "./FadeInSection";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-white/10 py-8"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <FadeInSection>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/50 text-[14px] font-light">
              &copy; 2025 predictmax.ai &middot; All rights reserved.
            </p>

            <div className="flex items-center gap-5">
              <a
                href="mailto:singhajeet2312@gmail.com"
                className="text-white/50 hover:text-white text-[14px] font-light transition-colors duration-300"
              >
                singhajeet2312@gmail.com
              </a>

              {/* GitHub placeholder */}
              <a
                href="https://github.com/notanaveragelifter/predictmax"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub"
                className="w-7 h-7 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/60 hover:text-white text-xs font-bold transition-all duration-300"
              >
                GH
              </a>
            </div>
          </div>

          <p className="text-white/30 text-[12px] font-light text-center mt-5">
            Prediction markets involve substantial risk. predictmax.ai provides
            data-driven analysis for informational purposes only. This is not
            financial advice.
          </p>
        </FadeInSection>
      </div>
    </footer>
  );
}
