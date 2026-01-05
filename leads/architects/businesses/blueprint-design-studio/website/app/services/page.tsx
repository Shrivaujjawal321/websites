"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Hospital,
  GraduationCap,
  CheckCircle2,
  FileText,
  Monitor,
  Settings,
  ArrowRight,
} from "lucide-react";

export default function Services() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const services = [
    {
      icon: Hospital,
      title: "Healthcare Architecture",
      description:
        "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Blueprint Design Studio.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
      ],
    },
    {
      icon: GraduationCap,
      title: "Educational Spaces",
      description:
        "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Blueprint Design Studio.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
      ],
    },
  ];

  const process = [
    {
      icon: FileText,
      title: "Consultation",
      description:
        "We begin with understanding your vision, requirements, and goals.",
    },
    {
      icon: Monitor,
      title: "Design & Planning",
      description:
        "Creating detailed plans and 3D visualizations for your approval.",
    },
    {
      icon: Settings,
      title: "Development",
      description:
        "Transforming designs into reality with meticulous execution.",
    },
    {
      icon: CheckCircle2,
      title: "Completion",
      description:
        "Final inspections and handover of your dream space.",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-stone-800 to-stone-900 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div {...fadeIn}>
            <h1 className="text-5xl md:text-7xl font-cormorant font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl text-stone-300 font-karla max-w-2xl mx-auto">
              Comprehensive architectural services tailored to meet your unique
              requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="bg-stone-50 rounded-lg p-8 border border-stone-200 hover:border-bronze-400 transition-colors"
                >
                  <Icon className="mb-6 text-bronze-500" size={48} />
                  <h2 className="text-3xl font-cormorant font-bold text-stone-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-stone-700 font-karla mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <h3 className="text-xl font-cormorant font-bold text-stone-900 mb-4">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-stone-700 font-karla"
                      >
                        <CheckCircle2
                          className="text-bronze-500 flex-shrink-0 mt-1"
                          size={20}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-6 bg-stone-100">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-cormorant font-bold text-stone-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-stone-700 font-karla max-w-2xl mx-auto">
              A streamlined approach to bringing your architectural vision to
              life
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white p-6 rounded-lg shadow-lg text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-bronze-100 rounded-full mb-4">
                    <Icon className="text-bronze-500" size={32} />
                  </div>
                  <h3 className="text-xl font-cormorant font-bold text-stone-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-stone-700 font-karla leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-4xl">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-cormorant font-bold text-stone-900 mb-4">
              Why Choose Us
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              "19 years of architectural expertise",
              "Specialized in Healthcare & Education",
              "Comprehensive design documentation",
              "3D visualization services",
              "End-to-end project management",
              "Attention to detail and quality",
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-center gap-4 p-6 bg-stone-50 rounded-lg border border-stone-200"
              >
                <CheckCircle2 className="text-bronze-500 flex-shrink-0" size={24} />
                <span className="text-lg text-stone-900 font-karla font-medium">
                  {feature}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-bronze-500 to-bronze-600 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div {...fadeIn}>
            <h2 className="text-4xl md:text-5xl font-cormorant font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-white/90 font-karla mb-8 max-w-2xl mx-auto">
              Contact us to discuss your requirements and get a free
              consultation.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-stone-100 text-bronze-600 rounded-lg font-karla font-semibold transition-all hover:scale-105 shadow-lg"
            >
              Contact Us
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
