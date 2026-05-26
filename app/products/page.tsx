import AnimateOnScroll from "@/components/AnimateOnScroll";
import Link from "next/link";

const products = [
  {
    name: "Matured Coconuts",
    tagline: "Ideal for oil mills and bulk buyers.",
    desc: "Our matured coconuts are harvested at peak ripeness from Tamil Nadu's finest farms. Rich in coconut oil content, they are the preferred choice for oil mills, copra manufacturers, and large-scale food processors. Available in bulk quantities with consistent sizing and quality grading.",
    specs: [
      "High oil content (65–70%)",
      "Available in 50–100 piece bags",
      "Minimum order: 1 tonne",
      "Shelf life: 30–45 days",
    ],
    image: "mature.jpg",
    tag: "Best Seller",
    reverse: false,
  },
  {
    name: "Tender Coconuts",
    tagline: "Fresh coconuts for retail and beverage use.",
    desc: "Freshly harvested tender coconuts with sweet, refreshing water and soft malai. Ideal for retail chains, juice bars, hotels, and beverage companies. We ensure same-day or next-day dispatch to preserve maximum freshness and taste.",
    specs: [
      "Sweet water content: 300–500ml per nut",
      "Available in 25–50 piece bundles",
      "Minimum order: 500 pieces",
      "Shelf life: 7–14 days",
    ],
    image: "tender.jpg",
    tag: "High Demand",
    reverse: true,
  },
  {
    name: "Semi-Husked Coconuts",
    tagline: "Easy to handle and transport.",
    desc: "Partially husked coconuts that retain the inner husk for protection during transport while being significantly lighter and easier to handle than fully husked varieties. Perfect for export markets, retail packaging, and buyers who prefer a ready-to-process format.",
    specs: [
      "Reduced weight for logistics efficiency",
      "Export-grade packaging available",
      "Minimum order: 1 tonne",
      "Shelf life: 45–60 days",
    ],
    image: "semihusked.jpg",
    tag: "Export Ready",
    reverse: false,
  },
];

