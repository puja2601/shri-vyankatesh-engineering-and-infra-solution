import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Settings,
  Factory,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { prodDetails } from "../Data/Mhe";
import Quotation from "../components/Quotation";

const SectionHeading = ({ title }) => (
  <div className="mb-5 mt-10 first:mt-0 border-b border-slate-200 pb-2.5 flex items-center gap-3">
    <span className="w-1.5 h-7 rounded-full bg-amber-500 shrink-0" />
    <h2 className="text-xl sm:text-2xl font-extrabold text-[#00296b] tracking-tight">
      {title}
    </h2>
  </div>
);

const MheProducts = () => {
  const { slug } = useParams();
  const [openFaq, setOpenFaq] = useState(0);
  const [currentImg, setCurrentImg] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);

  const product =
    prodDetails.find((item) => item.slug === slug) || prodDetails[0];

  const images =
    product?.images?.length > 0 ? product.images : [product?.image];

  const prevImage = () => {
    setCurrentImg((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentImg((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (diff > 50) {
      nextImage(); // डावीकडे स्वाइप -> पुढचा फोटो
    } else if (diff < -50) {
      prevImage(); // उजवीकडे स्वाइप -> मागचा फोटो
    }
    setTouchStartX(null);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setOpenFaq(0);
    setCurrentImg(0);
  }, [slug]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl font-bold text-slate-800 mb-3">
          Product Not Found
        </h2>
        <Link
          to="/"
          className="px-6 py-2.5 bg-[#00296b] text-white rounded-lg font-semibold hover:bg-amber-500 hover:text-[#00296b] transition"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50/70 min-h-screen pb-20">
      {/* Top Breadcrumb / Hero Strip */}
      <div className="relative bg-[url('/images/bghline.jpg')] bg-cover bg-center bg-no-repeat text-white pt-24 pb-12 px-4 sm:px-6 lg:px-8 border-b-4 border-amber-500">
        <div className="relative max-w-7xl mx-auto z-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            {product.title}
          </h1>
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* ==================== LEFT MAIN COLUMN (8 cols) ==================== */}
          <div className="lg:col-span-8">
            {/* Full-Width Product Image Slider (Buttons + Mobile Touch Swipe) */}
            <div className="bg-white p-1.5 sm:p-2.5 rounded-2xl shadow-sm border border-slate-200/80 mb-8">
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative w-full h-95 sm:h-105 md:h-120 overflow-hidden rounded-xl bg-slate-50 flex items-center justify-center p-1 sm:p-4 select-none"
              >
                <img
                  src={images[currentImg]}
                  alt={`${product.title} ${currentImg + 1}`}
                  draggable={false}
                  className="w-full h-full object-contain transition-all duration-500"
                />

                {images.length > 1 && (
                  <>
                    {/* Previous Button */}
                    <button
                      onClick={prevImage}
                      aria-label="Previous Image"
                      className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-[#00296b] text-[#00296b] hover:text-white flex items-center justify-center shadow-md transition cursor-pointer"
                    >
                      <ChevronLeft size={20} />
                    </button>

                    {/* Next Button */}
                    <button
                      onClick={nextImage}
                      aria-label="Next Image"
                      className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-[#00296b] text-[#00296b] hover:text-white flex items-center justify-center shadow-md transition cursor-pointer"
                    >
                      <ChevronRight size={20} />
                    </button>

                    {/* Image Counter Badge */}
                    <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/60 text-white text-xs font-semibold backdrop-blur-xs">
                      {currentImg + 1} / {images.length}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Section 1: Key Features */}
            {product.keyFeatures && (
              <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xs border border-slate-200/70 mb-6">
                <SectionHeading title={`Key Features of ${product.title}`} />
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {product.keyFeatures.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 text-slate-700 text-sm sm:text-base"
                    >
                      <CheckCircle2
                        size={18}
                        className="text-amber-500 shrink-0 mt-0.5"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Section 2: Overview */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xs border border-slate-200/70 mb-6">
              <SectionHeading
                title={
                  product.heroSubtitle ||
                  `${product.title} – Safe, Efficient & Reliable Solutions`
                }
              />
              <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
                <p>{product.overview}</p>
                <p>{product.aboutText}</p>
              </div>
            </div>

            {/* Section 3: Safety Features */}
            {product.safetyFeatures && (
              <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xs border border-slate-200/70 mb-6">
                <SectionHeading title="Safety Features" />
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {product.safetyFeatures.map((safe, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-3 rounded-xl bg-emerald-50/60 border border-emerald-100 text-slate-700 text-sm sm:text-base"
                    >
                      <ShieldCheck
                        size={18}
                        className="text-emerald-600 shrink-0 mt-0.5"
                      />
                      <span>{safe}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Section 4: Benefits */}
            {product.benefits && (
              <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xs border border-slate-200/70 mb-6">
                <SectionHeading title="Operational Benefits" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.benefits.map((b, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-amber-400 transition-colors"
                    >
                      <h3 className="font-bold text-[#00296b] mb-1.5 text-base">
                        {b.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {b.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Section 5: Applications & Customization */}
            {(product.applications || product.customization) && (
              <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xs border border-slate-200/70 mb-6 space-y-8">
                {product.applications && (
                  <div>
                    <SectionHeading title="Applications Across Industries" />
                    <div className="flex flex-wrap gap-2.5">
                      {product.applications.map((app, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-slate-100 text-[#00296b] text-xs sm:text-sm font-semibold border border-slate-200"
                        >
                          <Factory size={14} className="text-amber-500" />
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {product.customization && (
                  <div>
                    <SectionHeading title="Customization Options" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {product.customization.map((cust, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2.5 text-sm text-slate-700 font-medium bg-slate-50 px-3.5 py-2.5 rounded-lg border border-slate-100"
                        >
                          <Settings
                            size={16}
                            className="text-[#00296b] shrink-0"
                          />
                          <span>{cust}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Section 6: FAQs */}
            {product.faqs && (
              <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xs border border-slate-200/70">
                <SectionHeading title="Frequently Asked Questions (FAQs)" />
                <div className="space-y-3">
                  {product.faqs.map((faq, idx) => (
                    <div
                      key={idx}
                      className={`border rounded-xl overflow-hidden transition-colors ${
                        openFaq === idx
                          ? "border-[#00296b]/40 bg-slate-50/50"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <button
                        onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                        className="w-full flex items-center justify-between p-4 text-left font-bold text-[#00296b] hover:bg-slate-50 transition cursor-pointer"
                      >
                        <span className="pr-4">{faq.q}</span>
                        <span className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-[#00296b]">
                          {openFaq === idx ? (
                            <ChevronUp size={16} />
                          ) : (
                            <ChevronDown size={16} />
                          )}
                        </span>
                      </button>
                      {openFaq === idx && (
                        <div className="px-4 pb-4 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ==================== RIGHT SIDEBAR (4 cols) ==================== */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Sidebar Box 1: Other Models / Products List */}
            {prodDetails && prodDetails.length > 1 && (
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80">
                <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-100">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <h3 className="text-lg font-extrabold text-[#00296b]">
                    Other Models
                  </h3>
                </div>

                <div className="space-y-2 max-h-105 overflow-y-auto pr-1">
                  {prodDetails
                    .filter((item) => item.slug !== product.slug)
                    .map((otherItem, idx) => (
                      <Link
                        key={otherItem.slug || idx}
                        to={`/products/${otherItem.slug}`}
                        className="group flex items-center justify-between px-4 py-3 rounded-xl bg-slate-50 hover:bg-[#00296b] border border-slate-100 hover:border-[#00296b] transition-all duration-200"
                      >
                        <span className="text-sm font-bold text-slate-700 group-hover:text-white transition-colors">
                          {otherItem.title}
                        </span>
                        <ChevronRight
                          size={16}
                          className="text-amber-500 group-hover:translate-x-1 transition-transform shrink-0"
                        />
                      </Link>
                    ))}
                </div>
              </div>
            )}

            {/* Sidebar Box 2: Contact Us Card (Dark Navy Premium Card) */}
            <Quotation productName={product.title} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MheProducts;
