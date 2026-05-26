import Link from "next/link";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const products = [
  {
    name: "Matured Coconuts",
    desc: "Premium grade matured coconuts ideal for oil mills, bulk processors, and industrial buyers. Consistent size and quality.",
    image: "mature.jpg",
    tag: "Best Seller",
  },
  {
    name: "Tender Coconuts",
    desc: "Fresh, sweet tender coconuts sourced daily for retail chains, beverage companies, and hospitality businesses.",
    image: "tender.jpg",
    tag: "High Demand",
  },
  {
    name: "Semi-Husked Coconuts",
    desc: "Partially husked coconuts that are easy to handle, transport, and process — perfect for export and bulk trade.",
    image: "semihusked.jpg",
    tag: "Export Ready",
  },
];

export default function ProductsPreview() {
  return (
    <section className="section-pad bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimateOnScroll>
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-[#2D5016]" />
              <span className="text-[#2D5016] text-xs font-bold uppercase tracking-widest">
                Our Products
              </span>
              <div className="w-8 h-0.5 bg-[#2D5016]" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-[#1A1A1A] mb-4">
              Premium Coconut Varieties
            </h2>
            <p className="text-gray-500 text-base max-w-xl mx-auto">
              Sourced fresh from Tamil Nadu farms, graded for quality, and
              delivered to your doorstep.
            </p>
          </div>
        </AnimateOnScroll>

        {/* Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <AnimateOnScroll key={product.name} delay={i * 150} direction="up">
              <div className="card-hover group bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm">
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                    style={{ backgroundImage: `url('${product.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2D5016]/65 to-transparent" />
                  {/* Tag badge */}
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#2D5016] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm">
                      {product.tag}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-black text-[#1A1A1A] mb-3">
                    {product.name}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">
                    {product.desc}
                  </p>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-1.5 text-[#2D5016] font-bold text-sm hover:text-[#3D6B1F] transition-colors duration-200 group/link"
                  >
                    View Details
                    <span className="group-hover/link:translate-x-1 transition-transform duration-200">
                      →
                    </span>
                  </Link>
                </div>

                {/* Bottom accent */}
                <div className="h-1 bg-gradient-to-r from-[#2D5016] to-[#3D6B1F] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* CTA */}
        <AnimateOnScroll delay={300}>
          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 border-2 border-[#2D5016] text-[#2D5016] px-8 py-3 rounded-sm font-bold text-sm uppercase tracking-wide hover:bg-[#2D5016] hover:text-white transition-all duration-200"
            >
              View All Products &amp; Services
            </Link>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