const services = [
  {
    title: "Cleaning & Peeling",
    desc: "Professional cleaning and outer husk removal to deliver market-ready coconuts that meet buyer specifications.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="#2D5016" strokeWidth="1.5">
        <path d="M20 6C20 6 8 14 8 24a12 12 0 0024 0C32 14 20 6 20 6z" strokeLinecap="round"/>
        <path d="M14 24c0-3.3 2.7-6 6-6s6 2.7 6 6" strokeLinecap="round"/>
        <path d="M20 18v4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Grading",
    desc: "Precise size and quality grading to ensure uniformity across bulk orders — A-grade, B-grade, and export-grade available.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="#2D5016" strokeWidth="1.5">
        <rect x="6" y="6" width="12" height="12" rx="2"/>
        <rect x="22" y="6" width="12" height="12" rx="2"/>
        <rect x="6" y="22" width="12" height="12" rx="2"/>
        <rect x="22" y="22" width="12" height="12" rx="2"/>
        <path d="M12 12l4 4M28 12l-4 4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Packaging",
    desc: "Custom packaging solutions including jute bags, mesh nets, and carton boxes tailored to your logistics and retail requirements.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="#2D5016" strokeWidth="1.5">
        <path d="M20 4l16 8v16l-16 8L4 28V12l16-8z" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20 4v28M4 12l16 8 16-8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Delivery",
    desc: "Pan-India logistics with temperature-controlled options, flexible scheduling, and real-time order tracking for bulk shipments.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8" stroke="#2D5016" strokeWidth="1.5">
        <rect x="2" y="14" width="24" height="16" rx="2"/>
        <path d="M26 18h6l4 6v6h-10V18z" strokeLinecap="round"/>
        <circle cx="10" cy="32" r="3"/>
        <circle cx="30" cy="32" r="3"/>
        <path d="M8 14V10a4 4 0 018 0v4" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function ProductsPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-24 overflow-hidden min-h-[380px] flex items-end">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/mature.jpg')" }}
        />
        {/* Gradient: strong green overlay left-to-right + bottom darkening */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E3A0F]/95 via-[#2D5016]/80 to-[#2D5016]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A0F]/60 via-transparent to-black/20" />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-[#A8D878]" />
              <span className="text-[#A8D878] text-xs font-bold uppercase tracking-widest">
                Catalogue
              </span>
              <div className="w-8 h-0.5 bg-[#A8D878]" />
            </div>
            <h1 className="text-5xl lg:text-6xl font-black text-white mb-4 drop-shadow-lg">
              Our Products &amp; Bulk Offerings
            </h1>
            <p className="text-green-100 text-lg max-w-xl mx-auto drop-shadow">
              Premium coconut varieties sourced directly from Tamil Nadu farms,
              available for bulk B2B orders.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Product Rows */}
      <section className="section-pad bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {products.map((product, i) => (
            <AnimateOnScroll key={product.name} delay={100}>
              <div
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  product.reverse ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className={product.reverse ? "lg:order-2" : ""}>
                  <div className="relative">
                    <div
                      className="w-full h-80 lg:h-[420px] rounded-lg bg-cover bg-center shadow-xl"
                      style={{ backgroundImage: `url('${product.image}')` }}
                    />
                    {/* Tag */}
                    {/* <div className="absolute top-5 left-5 bg-[#2D5016] text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide">
                      {product.tag}
                    </div> */}
                    {/* Number */}
                    {/* <div className="absolute -bottom-5 -right-5 w-16 h-16 bg-[#2D5016] rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-[#A8D878] font-black text-xl">
                        0{i + 1}
                      </span>
                    </div> */}
                  </div>
                </div>

                {/* Text */}
                <div className={product.reverse ? "lg:order-1" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-0.5 bg-[#3D6B1F]" />
                    <span className="text-[#3D6B1F] text-xs font-bold uppercase tracking-widest">
                      Product {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-black text-[#1A1A1A] mb-3">
                    {product.name}
                  </h2>
                  <p className="text-[#3D6B1F] font-bold text-base mb-4 italic">
                    "{product.tagline}"
                  </p>
                  <p className="text-gray-600 text-base leading-relaxed mb-6">
                    {product.desc}
                  </p>

                  {/* Specs */}
                  <div className="bg-[#F5F7F2] rounded-lg p-5 mb-6">
                    <p className="text-[#2D5016] font-bold text-xs uppercase tracking-widest mb-3">
                      Key Specifications
                    </p>
                    <ul className="space-y-2">
                      {product.specs.map((spec) => (
                        <li key={spec} className="flex items-center gap-2.5">
                          <div className="w-1.5 h-1.5 bg-[#3D6B1F] rounded-full flex-shrink-0" />
                          <span className="text-gray-600 text-sm">{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-[#2D5016] text-white px-7 py-3.5 rounded-sm font-bold text-sm uppercase tracking-wide hover:bg-[#1E3A0F] transition-colors duration-200"
                  >
                    Request Bulk Quote →
                  </Link>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      </div>

      {/* B2B Support Services */}
      <section className="section-pad bg-[#F5F7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll>
            <div className="text-center mb-14">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-8 h-0.5 bg-[#2D5016]" />
                <span className="text-[#2D5016] text-xs font-bold uppercase tracking-widest">
                  Value-Added
                </span>
                <div className="w-8 h-0.5 bg-[#2D5016]" />
              </div>
              <h2 className="text-4xl font-black text-[#1A1A1A] mb-4">
                Our B2B Support Services
              </h2>
              <p className="text-gray-500 text-base max-w-lg mx-auto">
                Beyond supply — we offer end-to-end processing and logistics
                support for your business.
              </p>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <AnimateOnScroll key={service.title} delay={i * 100} direction="up">
                <div className="bg-white rounded-lg p-8 shadow-sm card-hover border border-gray-100 group">
                  <div className="w-16 h-16 bg-[#2D5016]/5 rounded-lg flex items-center justify-center mb-5 group-hover:bg-[#2D5016] transition-colors duration-300">
                    <div className="group-hover:[&_svg]:stroke-white transition-all duration-300">
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="font-black text-[#2D5016] text-lg mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {service.desc}
                  </p>
                  <div className="mt-5 h-0.5 bg-gradient-to-r from-[#2D5016] to-[#3D6B1F] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      {/* <section className="py-16 bg-[#2D5016]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <h2 className="text-3xl lg:text-4xl font-black text-white mb-4">
              Need a Custom Bulk Order?
            </h2>
            <p className="text-green-200 text-base mb-8 max-w-xl mx-auto">
              Tell us your requirements and we'll put together a tailored
              supply plan with competitive pricing.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-[#2D5016] px-10 py-4 rounded-sm font-bold text-sm uppercase tracking-wide hover:bg-[#F5F7F2] transition-colors duration-200"
            >
              Get Bulk Quote →
            </Link>
          </AnimateOnScroll>
        </div>
      </section> */}
    </>
  );
}
