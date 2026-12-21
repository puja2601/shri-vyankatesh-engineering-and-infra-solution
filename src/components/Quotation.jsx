import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, ArrowRight, MessageCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

const Quotation = ({ productName }) => {
  const whatsappNumber = "918530042091";
  const message = productName
    ? `Hello Shri Vyankatesh Engineering & Infra Solutions, I would like to request a quotation for *${productName}*.`
    : `Hello Shri Vyankatesh Engineering & Infra Solutions, I would like to request a quotation.`;

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="bg-[#00296b] text-white p-6 rounded-2xl shadow-lg border-t-4 border-amber-500">
      <h3 className="text-xl font-black mb-1">Need a Quotation?</h3>
      <p className="text-xs sm:text-sm text-slate-300 mb-6">
        Get in touch with our team for custom specs and pricing.
      </p>

      <div className="space-y-3.5 mb-6">
        <a
          href="tel:+918530042091"
          className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm transition"
        >
          <Phone size={28} className="text-amber-400 shrink-0" />
          <span>+91 8530042091</span>
        </a>
        <a
          href="mailto:sales@svenginfra.com"
          className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm transition break-all"
        >
          <Mail size={28} className="text-amber-400 shrink-0" />
          <span>sales@svenginfra.com</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm transition break-all"
        >
          <FaWhatsapp size={28} className="text-amber-400 shrink-0" />
          <span>WhatsApp Quotation</span>
        </a>

        <Link
          to="/contact"
          className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#00296b] font-black text-sm sm:text-base transition shadow-md"
        >
          <span>Enquiry Now</span>
          <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
};

export default Quotation;
