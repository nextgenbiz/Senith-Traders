import AnimateOnScroll from "@/components/AnimateOnScroll";
import Link from "next/link";
import { Sprout, Settings2, ShieldCheck, Handshake } from "lucide-react";

const capabilities = [
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="#2D5016" strokeWidth="1.5">
        <path d="M20 4C20 4 8 12 8 22a12 12 0 0024 0C32 12 20 4 20 4z" strokeLinecap="round"/>
        <path d="M20 16v8M16 20l4-4 4 4" strokeLinecap="round"/>
      </svg>
    ),
    title: "Farm Sourcing",
    desc: "Direct procurement from trusted Tamil Nadu coconut farmers",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="#2D5016" strokeWidth="1.5">
        <rect x="8" y="16" width="24" height="16" rx="2"/>
        <path d="M14 16V12a6 6 0 0112 0v4"/>
        <path d="M14 24h12" strokeLinecap="round"/>
      </svg>
    ),
    title: "Cleaning & Sorting",
    desc: "Thorough washing and categorization by size and type",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="#2D5016" strokeWidth="1.5">
        <circle cx="20" cy="20" r="14"/>
        <path d="M13 20l5 5 9-9" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Grading",
    desc: "Precise grading to meet buyer specifications and standards",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="#2D5016" strokeWidth="1.5">
        <rect x="2" y="14" width="24" height="16" rx="2"/>
        <path d="M26 18h6l4 6v6h-10V18z" strokeLinecap="round"/>
        <circle cx="10" cy="32" r="3"/>
        <circle cx="30" cy="32" r="3"/>
      </svg>
    ),
    title: "Delivery",
    desc: "Reliable pan-India logistics with on-time dispatch",
  },
];

