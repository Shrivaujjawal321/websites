"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Building2, ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  {
    title: "Heritage Conservation",
    description: "Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Arun Chopra Architects.",
    features: [
      "Historical building restoration",
      "Structural assessment and repair",
      "Period-appropriate materials selection",
      "Conservation documentation",
      "Heritage compliance consulting",
    ],
    icon: Building2,
  },
  {
    title: "Commercial Spaces",
    description: "Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Arun Chopra Architects.",
    features: [
      "Office building design",
      "Retail space planning",
      "Mixed-use developments",
      "Corporate headquarters",
      "Workspace optimization",
    ],
    icon: Building2,
  },
  {
    title: "Educational Spaces",
    description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Arun Chopra Architects.",
    features: [
      "School and university design",
      "Learning environment optimization",
      "Campus master planning",
      "Library and study spaces",
      "Accessible design solutions",
    ],
    icon: Building2,
  },
  {
    title: "Healthcare Architecture",
    description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Arun Chopra Architects.",
    features: [
      "Hospital and clinic design",
      "Patient-centered environments",
      "Medical equipment integration",
      "Infection control planning",
      "Regulatory compliance",
    ],
    icon: Building2,
  },
];

const process = [
  {
    step: "01",
    title: "Consultation",
    description: "We begin with understanding your vision, requirements, and project goals.",
  },
  {
    step: "02",
    title: "Concept Design",
    description: "Creating initial design concepts that bring your vision to life.",
  },
  {
    step: "03",
    title: "Development",
    description: "Refining designs with detailed documentation and specifications.",
  },
  {
    step: "04",
    title: "Execution",
    description: "Project supervision ensuring quality and adherence to design intent.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif font-bold text-slate-50 mb-6"
          >
            Our <span className="text-yellow-500">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto"
          >
            Comprehensive architectural solutions tailored to meet your unique requirements
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="p-8 bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-lg hover:border-yellow-600/50 transition-all duration-300"
              >
                <div className="w-16 h-16 mb-6 bg-yellow-600/10 rounded-lg flex items-center justify-center">
                  <service.icon size={32} className="text-yellow-500" />
                </div>

                <h3 className="text-3xl font-serif font-bold text-slate-50 mb-4">
                  {service.title}
                </h3>

                <p className="text-slate-400 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-slate-50 mb-3">What We Deliver</h4>
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 size={20} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-50 mb-4">
              Our <span className="text-yellow-500">Process</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              A proven methodology that ensures exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="relative"
              >
                <div className="text-7xl font-serif font-bold text-yellow-600/20 mb-4">
                  {item.step}
                </div>
                <h3 className="text-2xl font-serif font-bold text-slate-50 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-400">
                  {item.description}
                </p>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-yellow-600/50 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-50 mb-6">
              Start Your Project <span className="text-yellow-500">Today</span>
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-yellow-600 text-slate-950 font-semibold rounded-md hover:bg-yellow-500 transition-all duration-300"
            >
              Contact Us
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
