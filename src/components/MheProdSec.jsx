import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { prodDetails } from "../Data/Mhe";

const MheProdSec = () => {
  const scrollContainerRef = useRef(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 360;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Heading Section + Desktop Scroll Arrows */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-4">
          <div className="text-center sm:text-left">
            <span className="inline-block text-xs sm:text-sm font-bold text-[#00296b] uppercase tracking-widest border-b-2 border-amber-400 pb-1">
              Our Products
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3">
              Material <span className="text-amber-500">Handling</span>{" "}
              Solutions
            </h2>
          </div>

          {/* Left/Right Navigation Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll Left"
              className="p-2.5 rounded-full border border-slate-200 bg-white text-[#00296b] hover:bg-[#00296b] hover:text-white shadow-sm transition-colors duration-200 cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll Right"
              className="p-2.5 rounded-full border border-slate-200 bg-white text-[#00296b] hover:bg-[#00296b] hover:text-white shadow-sm transition-colors duration-200 cursor-pointer"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        {/* Chrome/Safari साठी scrollbar लपवण्याची स्टाईल */}
        <style>{`
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
        `}</style>

        {/* Horizontal Scrollable Container */}
        <div
          ref={scrollContainerRef}
          className="hide-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pt-3 pb-10 px-1 scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {prodDetails.map((item, idx) => (
            <Link
              key={item.slug || idx}
              to={`/products/${item.slug}`}
              onClick={scrollToTop}
              className="group relative shrink-0 w-[85%] sm:w-[46%] lg:w-[31.5%] snap-start bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-slate-100 pb-10 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_30px_rgba(0,0,0,0.12)] flex flex-col justify-between"
            >
              <div>
                {/* Product Image */}
                <div className="w-full h-60 sm:h-64 overflow-hidden rounded-t-xl bg-slate-50 flex items-center justify-center p-2">
                  <img
                    src={item.images?.length > 0 ? item.images[0] : item.image}
                    alt={item.title}
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Product Title */}
                <div className="px-4 pt-6 text-center">
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 group-hover:text-[#00296b] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                </div>
              </div>

              {/* Bottom Center Floating + Button */}
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full bg-[#00296b] group-hover:bg-amber-500 text-white group-hover:text-[#00296b] flex items-center justify-center gap-1.5 shadow-md border-4 border-white transition-all duration-300 group-hover:scale-105 whitespace-nowrap">
                <span className="text-xs sm:text-sm font-bold">Know More</span>
                <Plus size={16} strokeWidth={3} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MheProdSec;
