"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Building2, Home, Users, Award, ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  {
    title: "Healthcare Architecture",
    icon: Building2,
    description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Modern Planning Studio.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Sustainable and patient-centric design",
      "Compliance with healthcare regulations",
    ],
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
  },
  {
    title: "Interior Architecture",
    icon: Home,
    description: "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Modern Planning Studio.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Space planning and optimization",
      "Material selection and specification",
    ],
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80",
  },
  {
    title: "Urban Planning",
    icon: Users,
    description: "Professional urban planning services delivered with expertise, innovation, and attention to detail that defines Modern Planning Studio.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Sustainable urban development",
      "Community engagement strategies",
    ],
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80",
  },
  {
    title: "Commercial Spaces",
    icon: Award,
    description: "Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Modern Planning Studio.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Brand-aligned design solutions",
      "Functional workspace planning",
    ],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-5xl md:text-6xl font-bold mb-6"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-body text-xl text-light-100 max-w-3xl mx-auto"
          >
            Comprehensive architectural services tailored to meet your unique requirements
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-16 h-16 bg-navy/10 rounded-lg flex items-center justify-center mb-6">
                    <service.icon className="h-8 w-8 text-navy" />
                  </div>
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy mb-4">
                    {service.title}
                  </h2>
                  <p className="font-body text-gray-600 text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <CheckCircle2 className="h-6 w-6 text-navy flex-shrink-0 mt-0.5" />
                        <span className="font-body text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-navy text-white font-body font-semibold rounded-md hover:bg-midnight transition-colors duration-200"
                  >
                    Get Started
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="rounded-lg shadow-xl w-full h-[400px] object-cover"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-light-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy mb-4">
              Our Process
            </h2>
            <p className="font-body text-lg text-gray-600 max-w-2xl mx-auto">
              A systematic approach to bringing your vision to life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Consultation",
                description: "Understanding your vision, requirements, and project goals",
              },
              {
                step: "02",
                title: "Design",
                description: "Creating innovative concepts and detailed architectural plans",
              },
              {
                step: "03",
                title: "Development",
                description: "Refining designs and preparing comprehensive documentation",
              },
              {
                step: "04",
                title: "Execution",
                description: "Project coordination and supervision until completion",
              },
            ].map((phase, index) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-md relative"
              >
                <div className="text-6xl font-heading font-bold text-navy/10 mb-4">
                  {phase.step}
                </div>
                <h3 className="font-heading text-xl font-semibold text-navy mb-3">
                  {phase.title}
                </h3>
                <p className="font-body text-gray-600">
                  {phase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-midnight text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Start Your Project Today
          </h2>
          <p className="font-body text-lg text-light-100 mb-10">
            Contact us to discuss your requirements and get a free consultation
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-navy font-body font-semibold rounded-md hover:bg-light-100 transition-colors duration-200"
          >
            Contact Us
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
