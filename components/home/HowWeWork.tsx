"use client";

import { useEffect, useRef, useState } from "react";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const steps = [
  {
    number: "01",
    title: "Sourcing",
    desc: "We partner directly with coconut farmers across Tamil Nadu to procure fresh, high-quality produce at the source.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5">
        <path d="M20 4C20 4 8 12 8 22a12 12 0 0024 0C32 12 20 4 20 4z" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20 16v8M16 20l4-4 4 4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: "02",
    title: "Cleaning & Sorting",
    desc: "Each batch is thoroughly cleaned, sorted by size and type, and prepared for quality inspection.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5">
        <rect x="6" y="14" width="28" height="18" rx="2" strokeLinecap="round"/>
        <path d="M12 14V10a8 8 0 0116 0v4" strokeLinecap="round"/>
        <path d="M14 22h12M14 27h8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: "03",
    title: "Quality Check",
    desc: "Rigorous quality control ensures only the best coconuts pass through — checked for freshness, weight, and grade.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5">
        <circle cx="20" cy="20" r="14" strokeLinecap="round"/>
        <path d="M13 20l5 5 9-9" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: "04",
    title: "Delivery",
    desc: "Packed securely and dispatched via our reliable logistics network to reach your location on time, every time.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="14" width="24" height="16" rx="2" strokeLinecap="round"/>
        <path d="M26 18h6l4 6v6h-10V18z" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="10" cy="32" r="3" strokeLinecap="round"/>
        <circle cx="30" cy="32" r="3" strokeLinecap="round"/>
      </svg>
    ),
  },
];

const CARD_BASE_DELAY = 900;
const CARD_STAGGER = 180;

function ProcessSteps() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);
const [lineProgress, setLineProgress] = useState(0);
useEffect(() => {
  if (!triggered) return;

  const duration = 1800;
  const start = performance.now();

  const animate = (time: number) => {
    const progress = Math.min((time - start) / duration, 1);

    setLineProgress(progress);

    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  };

  requestAnimationFrame(animate);
}, [triggered]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="relative">
      {/* Desktop animated SVG connector line — no background track */}
      {/* Desktop Process Line */}
<div
  className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0 pointer-events-none"
  style={{ zIndex: 0 }}
>
  <div className="relative h-[2px] w-full">
    
    {/* Background line */}
    <div className="absolute inset-0 bg-[#DDE5D8]" />

    {/* Revealing line */}
    <div
      className="absolute left-0 top-0 h-[2px] bg-gradient-to-r from-[#2D5016] via-[#4A7A28] to-[#2D5016]"
      style={{
        width: `${lineProgress * 100}%`,
      }}
    />

    {/* Moving glow */}
    <div
      className="absolute top-1/2 -translate-y-1/2"
      style={{
        left: `${lineProgress * 100}%`,
      }}
    >
      <div className="relative">
        
        {/* Outer glow */}
        <div className="absolute -inset-4 bg-[#A8D878]/40 rounded-full blur-xl animate-pulse" />

        {/* Middle glow */}
        <div className="absolute -inset-2 bg-[#A8D878]/60 rounded-full blur-md" />

        {/* Dot */}
        <div className="relative w-4 h-4 rounded-full bg-[#A8D878] border-2 border-white shadow-[0_0_25px_rgba(168,216,120,0.9)]" />
      </div>
    </div>
  </div>
</div>

      {/* Step cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, i) => {
          const delay = CARD_BASE_DELAY + i * CARD_STAGGER;
          const revealPoint = (i + 1) / steps.length;
const visible = lineProgress >= revealPoint - 0.12;
          return (
            <div
              key={step.number}
              className="relative flex flex-col items-center text-center group"
          style={{
  opacity: visible ? 1 : 0,
  transform: visible
    ? "translateY(0)"
    : "translateY(40px)",
  transition:
    "opacity 0.6s ease, transform 0.6s ease",
}}
            >
              {/* Step circle */}
              <div
                className="relative z-10 w-28 h-28 rounded-full bg-white border-2 border-[#2D5016] flex flex-col items-center justify-center mb-6 shadow-md group-hover:border-[#3D6B1F] group-hover:shadow-xl transition-all duration-300"
              style={{
  transform: visible
    ? "scale(1)"
    : "scale(0.5)",
  transition:
    "transform 0.5s cubic-bezier(0.34,1.56,0.64,1)",
  boxShadow: visible
    ? "0 0 0 8px rgba(168,216,120,0.08), 0 12px 30px rgba(45,80,22,0.15)"
    : "none",
}}
              >
                {/* Pulse ring on hover */}
                <div className="absolute inset-0 rounded-full border-2 border-[#3D6B1F] opacity-0 group-hover:opacity-40 group-hover:scale-110 transition-all duration-500" />

                <div className="text-[#2D5016] group-hover:text-[#3D6B1F] transition-colors duration-300 mb-1">
                  {step.icon}
                </div>
                <span className="text-[10px] font-black text-[#2D5016] tracking-widest">
                  {step.number}
                </span>
              </div>

              {/* Mobile connector arrow */}
              {i < steps.length - 1 && (
                <div className="lg:hidden absolute -right-4 top-12 text-[#2D5016] font-bold text-xl z-20 hidden sm:block select-none">
                  →
                </div>
              )}

              <h3 className="text-lg font-black text-[#1A1A1A] mb-2">
                {step.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function HowWeWork() {
  return (
    <section className="section-pad bg-[#F5F7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimateOnScroll>
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-[#2D5016]" />
              <span className="text-[#2D5016] text-xs font-bold uppercase tracking-widest">
                Our Process
              </span>
              <div className="w-8 h-0.5 bg-[#2D5016]" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-[#1A1A1A] mb-4">
              How We Work
            </h2>
            <p className="text-gray-500 text-base max-w-xl mx-auto">
              A streamlined, transparent supply chain from farm to your
              facility.
            </p>
          </div>
        </AnimateOnScroll>

        <ProcessSteps />

        {/* Bottom CTA Banner */}
        <AnimateOnScroll delay={400}>
          <div className="mt-16 bg-[#2D5016] rounded-lg p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-black text-white mb-2">
                Ready to Start Bulk Ordering?
              </h3>
              <p className="text-white text-sm">
                Get in touch with our team for custom pricing and delivery
                schedules.
              </p>
            </div>
            <a
              href="/contact"
              className="flex-shrink-0 bg-white text-[#2D5016] px-8 py-3.5 rounded-sm font-bold text-sm uppercase tracking-wide hover:bg-[#F5F7F2] transition-colors duration-200 whitespace-nowrap"
            >
              Get Bulk Quote →
            </a>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
