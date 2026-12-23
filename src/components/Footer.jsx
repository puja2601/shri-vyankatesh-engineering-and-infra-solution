import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowUp, MessageCircle } from "lucide-react";
import { FaMailBulk, FaMailchimp, FaPhone } from "react-icons/fa";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa6";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#071326] text-slate-300 pt-16 pb-6 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-5">
          {/* Column 1: Logo & About */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/home"
              onClick={scrollToTop}
              className="inline-flex items-center gap-3"
            >
              <div className="w-11 h-11 rounded-full bg-amber-500 flex items-center justify-center font-black text-[#071326] text-xl shadow-md overflow-hidden">
                <img
                  src="/images/logo.jpg"
                  alt="Shri Vyankatesh Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h2 className="text-xl font-black text-white leading-tight tracking-wide">
                  SHRI VYANKATESH
                </h2>
                <p className="text-[11px] font-semibold text-amber-400 tracking-[0.18em] uppercase">
                  Engg & Infra Solutions
                </p>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Shri Vyankatesh Engineering & Infra Solutions is a trusted
              manufacturer of heavy-duty material handling equipment, precision
              MS fabrication, and turnkey industrial infrastructure across
              India.
            </p>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.facebook.com/profile.php?id=61597725760531"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-amber-500 hover:border-amber-500 hover:text-[#071326] transition"
              >
                <span className="text-xs font-bold">
                  <FaFacebook size={30} />
                </span>
              </a>
              <a
                href="https://www.instagram.com/svenginfra_official/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-amber-500 hover:border-amber-500 hover:text-[#071326] transition"
              >
                <span className="text-xs font-bold">
                  <FaInstagram size={30} />
                </span>
              </a>
              <a
                href="https://www.linkedin.com/in/shri-vyankatesh-engg-and-infra-solutions/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-amber-500 hover:border-amber-500 hover:text-[#071326] transition"
              >
                <span className="text-xs font-bold">
                  <FaLinkedin size={30} />
                </span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-base font-bold text-white mb-2">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              {[
                { name: "Home", path: "/home" },
                { name: "About Us", path: "/about" },
                { name: "Products", path: "/prodinfo" },
                { name: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    onClick={scrollToTop}
                    to={link.path}
                    className="text-slate-400 hover:text-amber-400 transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-bold text-white mb-5">Contact Us</h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center shrink-0">
                  <FaPhone className="text-amber-400" size={16} />
                </div>
                <a
                  href="tel:+918530042091"
                  className="text-slate-300 hover:text-amber-400 transition"
                >
                  +91 85300 42091
                </a>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center shrink-0">
                  <FaPhone className="text-amber-400" size={16} />
                </div>
                <a
                  href="tel:+917038602999"
                  className="text-slate-300 hover:text-amber-400 transition"
                >
                  +91 70386 02999
                </a>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center shrink-0">
                  <Mail className="text-amber-400" size={16} />
                </div>
                <a
                  href="mailto:sales@svenginfra.com"
                  className="text-slate-300 hover:text-amber-400 transition break-all"
                >
                  sales@svenginfra.com
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Address */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-bold text-white mb-2">Address</h3>
            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="text-amber-400" size={16} />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Office</h4>
                  <p className="text-slate-400 leading-relaxed">
                    Flat No. 502, Ram Janaki Heights, Vidyanagar, Chhatrapati
                    Sambhajinagar - 431001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="text-amber-400" size={16} />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">
                    Manufacturing Unit
                  </h4>
                  <p className="text-slate-400 leading-relaxed">
                    Gate No. 53, Beside Libheor Chowk, Near DM Infra, Shendra
                    MIDC, Chh. Sambhajinagar - 431154
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-slate-800 pt-4 text-center text-xs sm:text-sm text-slate-400">
          © 2026{" "}
          <span className="text-amber-400 font-semibold">
            Shri Vyankatesh Engineering & Infra Solutions
          </span>
          . All Rights Reserved.
        </div>
      </div>

      {/* Floating WhatsApp Button (Right Side) */}
      <a
        href="https://wa.me/918530042091"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Inquiry"
        className="fixed bottom-20 right-5 z-40 w-12 h-12 rounded-full bg-green-500 hover:bg-green-400 text-white flex items-center justify-center shadow-lg transition hover:scale-110"
      >
        <FaWhatsapp size={35} />
      </a>

      {/* Go Back Top Button (Bottom Right) */}
      <button
        onClick={scrollToTop}
        aria-label="Go Back Top"
        className="fixed bottom-5 right-5 z-40 w-10 h-10 rounded-full bg-amber-500 hover:bg-amber-400 text-[#071326] flex items-center justify-center shadow-lg transition hover:scale-110"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
};

export default Footer;
