import AnimateOnScroll from "@/components/AnimateOnScroll";
import Link from "next/link";
import {
  Sprout,
  ShieldCheck,
  Truck,
  PackageCheck,
  Handshake,
  Factory,
  ShoppingCart,
  Globe,
} from "lucide-react";

const values = [
  {
    title: "Direct Farm Sourcing",
    desc: "We bypass middlemen and source directly from Tamil Nadu's coconut farmers, ensuring freshness and better pricing for our buyers.",
    icon: <Sprout className="w-5 h-5 text-[#2D5016] group-hover:text-white transition-colors duration-300" />,
  },
  {
    title: "Quality Assurance",
    desc: "Every batch undergoes multi-stage quality checks — from farm inspection to pre-dispatch grading — so you receive only the best.",
    icon: <ShieldCheck className="w-5 h-5 text-[#2D5016] group-hover:text-white transition-colors duration-300" />,
  },
  {
    title: "Reliable Delivery",
    desc: "Our logistics network covers pan-India routes with on-time delivery commitments and flexible scheduling to match your operations.",
    icon: <Truck className="w-5 h-5 text-[#2D5016] group-hover:text-white transition-colors duration-300" />,
  },
  {
    title: "Bulk Supply",
    desc: "We handle large-volume orders with ease, maintaining consistent supply even during peak seasons through our extensive farmer network.",
    icon: <PackageCheck className="w-5 h-5 text-[#2D5016] group-hover:text-white transition-colors duration-300" />,
  },
  {
    title: "Trusted Partnerships",
    desc: "We build long-term B2B relationships based on transparency, fair pricing, and consistent performance — not just one-time transactions.",
    icon: <Handshake className="w-5 h-5 text-[#2D5016] group-hover:text-white transition-colors duration-300" />,
  },
];

const benefits = [
  {
    title: "Less Wastage",
    desc: "Our rigorous quality control and proper packaging significantly reduce spoilage and wastage in your supply chain.",
  },
  {
    title: "Better Quality",
    desc: "Consistent grading and freshness standards mean you receive premium-quality coconuts every single order.",
  },
  {
    title: "Smooth Operations",
    desc: "Reliable supply schedules and responsive communication keep your production lines running without interruption.",
  },
  {
    title: "Reliable Supply",
    desc: "Our large farmer network ensures uninterrupted supply even during seasonal fluctuations or high-demand periods.",
  },
];

const stats = [
  { value: "500+", label: "Farmer Partners" },
  { value: "50+", label: "B2B Clients" },
  { value: "10+", label: "Years Experience" },
  { value: "Pan-India", label: "Delivery Network" },
];

