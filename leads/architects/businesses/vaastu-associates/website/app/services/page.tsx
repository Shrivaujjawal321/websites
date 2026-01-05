"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { Hotel, Home, Hospital, CheckCircle } from "lucide-react";

const services = [
  {
    title: "Hospitality Design",
    icon: Hotel,
    description:
      "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Vaastu Associates.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Space planning and optimization",
    ],
    colors: [[41, 171, 135], [29, 122, 96]],
  },
  {
    title: "Interior Architecture",
    icon: Home,
    description:
      "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Vaastu Associates.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Material selection and sourcing",
    ],
    colors: [[95, 207, 172], [41, 171, 135]],
  },
  {
    title: "Healthcare Architecture",
    icon: Hospital,
    description:
      "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Vaastu Associates.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Compliance and regulatory guidance",
    ],
    colors: [[29, 122, 96], [41, 171, 135]],
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const Icon = service.icon;

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border border-gray-200 group/canvas-card flex items-center justify-center
                 max-w-sm w-full mx-auto p-8 relative h-[30rem] rounded-xl overflow-hidden
                 bg-white hover:shadow-2xl transition-shadow duration-300"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full absolute inset-0"
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-primary"
              colors={service.colors}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 text-center">
        <div className="group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0 transition duration-200 w-full mx-auto flex flex-col items-center justify-center">
          <Icon className="w-16 h-16 text-primary mb-4" />
          <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
        </div>
        <div className="opacity-0 group-hover/canvas-card:opacity-100 relative z-10 mt-4
                        group-hover/canvas-card:-translate-y-2 transition duration-200">
          <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
          <p className="text-white/90 text-sm mb-4">{service.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900">
              Our Services
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>

          {/* Canvas Reveal Cards */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 mb-16">
            {services.map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:grid-flow-dense" : ""
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                      {service.title}
                    </h2>
                    <p className="text-lg text-gray-600 mb-6">{service.description}</p>
                    <h3 className="text-xl font-bold mb-4 text-gray-900">What We Deliver</h3>
                    <ul className="space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-primary mr-3 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`relative h-80 lg:h-96 rounded-2xl overflow-hidden shadow-xl ${
                      index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""
                    }`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary-dark/20" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Icon className="w-32 h-32 text-primary/30" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-semibold
                       hover:bg-gray-100 transition-colors duration-200"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
