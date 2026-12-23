import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Menu as MenuIcon,
  X,
  ChevronDown,
  Mail,
  Phone,
  Home,
  Package,
  Building2,
  Info,
  MessageSquare,
} from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";

const MobileMenu = ({ materialHandlingItems, infraItems, scrollToTop }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState(null); // 'mhe' | 'infra' | null

  const closeMobileMenu = () => {
    setIsOpen(false);
    setMobileSubmenu(null);
    scrollToTop();
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* ==================== MOBILE HAMBURGER BUTTON ==================== */}
      <div className="md:hidden flex items-center">
        <button
          onClick={() => setIsOpen(true)}
          className="p-2.5 rounded-xl bg-[#00296b] text-amber-400 hover:bg-[#001d4a] shadow-sm transition cursor-pointer"
          aria-label="Open Menu"
        >
          <MenuIcon size={24} />
        </button>
      </div>

      {/* ==================== MOBILE RIGHT SIDE DRAWER ==================== */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-[#001233]/60 backdrop-blur-xs"
          />

          {/* Right Slide-in Panel (Compact Width & No Extra Gap) */}
          <div className="relative w-[74%] max-w-73 h-full bg-white shadow-2xl flex flex-col overflow-y-auto z-10">
            {/* Branded Navy Header */}
            <div className="bg-linear-to-r from-[#001d4a] to-[#00296b] text-white px-4 py-4 border-b-4 border-amber-500 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src="/images/logo.jpg"
                  alt="Shri Vyankatesh Logo"
                  className="w-10 h-10 rounded-full object-cover bg-white shrink-0 shadow-xs"
                />
                <div className="min-w-0">
                  <h2 className="text-sm font-black tracking-wide leading-tight truncate">
                    SHRI VYANKATESH
                  </h2>
                  <p className="text-[9px] font-bold tracking-wider uppercase text-amber-400 mt-0.5 truncate">
                    Engineering & Infra
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close Menu"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-amber-500 hover:text-[#00296b] flex items-center justify-center transition cursor-pointer shrink-0"
              >
                <X size={18} strokeWidth={2.5} />
              </button>
            </div>

            {/* Navigation Menu List (Without Borders) */}
            <nav className="p-3 space-y-1">
              <Link
                to="/home"
                onClick={closeMobileMenu}
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-800 font-bold text-sm hover:bg-slate-100 hover:text-[#00296b] transition"
              >
                <Home size={17} className="text-amber-500 shrink-0" />
                <span>Home</span>
              </Link>

              {/* Material Handling Accordion */}
              <div className="rounded-xl overflow-hidden">
                <button
                  onClick={() =>
                    setMobileSubmenu(mobileSubmenu === "mhe" ? null : "mhe")
                  }
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-sm transition cursor-pointer ${
                    mobileSubmenu === "mhe"
                      ? "bg-amber-50 text-[#00296b]"
                      : "text-slate-800 hover:bg-slate-100 hover:text-[#00296b]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Package size={17} className="text-amber-500 shrink-0" />
                    <span>Products (MHE)</span>
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-[#00296b] transition-transform duration-200 shrink-0 ${
                      mobileSubmenu === "mhe" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {mobileSubmenu === "mhe" && (
                  <div className="px-2 pb-2 pt-1 space-y-0.5">
                    {materialHandlingItems.map((item, idx) => (
                      <Link
                        key={idx}
                        to={item.path}
                        onClick={closeMobileMenu}
                        className="block px-4 py-1.5 rounded-lg text-[13px] font-semibold text-slate-600 hover:bg-slate-100 hover:text-[#00296b] transition"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Construction & Infra Accordion */}
              <div className="rounded-xl overflow-hidden">
                <button
                  onClick={() =>
                    setMobileSubmenu(mobileSubmenu === "infra" ? null : "infra")
                  }
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-sm transition cursor-pointer ${
                    mobileSubmenu === "infra"
                      ? "bg-amber-50 text-[#00296b]"
                      : "text-slate-800 hover:bg-slate-100 hover:text-[#00296b]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Building2 size={17} className="text-amber-500 shrink-0" />
                    <span>Services (Infra)</span>
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-[#00296b] transition-transform duration-200 shrink-0 ${
                      mobileSubmenu === "infra" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {mobileSubmenu === "infra" && (
                  <div className="px-2 pb-2 pt-1 space-y-0.5">
                    {infraItems.map((item, idx) => (
                      <Link
                        key={idx}
                        to={item.path}
                        onClick={closeMobileMenu}
                        className="block px-4 py-1.5 rounded-lg text-[13px] font-semibold text-slate-600 hover:bg-slate-100 hover:text-[#00296b] transition"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/about"
                onClick={closeMobileMenu}
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-800 font-bold text-sm hover:bg-slate-100 hover:text-[#00296b] transition"
              >
                <Info size={17} className="text-amber-500 shrink-0" />
                <span>About Us</span>
              </Link>

              <Link
                to="/contact"
                onClick={closeMobileMenu}
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-800 font-bold text-sm hover:bg-slate-100 hover:text-[#00296b] transition"
              >
                <MessageSquare size={17} className="text-amber-500 shrink-0" />
                <span>Contact Us</span>
              </Link>
            </nav>

            {/* Quick Connect Section (Top Border, No BG, Bigger Text) */}
            <div className="px-4 pb-6 mt-2">
              <div className="border-t border-slate-200 pt-4 space-y-3 text-slate-800">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#00296b]">
                  Quick Connect
                </p>

                <a
                  href="mailto:sales@svenginfra.com"
                  className="flex items-center gap-3 text-l font-semibold text-slate-700 hover:text-[#00296b] transition break-all"
                >
                  <Mail size={17} className="text-amber-500 shrink-0" />
                  <span>sales@svenginfra.com</span>
                </a>

                <div className="flex flex-col space-y-2 pt-1">
                  <a
                    href="tel:+918530042091"
                    className="flex items-center gap-3 text-[15px] font-bold text-[#00296b] hover:text-amber-600 transition"
                  >
                    <Phone size={17} className="text-amber-500 shrink-0" />
                    <span>+91 85300 42091</span>
                  </a>
                  <a
                    href="tel:+917038602999"
                    className="flex items-center gap-3 text-[15px] font-bold text-[#00296b] hover:text-amber-600 transition"
                  >
                    <Phone size={17} className="text-amber-500 shrink-0" />
                    <span>+91 70386 02999</span>
                  </a>
                </div>

                {/* Social Icons */}
                <div className="flex items-center gap-2.5 pt-2">
                  <a
                    href="https://www.facebook.com/profile.php?id=61597725760531"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-9 h-9 rounded-lg border border-slate-200 text-[#00296b] hover:bg-[#00296b] hover:text-white hover:border-[#00296b] flex items-center justify-center transition"
                  >
                    <FaFacebookF size={15} />
                  </a>
                  <a
                    href="https://www.instagram.com/svenginfra_official/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-9 h-9 rounded-lg border border-slate-200 text-[#00296b] hover:bg-[#00296b] hover:text-white hover:border-[#00296b] flex items-center justify-center transition"
                  >
                    <FaInstagram size={15} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/shri-vyankatesh-engg-and-infra-solutions/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-9 h-9 rounded-lg border border-slate-200 text-[#00296b] hover:bg-[#00296b] hover:text-white hover:border-[#00296b] flex items-center justify-center transition"
                  >
                    <FaLinkedinIn size={15} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileMenu;
