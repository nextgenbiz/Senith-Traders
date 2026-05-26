import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[640px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/coco.jpeg')`,
          transform: "scale(1.02)",
        }}
      />

      {/* Bottom vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />

      {/* Left side text readability — logo green tint */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#2D5016]/70 via-[#2D5016]/30 to-transparent" />

      {/* Subtle cinematic corner */}
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-[#1E3A0F]/15 to-transparent" />

      {/* Light grain texture */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-20">
        <div className="max-w-[560px]">
          {/* Headline */}
          <h1 className="text-[2rem] sm:text-[2.7rem] lg:text-[3.3rem] font-extrabold text-white leading-[1.1] tracking-tight mb-4">
            Fresh Coconuts.{" "}
            <span
              className="text-[#A8D878]"
              style={{ textShadow: "0 0 20px rgba(168,216,120,0.30)" }}
            >
              Reliable Supply
            </span>
            <br />
            Across India.
          </h1>

          {/* Divider accent */}
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px w-10 bg-[#A8D878]/70" />
            <div className="h-px w-3 bg-[#A8D878]/30" />
          </div>

          {/* Subheadline */}
          <p className="text-sm sm:text-[0.98rem] text-white/80 leading-relaxed mb-8 max-w-[460px] font-normal">
            Sourced directly from Tamil Nadu farmers — consistent quality,
            dependable bulk volumes, and pan-India delivery for your business.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-[#2D5016] text-white px-7 py-3 font-semibold text-[12px] tracking-[0.08em] hover:bg-[#1E3A0F] transition-all duration-200 uppercase shadow-[0_4px_20px_rgba(45,80,22,0.45)] border border-[#3D6B1F]"
              style={{ borderRadius: "3px" }}
            >
              Get Bulk Quote
              <svg
                className="ml-2 w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-white/40 text-white px-7 py-3 font-semibold text-[12px] tracking-[0.08em] hover:bg-white/10 hover:border-white/70 transition-all duration-200 uppercase backdrop-blur-sm"
              style={{ borderRadius: "3px" }}
            >
              Contact Us
            </Link>
          </div>

          {/* Stats Row */}
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-5 pt-8 border-t border-white/10">
            {[
              { value: "500+", label: "Farmer Partners" },
              { value: "Pan-India", label: "Delivery Network" },
              { value: "10+ Yrs", label: "Industry Experience" },
            ].map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-4">
                {i !== 0 && (
                  <div className="h-7 w-px bg-white/15 hidden sm:block" />
                )}
                <div className="flex flex-col">
                  <span
                    className="text-[1.3rem] font-bold text-[#A8D878] leading-none"
                    style={{ textShadow: "0 0 14px rgba(168,216,120,0.25)" }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-white/55 text-[10px] font-medium uppercase tracking-[0.18em] mt-1">
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
        <span className="text-white/35 text-[8px] uppercase tracking-[0.25em] font-medium">
          Scroll
        </span>
        <div className="w-px h-6 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </section>
  );
}
