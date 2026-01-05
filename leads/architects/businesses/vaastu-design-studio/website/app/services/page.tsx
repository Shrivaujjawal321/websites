"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Building2, ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GradientMesh } from "@/components/ui/animated-grid";

const services = [
  {
    icon: Home,
    title: "Residential Design",
    description: "Professional residential design services delivered with expertise, innovation, and attention to detail that defines Vaastu Design Studio.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Interior design consultation",
      "Space planning and optimization",
      "Sustainable design solutions",
    ],
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    icon: Building2,
    title: "Hospitality Design",
    description: "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Vaastu Design Studio.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Brand-aligned interior concepts",
      "Guest experience optimization",
      "Operational efficiency planning",
    ],
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
  },
];

const process = [
  {
    step: "01",
    title: "Consultation",
    description: "We begin with an in-depth discussion to understand your vision, requirements, and budget.",
  },
  {
    step: "02",
    title: "Concept Development",
    description: "Our team creates initial design concepts and presents them with detailed visualizations.",
  },
  {
    step: "03",
    title: "Design Refinement",
    description: "We refine the chosen concept based on your feedback and finalize all design details.",
  },
  {
    step: "04",
    title: "Documentation",
    description: "Complete technical drawings and specifications are prepared for construction.",
  },
  {
    step: "05",
    title: "Project Execution",
    description: "We oversee the construction process to ensure your vision is realized perfectly.",
  },
];

export default function Services() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <GradientMesh />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-mulberry-900 mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className={`grid md:grid-cols-2 gap-12 items-center ${
                    !isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className={isEven ? "md:order-1" : "md:order-2"}>
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-mulberry-100 rounded-2xl mb-6">
                      <Icon className="w-8 h-8 text-mulberry-600" />
                    </div>

                    <h2 className="font-serif text-4xl font-bold text-mulberry-900 mb-4">
                      {service.title}
                    </h2>

                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <h3 className="font-serif text-xl font-bold text-mulberry-900 mb-4">
                      What We Deliver
                    </h3>

                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckCircle2 className="w-6 h-6 text-mulberry-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 bg-mulberry-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-mulberry-700 transition-colors"
                      >
                        Get Started
                        <ArrowRight className="w-5 h-5" />
                      </Link>
                    </motion.div>
                  </div>

                  <div className={isEven ? "md:order-2" : "md:order-1"}>
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gradient-to-br from-mulberry-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-mulberry-900 mb-4">
              Our Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A streamlined approach to bring your architectural vision to life
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-20 pb-12 last:pb-0"
              >
                {/* Timeline Line */}
                {index !== process.length - 1 && (
                  <div className="absolute left-8 top-16 w-0.5 h-full bg-mulberry-200" />
                )}

                {/* Step Number */}
                <div className="absolute left-0 top-0 w-16 h-16 bg-mulberry-600 text-white rounded-2xl flex items-center justify-center font-serif text-xl font-bold shadow-lg">
                  {item.step}
                </div>

                {/* Content */}
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-mulberry-100">
                  <h3 className="font-serif text-2xl font-bold text-mulberry-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-mulberry-900 via-mulberry-800 to-mulberry-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-mulberry-100 mb-10 max-w-2xl mx-auto">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-mulberry-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-mulberry-50 transition-colors"
              >
                Contact Us
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