const strengths = [
  {
    title: "Strong Farmer Network",
    desc: "We maintain long-standing relationships with hundreds of coconut farmers across Tamil Nadu, ensuring a steady and reliable supply chain.",
    icon: <Sprout className="w-6 h-6 text-[#2D5016]" />,
  },
  {
    title: "Efficient Operations",
    desc: "Our streamlined processes from sourcing to delivery minimize delays and reduce costs, passing the savings on to our B2B partners.",
    icon: <Settings2 className="w-6 h-6 text-[#2D5016]" />,
  },
  {
    title: "Quality Control",
    desc: "Every batch undergoes rigorous inspection for freshness, size, and grade before dispatch — zero compromise on quality.",
    icon: <ShieldCheck className="w-6 h-6 text-[#2D5016]" />,
  },
  {
    title: "Long-Term Partnerships",
    desc: "We believe in building lasting business relationships based on trust, transparency, and consistent performance.",
    icon: <Handshake className="w-6 h-6 text-[#2D5016]" />,
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-24 overflow-hidden min-h-[380px] flex items-end">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/abou.jpeg')" }}
        />
        {/* Gradient: dark green from left + deep overlay so text is always readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E3A0F]/95 via-[#2D5016]/80 to-[#2D5016]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A0F]/60 via-transparent to-black/20" />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-[#A8D878]" />
              <span className="text-[#A8D878] text-xs font-bold uppercase tracking-widest">
                Our Story
              </span>
              <div className="w-8 h-0.5 bg-[#A8D878]" />
            </div>
            <h1 className="text-5xl lg:text-6xl font-black text-white mb-4 drop-shadow-lg">
              Who We Are
            </h1>
            <p className="text-green-100 text-lg max-w-xl mx-auto drop-shadow">
              A growing force in Tamil Nadu's coconut trade, connecting farmers
              with bulk buyers across India.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Introduction Panel */}
      <section className="section-pad bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <AnimateOnScroll direction="left">
              <div className="relative">
                <div
                  className="w-full h-96 lg:h-[500px] rounded-lg bg-cover bg-center shadow-2xl"
                  style={{
                    backgroundImage: "url('/mature.jpg')",
                  }}
                />
                {/* Decorative frame */}
               
             
              </div>
            </AnimateOnScroll>

            {/* Text */}
            <AnimateOnScroll direction="right">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-0.5 bg-[#3D6B1F]" />
                  <span className="text-[#3D6B1F] text-xs font-bold uppercase tracking-widest">
                    Introduction
                  </span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-black text-[#1A1A1A] leading-tight mb-6">
                  Connecting Farmers with{" "}
                  <span className="text-[#2D5016]">Bulk Buyers</span>
                </h2>
                <p className="text-gray-600 text-base leading-relaxed mb-5">
                  Senthil Traders is a growing coconut trading business based
                  in Tamil Nadu connecting farmers with bulk buyers. Founded
                  with a vision to modernize the coconut supply chain, we have
                  built a reputation for reliability, quality, and fair
                  business practices.
                </p>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                  Our operations span the entire value chain — from direct farm
                  procurement to cleaning, grading, packaging, and pan-India
                  delivery. We serve oil mills, retail chains, beverage
                  companies, exporters, and institutional buyers with equal
                  dedication.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#2D5016] text-white px-7 py-3.5 rounded-sm font-bold text-sm uppercase tracking-wide hover:bg-[#1E3A0F] transition-colors duration-200"
                >
                  Partner With Us →
                </Link>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Mission Callout */}
      <section className="py-20 bg-[#F5F7F2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <div className="relative bg-[#2D5016] rounded-lg p-10 lg:p-14 text-center overflow-hidden">
              {/* Background decoration */}
              <div className="absolute top-0 left-0 w-32 h-32 bg-[#A8D878]/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/5 rounded-full translate-x-1/4 translate-y-1/4" />

              {/* Quote icon */}
              <div className="relative z-10">
                <div className="w-16 h-16 bg-[#A8D878]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    className="w-8 h-8 text-[#A8D878]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                <p className="text-xl lg:text-2xl font-bold text-white leading-relaxed mb-4">
                  Mission: To provide fresh, high-quality coconuts with
                  reliable service and fair pricing.
                </p>
                <p className="text-green-300 text-sm">
                  — The Senthil Traders Promise
                </p>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* What We Do */}
      <section className="section-pad bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <div className="text-center mb-14">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-8 h-0.5 bg-[#2D5016]" />
                <span className="text-[#2D5016] text-xs font-bold uppercase tracking-widest">
                  Operations
                </span>
                <div className="w-8 h-0.5 bg-[#2D5016]" />
              </div>
              <h2 className="text-4xl font-black text-[#1A1A1A] mb-4">
                What We Do
              </h2>
              <p className="text-gray-500 text-base max-w-lg mx-auto">
                End-to-end coconut supply chain management for B2B buyers.
              </p>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((cap, i) => (
              <AnimateOnScroll key={cap.title} delay={i * 100} direction="up">
                <div className="group bg-[#F5F7F2] rounded-lg p-8 text-center hover:bg-[#2D5016] transition-colors duration-300 card-hover">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-5 group-hover:bg-[#A8D878]/20 transition-colors duration-300">
                    <div className="group-hover:[&_svg]:stroke-white transition-all duration-300">
                      {cap.icon}
                    </div>
                  </div>
                  <h3 className="font-black text-[#2D5016] group-hover:text-white text-base mb-2 transition-colors duration-300">
                    {cap.title}
                  </h3>
                  <p className="text-gray-500 group-hover:text-green-200 text-xs leading-relaxed transition-colors duration-300">
                    {cap.desc}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Our Strengths */}
      <section className="section-pad bg-[#F5F7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <div className="text-center mb-14">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-8 h-0.5 bg-[#2D5016]" />
                <span className="text-[#2D5016] text-xs font-bold uppercase tracking-widest">
                  Why We Stand Out
                </span>
                <div className="w-8 h-0.5 bg-[#2D5016]" />
              </div>
              <h2 className="text-4xl font-black text-[#1A1A1A] mb-4">
                Our Strengths
              </h2>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {strengths.map((strength, i) => (
              <AnimateOnScroll key={strength.title} delay={i * 100} direction="up">
                <div className="bg-white rounded-lg p-8 shadow-sm card-hover border border-gray-100">
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 bg-[#2D5016]/5 rounded-lg flex items-center justify-center flex-shrink-0">
                      {strength.icon}
                    </div>
                    <div>
                      <h3 className="font-black text-[#2D5016] text-lg mb-2">
                        {strength.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        {strength.desc}
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 h-0.5 bg-gradient-to-r from-[#2D5016] to-[#3D6B1F] rounded-full opacity-20" />
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
