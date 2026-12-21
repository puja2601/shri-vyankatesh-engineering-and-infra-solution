import React from "react";
import {
  ShieldCheck,
  Clock,
  Award,
  Wrench,
  Users,
  Settings,
} from "lucide-react";

const Strength = () => {
  const strengths = [
    {
      icon: <ShieldCheck size={28} />,
      title: "Uncompromised Quality",
      desc: "Heavy-duty MS/SS fabrication, ISI-certified raw materials, and strict load testing at every stage.",
    },
    {
      icon: <Settings size={28} />,
      title: "Custom-Built Solutions",
      desc: "Tailor-made scissor lifts, VRC lifts, cranes, and industrial sheds designed for your exact factory layout.",
    },
    {
      icon: <Wrench size={28} />,
      title: "End-to-End Execution",
      desc: "From CAD design and manufacturing to on-site installation, commissioning, and AMC support.",
    },
    {
      icon: <Users size={28} />,
      title: "Skilled Technical Team",
      desc: "Experienced engineers, certified welders, and dedicated installation staff for safe industrial execution.",
    },
  ];

  const stats = [
    {
      number: "20+",
      label: "MHE & Infra Solutions",
    },
    {
      number: "100%",
      label: "Load & Safety Tested",
    },
    {
      number: "On-Time",
      label: "Delivery & Installation",
    },
    {
      number: "24/7",
      label: "Service & AMC Support",
    },
  ];

  return (
    <section id="strengths" className="bg-slate-50 py-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* 1. Key Numbers / Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {stats.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#00296b] text-white rounded-2xl p-5 text-center shadow-md border border-blue-900"
            >
              <div className="text-2xl sm:text-4xl font-extrabold text-amber-400">
                {item.number}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-200 mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* 2. Strengths Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {strengths.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-slate-200 hover:border-amber-400 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-[#00296b] text-amber-400 group-hover:bg-amber-500 group-hover:text-[#00296b] flex items-center justify-center mb-4 transition-colors duration-300 shadow-xs">
                {item.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#00296b] mb-2">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* 3. Bottom Trust Banner */}
        <div className="mt-10 bg-white border border-amber-300 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Award size={32} className="text-amber-500 shrink-0" />
            <div>
              <h4 className="text-sm sm:text-lg font-extrabold text-[#00296b]">
                Udyam Registered &amp; Industry-Compliant Enterprise
              </h4>
              <p className="text-xs sm:text-sm text-slate-600">
                Transparent quotations, safety-first fabrication, and reliable
                after-sales support across Maharashtra &amp; Pan-India.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Strength;
