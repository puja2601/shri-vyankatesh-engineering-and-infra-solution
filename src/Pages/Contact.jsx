import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ChevronRight, Clock } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // आवश्यक फील्ड्स तपासण्यासाठी
  const validateForm = () => {
    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.message.trim()
    ) {
      alert("Please fill in Name, Phone, and Message fields.");
      return false;
    }
    return true;
  };

  // WhatsApp वर पाठवण्यासाठी
  const handleWhatsApp = () => {
    if (!validateForm()) return;
    const text = `*New Quotation Request - Shri Vyankatesh Engineering & Infra Solutions*\n\n*Name:* ${formData.name}\n*Company:* ${formData.company || "N/A"}\n*Phone:* ${formData.phone}\n*Email:* ${formData.email || "N/A"}\n*Message:* ${formData.message}`;
    const whatsappUrl = `https://wa.me/918530042091?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  // Email वर पाठवण्यासाठी
  const handleEmail = () => {
    if (!validateForm()) return;
    const subject = `New Quotation Request from ${formData.name}${formData.company ? ` (${formData.company})` : ""}`;
    const body = `New Quotation Request - Shri Vyankatesh Engineering & Infra Solutions\n\nName: ${formData.name}\nCompany: ${formData.company || "N/A"}\nPhone: ${formData.phone}\nEmail: ${formData.email || "N/A"}\nMessage: ${formData.message}`;
    window.location.href = `mailto:sales@svenginfra.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="bg-slate-50/70 min-h-screen pb-20">
      {/* Top Banner */}
      <div className="relative bg-[url('/images/bghline.jpg')] bg-cover bg-center bg-no-repeat text-white pt-24 pb-12 px-4 sm:px-6 lg:px-8 border-b-4 border-amber-500">
        <div className="relative max-w-7xl mx-auto z-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            Contact Us
          </h1>
        </div>
      </div>

      {/* Main 2-Column Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Contact Info */}
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-black text-[#00296b] mb-6 border-b-2 border-amber-500 pb-2.5 inline-block">
              Contact Info
            </h2>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 divide-y divide-slate-100">
              {/* Phone */}
              <div className="p-5 flex items-start gap-4">
                <span className="w-10 h-10 rounded-xl bg-amber-50 text-[#00296b] flex items-center justify-center shrink-0">
                  <Phone size={20} className="text-amber-500" />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-[#00296b] mb-1">
                    Phone / WhatsApp
                  </h3>
                  <a
                    href="tel:+918530042091"
                    className="text-sm sm:text-base font-semibold text-slate-700 hover:text-[#00296b] transition"
                  >
                    +91 8530042091
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="p-5 flex items-start gap-4">
                <span className="w-10 h-10 rounded-xl bg-amber-50 text-[#00296b] flex items-center justify-center shrink-0">
                  <Mail size={20} className="text-amber-500" />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-[#00296b] mb-1">
                    Sales & Enquiries
                  </h3>
                  <a
                    href="mailto:sales@svenginfra.com"
                    className="text-sm sm:text-base font-semibold text-slate-700 hover:text-[#00296b] transition break-all"
                  >
                    sales@svenginfra.com
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="p-5 flex items-start gap-4">
                <span className="w-10 h-10 rounded-xl bg-amber-50 text-[#00296b] flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-amber-500" />
                </span>
                <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                  <div>
                    <p className="font-extrabold text-[#00296b]">
                      Office Location:
                    </p>
                    <p>
                      Flat No. 502, Ram Janaki Heights, Vidyanagar, Chhatrapati
                      Sambhajinagar - 431001
                    </p>
                  </div>
                  <div>
                    <p className="font-extrabold text-[#00296b]">
                      Manufacturing Unit:
                    </p>
                    <p>
                      Gate No. 53, Beside Libheor Chowk, Near DM Infra, Shendra
                      MIDC, Chh. Sambhajinagar - 431154
                    </p>
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="p-5 flex items-start gap-4">
                <span className="w-10 h-10 rounded-xl bg-amber-50 text-[#00296b] flex items-center justify-center shrink-0">
                  <Clock size={20} className="text-amber-500" />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-[#00296b] mb-1">
                    Working Hours
                  </h3>
                  <p className="text-sm text-slate-600">
                    Monday – Saturday: 9:30 AM – 6:30 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Get A Quote Form */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-black text-[#00296b] mb-6 border-b-2 border-amber-500 pb-2.5 inline-block">
              Get A Quote
            </h2>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200/80 space-y-4"
            >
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
                  placeholder="Enter your full name"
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
                  placeholder="Enter your company name"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#00296b] focus:ring-2 focus:ring-[#00296b]/15 outline-none text-sm transition"
                />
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
                    Email<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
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
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your product or project requirement..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#00296b] focus:ring-2 focus:ring-[#00296b]/15 outline-none text-sm transition resize-none"
                />
              </div>

              {/* Two Buttons: WhatsApp & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm sm:text-base transition shadow-md cursor-pointer"
                >
                  <FaWhatsapp size={22} />
                  <span>Send on WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleEmail}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#00296b] hover:bg-amber-500 text-white hover:text-[#00296b] font-black text-sm sm:text-base transition shadow-md cursor-pointer"
                >
                  <Mail size={20} />
                  <span>Send via Email</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
