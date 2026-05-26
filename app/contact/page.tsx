"use client";

import { useState } from "react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";

const businessTypes = [
  "Select Business Type",
  "Oil Mill",
  "Retail Chain / Supermarket",
  "Beverage Company",
  "Exporter",
  "Wholesale Distributor",
  "Hotel / Restaurant / Catering",
  "Food Processing Unit",
  "Other",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    businessType: "",
    quantity: "",
    deliveryLocation: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-24 overflow-hidden min-h-[380px] flex items-end">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/tender.jpg')" }}
        />
        {/* Gradient: deep green from left + bottom darkening */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E3A0F]/95 via-[#2D5016]/80 to-[#2D5016]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A0F]/60 via-transparent to-black/20" />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-[#A8D878]" />
              <span className="text-[#A8D878] text-xs font-bold uppercase tracking-widest">
                Get In Touch
              </span>
              <div className="w-8 h-0.5 bg-[#A8D878]" />
            </div>
            <h1 className="text-5xl lg:text-6xl font-black text-white mb-4 drop-shadow-lg">
              Contact &amp; Inquiry
            </h1>
            <p className="text-green-100 text-lg max-w-xl mx-auto drop-shadow">
              Ready to place a bulk order or discuss your requirements? Our
              team is here to help.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-pad bg-[#F5F7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
            {/* Left: Contact Info */}
            <AnimateOnScroll direction="left" className="lg:col-span-2">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-0.5 bg-[#2D5016]" />
                  <span className="text-[#2D5016] text-xs font-bold uppercase tracking-widest">
                    Direct Communications
                  </span>
                </div>
                <h2 className="text-3xl font-black text-[#1A1A1A] mb-4">
                  Let's Talk Business
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                  Reach out directly via phone or email, or fill in the bulk
                  inquiry form and we'll get back to you within 24 hours.
                </p>

                {/* Contact Cards */}
                <div className="space-y-4">
                  {/* Phone */}
                  <a
                    href="tel:+919566759518"
                    className="flex items-center gap-4 bg-white rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow duration-200 group border border-gray-100"
                  >
                    <div className="w-12 h-12 bg-[#2D5016] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#3D6B1F] transition-colors duration-200">
                      <Phone size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="text-[#2D5016] text-xs font-bold uppercase tracking-widest mb-0.5">
                        Phone
                      </p>
                      <p className="text-gray-700 font-bold text-base">
                        +91 9566759518
                      </p>
                      <p className="text-gray-400 text-xs mt-0.5">
                        Call or WhatsApp
                      </p>
                    </div>
                    <ArrowRight
                      size={16}
                      className="text-gray-300 ml-auto group-hover:text-[#3D6B1F] group-hover:translate-x-1 transition-all duration-200"
                    />
                  </a>

                  {/* Email */}
                  <a
                    href="mailto:senthilmagadevn@gmail.com"
                    className="flex items-center gap-4 bg-white rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow duration-200 group border border-gray-100"
                  >
                    <div className="w-12 h-12 bg-[#2D5016] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#3D6B1F] transition-colors duration-200">
                      <Mail size={20} className="text-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[#2D5016] text-xs font-bold uppercase tracking-widest mb-0.5">
                        Email
                      </p>
                      <p className="text-gray-700 font-bold text-sm truncate">
                        senthilmagadevn@gmail.com
                      </p>
                      <p className="text-gray-400 text-xs mt-0.5">
                        We reply within 24 hours
                      </p>
                    </div>
                    <ArrowRight
                      size={16}
                      className="text-gray-300 ml-auto flex-shrink-0 group-hover:text-[#3D6B1F] group-hover:translate-x-1 transition-all duration-200"
                    />
                  </a>

                  {/* Location */}
                  <div className="flex items-center gap-4 bg-white rounded-lg p-5 shadow-sm border border-gray-100">
                    <div className="w-12 h-12 bg-[#2D5016] rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="text-[#2D5016] text-xs font-bold uppercase tracking-widest mb-0.5">
                        Location
                      </p>
                      <p className="text-gray-700 font-bold text-base">
                        Tamil Nadu, India
                      </p>
                      <p className="text-gray-400 text-xs mt-0.5">
                        Pan-India delivery available
                      </p>
                    </div>
                  </div>

                  {/* Business Hours */}
                  <div className="flex items-center gap-4 bg-white rounded-lg p-5 shadow-sm border border-gray-100">
                    <div className="w-12 h-12 bg-[#2D5016] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="text-[#2D5016] text-xs font-bold uppercase tracking-widest mb-0.5">
                        Business Hours
                      </p>
                      <p className="text-gray-700 font-bold text-sm">
                        Mon – Sat: 9:00 AM – 6:00 PM
                      </p>
                      <p className="text-gray-400 text-xs mt-0.5">
                        IST (Indian Standard Time)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Trust badges */}
                <div className="mt-8 bg-[#2D5016] rounded-lg p-6">
                  <p className="text-[#A8D878] text-xs font-bold uppercase tracking-widest mb-4">
                    Why Buyers Trust Us
                  </p>
                  <div className="space-y-2.5">
                    {[
                      "Direct farm-to-buyer supply",
                      "Quality-checked every batch",
                      "Pan-India delivery network",
                      "Competitive bulk pricing",
                    ].map((point) => (
                      <div key={point} className="flex items-center gap-2.5">
                        <div className="w-4 h-4 bg-[#3D6B1F] rounded-full flex items-center justify-center flex-shrink-0">
                          <svg
                            className="w-2.5 h-2.5 text-white"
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
                        <span className="text-white text-sm">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimateOnScroll>

            {/* Right: Bulk Quote Form */}
            <AnimateOnScroll direction="right" className="lg:col-span-3">
              <div className="bg-white rounded-lg shadow-lg p-8 lg:p-10 border border-gray-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-0.5 bg-[#2D5016]" />
                  <span className="text-[#2D5016] text-xs font-bold uppercase tracking-widest">
                    B2B Bulk Quote Form
                  </span>
                </div>
                <h2 className="text-2xl font-black text-[#1A1A1A] mb-2">
                  Request a Bulk Quote
                </h2>
                <p className="text-gray-400 text-sm mb-8">
                  Fill in your requirements and we'll send you a customized
                  pricing proposal.
                </p>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-[#2D5016]/10 rounded-full flex items-center justify-center mx-auto mb-5">
                      <svg
                        className="w-10 h-10 text-[#2D5016]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-black text-[#2D5016] mb-3">
                      Request Submitted!
                    </h3>
                    <p className="text-gray-500 text-sm max-w-sm mx-auto">
                      Thank you for your inquiry. Our team will review your
                      requirements and get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-[#3D6B1F] font-bold text-sm hover:underline"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Row 1: Name + Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[#2D5016] text-xs font-bold uppercase tracking-wide mb-2">
                          Name <span className="text-[#3D6B1F]">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Your full name"
                          className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#2D5016] focus:ring-1 focus:ring-[#2D5016] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[#2D5016] text-xs font-bold uppercase tracking-wide mb-2">
                          Phone Number <span className="text-[#3D6B1F]">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#2D5016] focus:ring-1 focus:ring-[#2D5016] transition-colors"
                        />
                      </div>
                    </div>

                    {/* Row 2: Email + Business Type */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[#2D5016] text-xs font-bold uppercase tracking-wide mb-2">
                          Email Address <span className="text-[#3D6B1F]">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="your@business.com"
                          className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#2D5016] focus:ring-1 focus:ring-[#2D5016] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[#2D5016] text-xs font-bold uppercase tracking-wide mb-2">
                          Business Type <span className="text-[#3D6B1F]">*</span>
                        </label>
                        <select
                          name="businessType"
                          value={formData.businessType}
                          onChange={handleChange}
                          required
                          className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-[#2D5016] focus:ring-1 focus:ring-[#2D5016] transition-colors bg-white appearance-none cursor-pointer"
                        >
                          {businessTypes.map((type) => (
                            <option
                              key={type}
                              value={type === "Select Business Type" ? "" : type}
                              disabled={type === "Select Business Type"}
                            >
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Row 3: Quantity + Delivery Location */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[#2D5016] text-xs font-bold uppercase tracking-wide mb-2">
                          Quantity Required (Tons/Units){" "}
                          <span className="text-[#3D6B1F]">*</span>
                        </label>
                        <input
                          type="text"
                          name="quantity"
                          value={formData.quantity}
                          onChange={handleChange}
                          required
                          placeholder="e.g. 5 Tons / 1000 pieces"
                          className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#2D5016] focus:ring-1 focus:ring-[#2D5016] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[#2D5016] text-xs font-bold uppercase tracking-wide mb-2">
                          Delivery Location{" "}
                          <span className="text-[#3D6B1F]">*</span>
                        </label>
                        <input
                          type="text"
                          name="deliveryLocation"
                          value={formData.deliveryLocation}
                          onChange={handleChange}
                          required
                          placeholder="City, State"
                          className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#2D5016] focus:ring-1 focus:ring-[#2D5016] transition-colors"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-[#2D5016] text-xs font-bold uppercase tracking-wide mb-2">
                        Message / Special Instructions
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Tell us about your specific requirements, preferred coconut variety, delivery frequency, or any other details..."
                        className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#2D5016] focus:ring-1 focus:ring-[#2D5016] transition-colors resize-none"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="w-full bg-[#2D5016] text-white py-4 rounded-sm font-black text-sm uppercase tracking-widest hover:bg-[#1E3A0F] transition-colors duration-200 flex items-center justify-center gap-2 shadow-lg shadow-green-900/20"
                    >
                      Submit Request
                      <ArrowRight size={16} />
                    </button>

                    <p className="text-gray-400 text-xs text-center">
                      We respect your privacy. Your information will only be
                      used to respond to your inquiry.
                    </p>
                  </form>
                )}
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="h-64 bg-[#2D5016]/5 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin size={40} className="text-[#2D5016] mx-auto mb-3 opacity-30" />
            <p className="text-[#2D5016] font-bold text-sm opacity-40 uppercase tracking-widest">
              Tamil Nadu, India
            </p>
          </div>
        </div>
        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(#2D5016 1px, transparent 1px), linear-gradient(90deg, #2D5016 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </section>
    </>
  );
}
