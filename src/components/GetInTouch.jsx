import React, { useState } from "react";
import { Phone, Mail, Send, MessageCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

const GetInTouch = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `*New Enquiry - Shri Vyankatesh Engineering & Infra Solutions*\n\n*Name:* ${formData.name}\n*Company:* ${formData.company || "N/A"}\n*Phone:* ${formData.phone}\n*Email:* ${formData.email}\n*Message:* ${formData.message}`;
    const whatsappUrl = `https://wa.me/918530042091?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="bg-slate-50 py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="inline-block text-xs sm:text-sm font-extrabold text-[#00296b] uppercase tracking-widest border-b-2 border-amber-500 pb-1">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-4 leading-tight">
              We can Discuss Your{" "}
              <span className="text-[#00296b]">Material Handling</span> &{" "}
              <span className="text-amber-500">Infra Requirements</span>
            </h2>
          </div>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Get in touch with our engineering team for customized material
            handling equipment, industrial sheds, PEB structures, technical
            consultation, and reliable solutions tailored to your plant needs.
          </p>

          <div className="flex flex-col space-y-5 pt-2">
            <div className="flex items-start gap-4 group">
              <span className="w-12 h-12 rounded-full bg-[#00296b] group-hover:bg-amber-500 text-white group-hover:text-[#00296b] flex items-center justify-center shadow-md transition-colors shrink-0">
                <Phone size={20} />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                  Call Us On
                </p>
                <div className="flex flex-col space-y-1">
                  <a
                    href="tel:+918530042091"
                    className="text-base sm:text-lg font-extrabold text-slate-900 hover:text-[#00296b] transition-colors"
                  >
                    +91 85300 42091
                  </a>
                  <a
                    href="tel:+917038602999"
                    className="text-base sm:text-lg font-extrabold text-slate-900 hover:text-[#00296b] transition-colors"
                  >
                    +91 70386 02999
                  </a>
                </div>
              </div>
            </div>

            <a
              href="mailto:sales@svenginfra.com"
              className="flex items-center gap-4 group"
            >
              <span className="w-12 h-12 rounded-full bg-[#00296b] group-hover:bg-amber-500 text-white group-hover:text-[#00296b] flex items-center justify-center shadow-md transition-colors shrink-0">
                <Mail size={20} />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Email Us
                </p>
                <p className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#00296b] transition-colors break-all">
                  sales@svenginfra.com
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 sm:p-8 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-slate-200/80 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#00296b] focus:ring-2 focus:ring-[#00296b]/15 outline-none text-sm transition"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Company Name
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your company name"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#00296b] focus:ring-2 focus:ring-[#00296b]/15 outline-none text-sm transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Phone <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#00296b] focus:ring-2 focus:ring-[#00296b]/15 outline-none text-sm transition"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#00296b] focus:ring-2 focus:ring-[#00296b]/15 outline-none text-sm transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                name="message"
                required
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your requirement (product, capacity, shed size, etc.)"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#00296b] focus:ring-2 focus:ring-[#00296b]/15 outline-none text-sm transition resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#00296b] hover:bg-amber-500 text-white hover:text-[#00296b] font-black text-sm sm:text-base transition-all duration-200 shadow-md cursor-pointer"
            >
              <FaWhatsapp size={25} />
              <span>Send Message on WhatsApp</span>
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
