import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import Image from "next/image";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products & Services", href: "/products" },
  { label: "Why Choose Us", href: "/why-choose-us" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center gap-2 mb-5">
             <div className="w-10h-10 rounded-sm flex items-center justify-center overflow-hidden">
  <Image
    src="/logowbg.png" // put your image inside public folder
    alt="Logo"
    width={36}
    height={36}
    className="object-cover w-full h-full"
  />
</div>
              <span className="font-black text-base tracking-tight uppercase">
                Senthil Traders
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              A trusted name in pan-India coconut distribution. We connect
              Tamil Nadu farmers with bulk buyers across the country, ensuring
              consistent quality, reliable supply, and competitive pricing for
              every B2B partner.
            </p>
            <div className="mt-6 flex gap-3">
              <div className="w-8 h-1 bg-[#2D5016] rounded-full" />
              <div className="w-4 h-1 bg-[#3D6B1F] rounded-full" />
              <div className="w-2 h-1 bg-[#3D6B1F]/50 rounded-full" />
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-bold text-base uppercase tracking-widest text-[#A8D878] mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-[#A8D878] transition-colors duration-200 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-[#3D6B1F] rounded-full flex-shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="font-bold text-base uppercase tracking-widest text-[#A8D878] mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-[#3D6B1F] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-wide mb-0.5">
                    Phone
                  </p>
                  <a
                    href="tel:+919566759518"
                    className="text-white text-sm hover:text-[#A8D878] transition-colors"
                  >
                    +91 9566759518
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-[#3D6B1F] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-wide mb-0.5">
                    Email
                  </p>
                  <a
                    href="mailto:senthilmagadevn@gmail.com"
                    className="text-white text-sm hover:text-[#A8D878] transition-colors break-all"
                  >
                    senthilmagadevn@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#3D6B1F] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-wide mb-0.5">
                    Location
                  </p>
                  <p className="text-white text-sm">Tamil Nadu, India</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Senthil Traders. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Bulk Coconut Supply · Tamil Nadu, India
          </p>
        </div>
      </div>
    </footer>
  );
}
