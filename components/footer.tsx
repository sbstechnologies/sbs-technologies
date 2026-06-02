import Link from "next/link";
import {
  Mail,
  Phone,
  Smartphone,
  SmartphoneNfc,
  TabletSmartphone,
  MapPin,
} from "lucide-react";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaGithub,
} from "react-icons/fa";

export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Training", href: "#training" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Contact", href: "#contact" },
  ];

  const services = [
    "Web Development",
    "Mobile Apps",
    "AI Solutions",
    "Cloud Services",
    "Technology Training",
  ];

  return (
    <footer className="bg-[#0d0d0d] border-t border-[#D4AF37]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#D4AF37] flex items-center justify-center">
                <span className="text-black font-bold text-xl">S</span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">
                  SBS Technologies
                </h3>

                <p className="text-sm text-[#D4AF37]">
                  Innovate • Build • Scale
                </p>
              </div>
            </div>

            <p className="mt-5 text-gray-400 leading-relaxed">
              Empowering businesses and professionals through innovative
              software development, AI solutions, cloud technologies, and
              career-oriented training.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              <Link
                href="#"
                className="w-10 h-10 rounded-lg bg-[#1A1A1A] border border-[#D4AF37]/10 flex items-center justify-center text-gray-400 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition"
              >
                <FaFacebookF size={18} />
              </Link>

              <Link
                href="#"
                className="w-10 h-10 rounded-lg bg-[#1A1A1A] border border-[#D4AF37]/10 flex items-center justify-center text-gray-400 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition"
              >
                <FaLinkedinIn size={18} />
              </Link>

              <Link
                href="#"
                className="w-10 h-10 rounded-lg bg-[#1A1A1A] border border-[#D4AF37]/10 flex items-center justify-center text-gray-400 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition"
              >
                <FaInstagram size={18} />
              </Link>

              <Link
                href="#"
                className="w-10 h-10 rounded-lg bg-[#1A1A1A] border border-[#D4AF37]/10 flex items-center justify-center text-gray-400 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition"
              >
                <FaGithub size={18} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#D4AF37] transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">Services</h3>

            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service} className="text-gray-400">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Contact Information
            </h3>

            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin size={18} className="text-[#D4AF37] mt-1" />
                <span className="text-gray-400">
                  Erode, Tamil Nadu - 638004
                </span>
              </div>

              <div className="flex gap-3">
                <Mail size={18} className="text-[#D4AF37] mt-1" />
                <span className="text-gray-400">hr@sbstechnologies.in</span>
              </div>

              <div className="flex gap-3">
                <Phone size={18} className="text-[#D4AF37] mt-1" />
                <span className="text-gray-400">+91 8144065688</span>
              </div>
              <div className="flex gap-3">
                <Smartphone size={18} className="text-[#D4AF37] mt-1" />
                <span className="text-gray-400">+91 9698529560</span>
              </div>
              <div className="flex gap-3">
                <SmartphoneNfc size={18} className="text-[#D4AF37] mt-1" />
                <span className="text-gray-400">+91 9843544844</span>
              </div>
              <div className="flex gap-3">
                <TabletSmartphone size={18} className="text-[#D4AF37] mt-1" />
                <span className="text-gray-400">0424 3553661</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 pt-8 border-t border-[#D4AF37]/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} SBS Technologies. All Rights Reserved.
          </p>

          <p className="text-gray-500 text-sm">
            Designed & Developed by
            <span className="text-[#D4AF37] ml-1">SBS Technologies</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
