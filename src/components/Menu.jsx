import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { PhoneCall, ChevronDown } from "lucide-react";
import MobileMenu from "./MobileMenu";

const Menu = () => {
  const [isProductOpen, setIsProductOpen] = useState(false); // Desktop dropdown state
  const dropdownRef = useRef(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Dropdown chya baher click kelyavar band karnyasathi (Desktop)
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProductOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Division 1: Material Handling Products
  const materialHandlingItems = [
    { name: "Hydraulic Scissor Lift Tables", path: "/products/scissor-lift" },
    { name: "Dock Levelers", path: "/products/dock-levelers" },
    { name: "Dock Ramps", path: "/products/dock-ramps" },
    { name: "Industrial Goods Lifts", path: "/products/goods-lifts" },
    { name: "Conveyor Systems", path: "/products/conveyor-systems" },
    { name: "Drum Lifter", path: "/products/drum-lifter" },
    { name: "Pallet Truck", path: "/products/pallet-truck" },
    { name: "Stacker", path: "/products/stacker" },
    { name: "Vertical Reciprocating Conveyor (VRC)", path: "/products/vrc" },
    {
      name: "Stainless Steel Stacker",
      path: "/products/stainless-steel-stacker",
    },
    { name: "Industrial Cranes", path: "/products/cranes" },
    { name: "Aerial Work Platform", path: "/products/aerial-work-platform" },
    {
      name: "Battery Operated Platform Truck",
      path: "/products/battery-operated-platform-truck",
    },
    { name: "Truck Loader", path: "/products/truck-loader" },
  ];

  // Division 2: Engineering & Construction
  const infraItems = [
    {
      name: "Commercial Shed, Factory Shed & Storage Shed",
      path: "/infraproducts/commercial-factory-storage-shed",
    },
    {
      name: "Industrial Shed & Warehouse",
      path: "/infraproducts/industrial-shed-warehouse",
    },
    {
      name: "Pre-Engineered Building (PEB)",
      path: "/infraproducts/pre-engineered-building-peb",
    },
    {
      name: "Industrial Mezzanine Floors",
      path: "/infraproducts/industrial-mezzanine-floors",
    },
    {
      name: "Grills & Industrial Heavy-Duty Gates",
      path: "/infraproducts/grills-industrial-heavy-duty-gates",
    },
    { name: "Civil Construction", path: "/infraproducts/civil-construction" },
  ];

  return (
    <div className="relative">
      {/* ==================== DESKTOP MENU ==================== */}
      <nav className="hidden md:flex items-center gap-8">
        <Link
          to="/home"
          onClick={scrollToTop}
          className="text-[17px] font-bold text-slate-700 hover:text-[#00296b] transition-colors"
        >
          Home
        </Link>

        <div
          className="relative py-2"
          ref={dropdownRef}
          onMouseEnter={() => setIsProductOpen(true)}
          onMouseLeave={() => setIsProductOpen(false)}
        >
          <button
            onClick={() => setIsProductOpen(!isProductOpen)}
            className="flex items-center gap-1 text-[17px] font-bold text-slate-700 hover:text-[#00296b] transition-colors cursor-pointer"
          >
            <span>Products</span>
            <ChevronDown
              size={18}
              className={`transition-transform duration-200 ${
                isProductOpen ? "rotate-180 text-amber-500" : ""
              }`}
            />
          </button>

          {isProductOpen && (
            <div className="absolute top-full -left-32 w-150 max-h-[calc(100vh-100px)] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-100 border-t-2 border-t-amber-400 p-4 z-50 grid grid-cols-2 gap-5">
              <div>
                <div className="pb-1.5 mb-1.5 text-xs font-extrabold text-amber-600 uppercase tracking-wider border-b border-slate-100">
                  Material Handling Solutions
                </div>
                <div className="space-y-0.5">
                  {materialHandlingItems.map((item, idx) => (
                    <Link
                      key={idx}
                      to={item.path}
                      onClick={() => {
                        setIsProductOpen(false);
                        scrollToTop();
                      }}
                      className="block px-2.5 py-1 rounded-lg text-[13px] font-semibold text-slate-700 hover:bg-amber-50 hover:text-[#00296b] transition-colors leading-snug"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="pb-1.5 mb-1.5 text-xs font-extrabold text-[#00296b] uppercase tracking-wider border-b border-slate-100">
                  Construction & Shed Infra
                </div>
                <div className="space-y-0.5">
                  {infraItems.map((item, idx) => (
                    <Link
                      key={idx}
                      to={item.path}
                      onClick={() => {
                        setIsProductOpen(false);
                        scrollToTop();
                      }}
                      className="block px-2.5 py-1 rounded-lg text-[13px] font-semibold text-slate-700 hover:bg-amber-50 hover:text-[#00296b] transition-colors leading-snug"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <Link
          to="/about"
          onClick={scrollToTop}
          className="text-[17px] font-bold text-slate-700 hover:text-[#00296b] transition-colors"
        >
          About
        </Link>

        <Link
          to="/contact"
          onClick={scrollToTop}
          className="text-[17px] font-bold text-slate-700 hover:text-[#00296b] transition-colors"
        >
          Contact
        </Link>

        <Link
          to="/contact"
          onClick={scrollToTop}
          className="bg-amber-300 hover:bg-amber-400 text-[#00296b] text-xs font-extrabold px-4 py-2.5 rounded-full flex items-center gap-1.5 shadow-sm transition"
        >
          <PhoneCall size={20} />
          <span>Get a Quote</span>
        </Link>
      </nav>

      {/* ==================== MOBILE MENU COMPONENT ==================== */}
      <MobileMenu
        materialHandlingItems={materialHandlingItems}
        infraItems={infraItems}
        scrollToTop={scrollToTop}
      />
    </div>
  );
};

export default Menu;
