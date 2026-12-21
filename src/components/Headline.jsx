import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, PhoneCall, CheckCircle } from "lucide-react";

const Headline = () => {
  return (
    <>
      {/* Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-2 w-full text-white">
        <div className="max-w-2xl lg:max-w-3xl">
          {/* Badge */}
          <span className="inline-flex items-center gap-1.5 p-2 rounded-full text-xs font-bold bg-amber-500/10 text-amber-200 border border-amber-500 uppercase tracking-wider mb-5">
            Fabrication, Material Handling & Construction
          </span>

          {/* Headline */}
          <h1 className="text-3xl md:text-4xl lg:text-6xl font-black tracking-tight leading-tight mb-5">
            Engineered for Strength. <br />
            <span className="text-amber-400">
              Built for Industrial Reliability.
            </span>
          </h1>

          {/* Subheading */}
          <p className="sm:text-lg md:text-xl text-white text-[16px] mb-6 leading-relaxed sm:font-medium font-bold">
            Custom Hydraulic Scissor Lifts, Goods Lifts, VRC, Dock Levelers, and
            heavy MS structural fabrication alongside turnkey industrial
            construction & infrastructure.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
            <Link
              to="/products"
              className="bg-amber-500 hover:bg-amber-400 text-[#00296b] font-extrabold px-6 py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg transition duration-200 group"
            >
              <span>Explore Products</span>
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>

            <Link
              to="/contact"
              className="bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm text-white font-extrabold px-6 py-4 rounded-xl flex items-center justify-center gap-2 transition duration-200"
            >
              <PhoneCall size={18} className="text-amber-400" />
              <span>Get a Custom Quotation</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Headline;