export default function WhyChooseUsPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-24 overflow-hidden min-h-[380px] flex items-end">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/coco.jpeg')" }}
        />
        {/* Gradient: deep green from left + top-to-bottom darkening */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E3A0F]/95 via-[#2D5016]/80 to-[#2D5016]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A0F]/60 via-transparent to-black/20" />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-[#A8D878]" />
              <span className="text-[#A8D878] text-xs font-bold uppercase tracking-widest">
                Our Advantage
              </span>
              <div className="w-8 h-0.5 bg-[#A8D878]" />
            </div>
            <h1 className="text-5xl lg:text-6xl font-black text-white mb-4 drop-shadow-lg">
              Why Choose Us
            </h1>
            <p className="text-green-100 text-lg max-w-xl mx-auto drop-shadow">
              Discover why leading bulk buyers across India trust Senthil
              Traders for their coconut supply needs.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#1E3A0F] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <AnimateOnScroll key={stat.label} delay={i * 100} direction="up">
                <div className="text-center">
                  <p className="text-4xl font-black text-[#A8D878] mb-1">
                    {stat.value}
                  </p>
                  <p className="text-green-300 text-sm font-medium uppercase tracking-wide">
                    {stat.label}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Two-Column Layout */}
      <section className="section-pad bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <div className="text-center mb-14">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-8 h-0.5 bg-[#2D5016]" />
                <span className="text-[#2D5016] text-xs font-bold uppercase tracking-widest">
                  The Senthil Traders Difference
                </span>
                <div className="w-8 h-0.5 bg-[#2D5016]" />
              </div>
              <h2 className="text-4xl font-black text-[#1A1A1A]">
                Built for B2B Excellence
              </h2>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Left: Our Values */}
            <AnimateOnScroll direction="left">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-1 h-8 bg-[#2D5016] rounded-full" />
                  <h3 className="text-2xl font-black text-[#1A1A1A]">
                    Our Values
                  </h3>
                </div>

                <div className="space-y-6">
                  {values.map((value, i) => (
                    <div key={value.title} className="flex items-start gap-5 group">
                      {/* Icon */}
                      <div className="flex-shrink-0 flex flex-col items-center">
                        <div className="w-12 h-12 bg-[#F5F7F2] rounded-lg flex items-center justify-center group-hover:bg-[#2D5016] transition-colors duration-300">
                          {value.icon}
                        </div>
                        {i < values.length - 1 && (
                          <div className="w-px h-6 bg-gray-200 mt-2" />
                        )}
                      </div>

                      <div className="pt-2">
                        <h4 className="font-black text-[#2D5016] text-base mb-1.5">
                          {value.title}
                        </h4>
                        <p className="text-gray-500 text-sm leading-relaxed">
                          {value.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>

            {/* Right: Client Benefits */}
            <AnimateOnScroll direction="right">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-1 h-8 bg-[#3D6B1F] rounded-full" />
                  <h3 className="text-2xl font-black text-[#1A1A1A]">
                    Client Benefits
                  </h3>
                </div>

                {/* Highlighted container */}
                <div className="bg-[#2D5016] rounded-lg p-8 relative overflow-hidden">
                  {/* Background decoration */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#A8D878]/10 rounded-full -translate-y-1/2 translate-x-1/2" />

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-8 bg-[#3D6B1F] rounded-sm flex items-center justify-center">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                      <h4 className="text-white font-black text-lg">
                        Tangible Operational Benefits
                      </h4>
                    </div>

                    <div className="space-y-5">
                      {benefits.map((benefit) => (
                        <div
                          key={benefit.title}
                          className="flex items-start gap-4 bg-white/5 rounded-lg p-4 border border-white/10"
                        >
                          <div className="w-6 h-6 bg-[#3D6B1F] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <svg
                              className="w-3.5 h-3.5 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </div>
                          <div>
                            <h5 className="text-white font-bold text-sm mb-1">
                              {benefit.title}
                            </h5>
                            <p className="text-white text-xs leading-relaxed">
                              {benefit.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="section-pad bg-[#F5F7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#1A1A1A] mb-3">
                Trusted by Businesses Across India
              </h2>
              <p className="text-gray-500 text-base">
                From oil mills to retail chains — our clients rely on us for
                consistent quality and supply.
              </p>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                type: "Oil Mills",
                desc: "Consistent supply of high-oil-content matured coconuts for uninterrupted production.",
                icon: <Factory className="w-8 h-8 text-[#2D5016]" />,
              },
              {
                type: "Retail Chains",
                desc: "Fresh tender coconuts delivered on schedule to keep shelves stocked and customers satisfied.",
                icon: <ShoppingCart className="w-8 h-8 text-[#2D5016]" />,
              },
              {
                type: "Exporters",
                desc: "Export-grade semi-husked coconuts with proper documentation and packaging support.",
                icon: <Globe className="w-8 h-8 text-[#2D5016]" />,
              },
            ].map((client, i) => (
              <AnimateOnScroll key={client.type} delay={i * 100} direction="up">
                <div className="bg-white rounded-lg p-8 shadow-sm card-hover border border-gray-100 text-center">
                  <div className="w-16 h-16 bg-[#2D5016]/5 rounded-full flex items-center justify-center mx-auto mb-4">
                    {client.icon}
                  </div>
                  <h3 className="font-black text-[#2D5016] text-lg mb-3">
                    {client.type}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {client.desc}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      {/* <section className="py-16 bg-[#2D5016]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <h2 className="text-3xl lg:text-4xl font-black text-white mb-4">
              Ready to Experience the Difference?
            </h2>
            <p className="text-green-200 text-base mb-8 max-w-xl mx-auto">
              Join our growing network of satisfied B2B partners. Get a custom
              bulk quote today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#2D5016] px-10 py-4 rounded-sm font-bold text-sm uppercase tracking-wide hover:bg-[#F5F7F2] transition-colors duration-200"
              >
                Get Bulk Quote →
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/60 text-white px-10 py-4 rounded-sm font-bold text-sm uppercase tracking-wide hover:bg-white/10 hover:border-white transition-all duration-200"
              >
                View Products
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section> */}
    </>
  );
}
