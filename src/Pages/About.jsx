import React from "react";

import Strength from "../components/Strength";
import {
  ShieldCheck,
  Wrench,
  Clock,
  Award,
  CheckCircle2,
  ArrowRight,
  Building2,
  Factory,
  Eye,
  Target,
  Cog,
} from "lucide-react";

const About = () => {
  const strengths = [
    {
      icon: <ShieldCheck className="text-amber-500" size={28} />,
      title: "IS-Standard Engineering",
      desc: "Every structure and lifting machine is fabricated using certified Mild Steel and tested for load safety.",
    },
    {
      icon: <Wrench className="text-amber-500" size={28} />,
      title: "Custom-Built Solutions",
      desc: "Tailored dimensions, load capacities (500 kg – 25 Ton), and layouts designed specifically for your factory.",
    },
    {
      icon: <Clock className="text-amber-500" size={28} />,
      title: "On-Time Execution",
      desc: "Dedicated workshop and site teams ensure timely fabrication, civil work, and installation without delays.",
    },
    {
      icon: <Award className="text-amber-500" size={28} />,
      title: "Reliable Service Support",
      desc: "Prompt maintenance, spare parts, and technical assistance for all material handling equipment.",
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Main Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-15">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-3xl font-black text-[#00296b] mb-5 mt-6">
              About Us
            </h1>
            <h2 className="text-2xl font-bold text-[#00296b] mb-2">
              Powering Industries With Reliable Equipment & Infrastructure
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              At <strong>Shri Vyankatesh Engineering & Infra Solutions</strong>,
              we combine practical engineering expertise with robust
              manufacturing to help factories, warehouses, and commercial
              facilities operate safely and efficiently.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              With a focused commitment to quality and safety, our operations
              are streamlined into two core divisions: designing custom{" "}
              <strong>Material Handling & Fabrication</strong> systems and
              executing durable <strong>Construction & Infrastructure</strong>{" "}
              projects.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              A dedicated industrial partner delivering heavy-duty Material
              Handling Equipment, Custom MS Structural Fabrication, and Turnkey
              Construction & Infrastructure solutions.
            </p>

            {/* Two Core Divisions Quick Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start gap-3">
                <Factory className="text-amber-500 shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-bold text-[#00296b] text-sm">
                    Fabrication & Material Handling
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Scissor Lifts, Goods Lifts, VRC, Dock Levelers, Cranes & MS
                    Structures.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start gap-3">
                <Building2 className="text-amber-500 shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-bold text-[#00296b] text-sm">
                    Construction & Infrastructure
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Industrial Sheds, PEB Structures, Civil Works & Turnkey
                    Factory Projects.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="/images/hero.jpg"
              alt="Shri Vyankatesh Engineering Workshop"
              className="w-full h-80 sm:h-96 object-cover rounded-2xl shadow-xl border-4 border-white"
            />
            <div className="absolute -bottom-6 left-6 right-6 sm:right-auto bg-white p-4 rounded-xl shadow-lg border-l-4 border-amber-500">
              <div className="flex items-center gap-2 text-[#00296b] font-extrabold text-sm">
                <CheckCircle2 className="text-amber-500" size={18} />
                <span>Quality Tested & Safety Certified</span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Designed for continuous heavy-duty industrial use.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xl font-bold text-amber-600 uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#00296b] mt-2">
            Built for Performance, Safety & Durability
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {strengths.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center mb-3">
                {item.icon}
              </div>
              <h3 className="font-bold text-[#00296b] text-lg mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
      {/* Mission & Vision Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Mission Card */}
          <div className="group relative bg-white p-8 rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl hover:border-amber-400">
            <div className="absolute top-0 left-0 h-1 w-0 bg-amber-500 transition-all duration-300 group-hover:w-full" />
            <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-amber-100 group-hover:scale-110">
              <Target className="text-amber-500" size={28} />
            </div>
            <h3 className="text-2xl font-black text-[#00296b] mb-3 group-hover:text-amber-600 transition-colors">
              Our Mission
            </h3>
            <p className="text-slate-600 leading-relaxed">
              To deliver safe, heavy-duty material handling equipment, precision
              MS fabrication, and reliable industrial infrastructure through
              IS-standard engineering, custom design, and timely execution.
            </p>
          </div>

          {/* Vision Card */}
          <div className="group relative bg-[#1f4174] p-8 rounded-2xl border border-[#00296b] shadow-sm overflow-hidden transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl hover:border-amber-400">
            <div className="absolute top-0 left-0 h-1 w-0 bg-amber-400 transition-all duration-300 group-hover:w-full" />
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-amber-500/30 group-hover:scale-110">
              <Eye className="text-amber-400" size={28} />
            </div>
            <h3 className="text-2xl font-black text-white mb-3 group-hover:text-amber-400 transition-colors">
              Our Vision
            </h3>
            <p className="text-slate-300 leading-relaxed">
              To be a trusted industrial engineering and infrastructure partner
              across India, known for lasting quality, workplace safety, and
              dependable service support.
            </p>
          </div>
        </div>
      </section>

      {/* Advanced Manufacturing Infrastructure Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="group relative bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl hover:border-amber-400">
          {/* Top Animated Amber Line */}
          <div className="absolute top-0 left-0 h-1 w-0 bg-amber-500 transition-all duration-300 group-hover:w-full" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Icon & Text */}
            <div className="lg:col-span-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-amber-100 group-hover:scale-110 group-hover:rotate-12">
                  <Cog className="text-amber-500" size={28} />
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-[#00296b] group-hover:text-amber-600 transition-colors">
                  Advanced Manufacturing Infrastructure
                </h2>
              </div>

              <p className="text-slate-600 leading-relaxed text-base">
                Our manufacturing facility is equipped with modern machinery,
                advanced fabrication equipment, and quality testing systems to
                ensure precision manufacturing and reliable product performance.
                From design and fabrication to assembly and testing, every stage
                is managed with strict quality control and engineering
                expertise.
              </p>
            </div>
          </div>
        </div>
        <Strength />
      </section>
    </div>
  );
};

export default About;
