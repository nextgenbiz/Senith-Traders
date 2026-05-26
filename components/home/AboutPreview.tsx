import Link from "next/link";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export default function AboutPreview() {
  return (
    <section className="section-pad bg-[#F5F7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden rounded-lg shadow-xl">
          {/* Left: Image */}
          <AnimateOnScroll direction="left">
            <div className="relative h-80 lg:h-full min-h-[420px] overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url('/c2.jpg')`,
                }}
              />
              <div className="absolute inset-0 " />
            </div>
          </AnimateOnScroll>

          {/* Right: Text */}
          <AnimateOnScroll direction="right">
            <div className="bg-white p-10 lg:p-14 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-0.5 bg-[#2D5016]" />
                <span className="text-[#2D5016] text-xs font-bold uppercase tracking-widest">
                  About Us
                </span>
              </div>

              <h2 className="text-3xl lg:text-4xl font-black text-[#1A1A1A] leading-tight mb-6">
                Rooted in Tamil Nadu.{" "}
                <span className="text-[#2D5016]">Trusted Across India.</span>
              </h2>

              <p className="text-gray-600 text-base leading-relaxed mb-4">
                Senthil Traders is a Tamil Nadu-based coconut supplier focused
                on bulk sourcing and supply. We ensure smooth supply and
                consistent quality.
              </p>

              <p className="text-gray-500 text-sm leading-relaxed mb-8">
                With deep roots in the farming community and a robust logistics
                network, we bridge the gap between coconut farmers and bulk
                buyers — delivering freshness, reliability, and value at every
                step.
              </p>

              {/* Key points */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  "Direct farmer network",
                  "Pan-India delivery",
                  "Quality assurance",
                  "Bulk pricing",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#3D6B1F] rounded-full flex-shrink-0" />
                    <span className="text-gray-600 text-sm">{point}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-[#2D5016] font-bold text-sm hover:text-[#3D6B1F] transition-colors duration-200 group"
              >
                Learn More About Our Journey
                <span className="group-hover:translate-x-1 transition-transform duration-200">
                  →
                </span>
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
