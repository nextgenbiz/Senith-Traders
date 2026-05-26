import AnimateOnScroll from "@/components/AnimateOnScroll";

const highlights = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" stroke="#2D5016" strokeWidth="1.5">
        <path d="M24 4C24 4 10 14 10 26a14 14 0 0028 0C38 14 24 4 24 4z" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M24 20v12M18 26l6-6 6 6" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="24" cy="38" r="2" fill="#3D6B1F" stroke="none"/>
      </svg>
    ),
    title: "Direct Farm Sourcing",
    desc: "Straight from Tamil Nadu's finest coconut farms",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" stroke="#2D5016" strokeWidth="1.5">
        <circle cx="24" cy="24" r="16" strokeLinecap="round"/>
        <path d="M16 24l6 6 10-10" strokeLinecap="round" strokeLinejoin="round" stroke="#3D6B1F" strokeWidth="2"/>
        <path d="M24 8v4M24 36v4M8 24h4M36 24h4" strokeLinecap="round"/>
      </svg>
    ),
    title: "Quality-Checked Coconuts",
    desc: "Every batch inspected for freshness and grade",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" stroke="#2D5016" strokeWidth="1.5">
        <rect x="6" y="28" width="36" height="12" rx="2" strokeLinecap="round"/>
        <path d="M10 28V20a4 4 0 014-4h20a4 4 0 014 4v8" strokeLinecap="round"/>
        <circle cx="14" cy="40" r="3" fill="#3D6B1F" stroke="none"/>
        <circle cx="34" cy="40" r="3" fill="#3D6B1F" stroke="none"/>
        <path d="M18 24h12" strokeLinecap="round"/>
      </svg>
    ),
    title: "Reliable Bulk Delivery",
    desc: "On-time logistics across India, every time",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" stroke="#2D5016" strokeWidth="1.5">
        <path d="M24 6l4.5 9 10 1.5-7.25 7 1.75 10L24 29l-9 4.5 1.75-10L9.5 16.5l10-1.5L24 6z" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M24 20v6M21 23h6" strokeLinecap="round" stroke="#3D6B1F" strokeWidth="2"/>
      </svg>
    ),
    title: "Competitive Pricing",
    desc: "Best market rates with transparent bulk deals",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" stroke="#2D5016" strokeWidth="1.5">
        <path d="M8 36c0-8 6-14 16-14s16 6 16 14" strokeLinecap="round"/>
        <circle cx="24" cy="16" r="8" strokeLinecap="round"/>
        <path d="M16 36c0-4 3.6-8 8-8s8 4 8 8" strokeLinecap="round" stroke="#3D6B1F" strokeWidth="2"/>
      </svg>
    ),
    title: "Long-Term Partnerships",
    desc: "Building trust with buyers for sustained growth",
  },
];

export default function KeyHighlights() {
  return (
    <section className="bg-white py-16 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-4">
          {highlights.map((item, i) => (
            <AnimateOnScroll key={item.title} delay={i * 100} direction="up">
              <div className="flex flex-col items-center text-center p-6 group">
                {/* Icon container */}
                <div className="w-20 h-20 rounded-full bg-[#F5F7F2] flex items-center justify-center mb-4 group-hover:bg-[#2D5016]/8 transition-colors duration-300">
                  {item.icon}
                </div>
                {/* Green accent line */}
                <div className="w-8 h-0.5 bg-[#3D6B1F] rounded-full mb-3" />
                <h3 className="font-bold text-[#2D5016] text-sm leading-tight mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
