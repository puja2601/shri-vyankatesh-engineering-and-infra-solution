import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { products } from "../Data/Mhe";
import { infraProducts } from "../Data/EnggConst"; // तुमच्या फाइलमधील export च्या नावानुसार बदला

const ProdSec = () => {
  const mheScrollRef = useRef(null);
  const infraScrollRef = useRef(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollContainer = (ref, direction) => {
    if (ref.current) {
      const scrollAmount = 360;
      ref.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      {/* Scrollbar hide style */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {/* ==================== BLOCK 1: MATERIAL HANDLING (MHE) ==================== */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Heading Section + Scroll Arrows */}
          <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-4">
            <div className="text-center sm:text-left">
              <span className="inline-block text-xs sm:text-sm font-bold text-[#00296b] uppercase tracking-widest border-b-2 border-amber-400 pb-1">
                Our Products
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3">
                Material Handling{" "}
                <span className="text-amber-500">Solutions</span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => scrollContainer(mheScrollRef, "left")}
                aria-label="Scroll MHE Left"
                className="p-2.5 rounded-full border border-slate-200 bg-white text-[#00296b] hover:bg-[#00296b] hover:text-white shadow-sm transition-colors duration-200 cursor-pointer"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={() => scrollContainer(mheScrollRef, "right")}
                aria-label="Scroll MHE Right"
                className="p-2.5 rounded-full border border-slate-200 bg-white text-[#00296b] hover:bg-[#00296b] hover:text-white shadow-sm transition-colors duration-200 cursor-pointer"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </div>

          {/* Horizontal Scrollable Container */}
          <div
            ref={mheScrollRef}
            className="hide-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pt-3 pb-10 px-1 scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {products.map((item, idx) => (
              <Link
                key={idx}
                to={item.link || `/products/${item.slug}`}
                onClick={scrollToTop}
                className="group relative shrink-0 w-[85%] sm:w-[46%] lg:w-[31.5%] snap-start bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-slate-100 pb-10 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_30px_rgba(0,0,0,0.12)] flex flex-col justify-between"
              >
                <div>
                  <div className="w-full h-60 sm:h-64 overflow-hidden rounded-t-xl bg-slate-100">
                    <img
                      src={
                        item.images?.length > 0 ? item.images[0] : item.image
                      }
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-4 pt-6 text-center">
                    <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 group-hover:text-[#00296b] transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full bg-[#00296b] group-hover:bg-amber-500 text-white group-hover:text-[#00296b] flex items-center justify-center gap-1.5 shadow-md border-4 border-white transition-all duration-300 group-hover:scale-105 whitespace-nowrap">
                  <span className="text-xs sm:text-sm font-bold">
                    Know More
                  </span>
                  <Plus size={16} strokeWidth={3} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== BLOCK 2: CONSTRUCTION & INFRA ==================== */}
      <section className="bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 overflow-hidden border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto">
          {/* Heading Section + Scroll Arrows */}
          <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-4">
            <div className="text-center sm:text-left">
              <span className="inline-block text-xs sm:text-sm font-bold text-[#00296b] uppercase tracking-widest border-b-2 border-amber-400 pb-1">
                Our Services
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3">
                Construction &{" "}
                <span className="text-amber-500">Infra Solutions</span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => scrollContainer(infraScrollRef, "left")}
                aria-label="Scroll Infra Left"
                className="p-2.5 rounded-full border border-slate-200 bg-white text-[#00296b] hover:bg-[#00296b] hover:text-white shadow-sm transition-colors duration-200 cursor-pointer"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={() => scrollContainer(infraScrollRef, "right")}
                aria-label="Scroll Infra Right"
                className="p-2.5 rounded-full border border-slate-200 bg-white text-[#00296b] hover:bg-[#00296b] hover:text-white shadow-sm transition-colors duration-200 cursor-pointer"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </div>

          {/* Horizontal Scrollable Container */}
          <div
            ref={infraScrollRef}
            className="hide-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pt-3 pb-10 px-1 scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {infraProducts.map((item, idx) => (
              <Link
                key={idx}
                to={item.link || `/infraproducts/${item.slug}`}
                onClick={scrollToTop}
                className="group relative shrink-0 w-[85%] sm:w-[46%] lg:w-[31.5%] snap-start bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-slate-100 pb-10 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_30px_rgba(0,0,0,0.12)] flex flex-col justify-between"
              >
                <div>
                  <div className="w-full h-60 sm:h-64 overflow-hidden rounded-t-xl bg-slate-100">
                    <img
                      src={
                        item.images?.length > 0 ? item.images[0] : item.image
                      }
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-4 pt-6 text-center">
                    <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 group-hover:text-[#00296b] transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full bg-[#00296b] group-hover:bg-amber-500 text-white group-hover:text-[#00296b] flex items-center justify-center gap-1.5 shadow-md border-4 border-white transition-all duration-300 group-hover:scale-105 whitespace-nowrap">
                  <span className="text-xs sm:text-sm font-bold">
                    Know More
                  </span>
                  <Plus size={16} strokeWidth={3} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ProdSec;
