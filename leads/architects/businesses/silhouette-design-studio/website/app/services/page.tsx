"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { CheckCircle2, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Heritage Conservation",
    description: "Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Silhouette Design Studio.",
    deliverables: [
      "Historical research and documentation",
      "Restoration planning and design",
      "Material analysis and conservation",
      "Adaptive reuse strategies",
      "Heritage compliance consulting",
    ],
    color: [[145, 95, 109], [106, 69, 79]],
  },
  {
    title: "Hospitality Design",
    description: "Creating memorable guest experiences through innovative hospitality design that balances aesthetics, functionality, and brand identity.",
    deliverables: [
      "Hotel and resort design",
      "Restaurant and café concepts",
      "Guest experience planning",
      "Brand integration strategies",
      "Operational flow optimization",
    ],
    color: [[184, 137, 154], [145, 95, 109]],
  },
  {
    title: "Interior Architecture",
    description: "Transforming interior spaces into functional works of art through thoughtful spatial design and material selection.",
    deliverables: [
      "Space planning and layout",
      "Material and finish selection",
      "Custom furniture design",
      "Lighting design strategies",
      "3D visualizations and renderings",
    ],
    color: [[106, 69, 79], [86, 57, 67]],
  },
  {
    title: "Healthcare Architecture",
    description: "Designing healing environments that prioritize patient wellbeing while ensuring operational efficiency and regulatory compliance.",
    deliverables: [
      "Patient-centered design",
      "Medical equipment planning",
      "Infection control strategies",
      "Regulatory compliance consulting",
      "Sustainable healthcare facilities",
    ],
    color: [[145, 95, 109], [184, 137, 154]],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-br from-mauve-900 via-primary-dark to-mauve-800 text-white overflow-hidden">
        <AnimatedGrid
          pattern="dots"
          size={60}
          color="rgba(184, 137, 154, 0.2)"
          className="z-0"
        />
        <div className="absolute inset-0 grain" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-mauve-100 leading-relaxed">
              Comprehensive architectural services tailored to meet your unique requirements with expertise, innovation, and attention to detail.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <ServiceCard key={index} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-mauve-50 to-white relative overflow-hidden">
        <AnimatedGrid
          pattern="grid"
          size={80}
          color="rgba(145, 95, 109, 0.05)"
          className="z-0"
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl text-primary-dark mb-6">
              Our Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A collaborative approach that ensures your vision becomes reality
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "We begin by understanding your vision, requirements, and project goals through detailed consultation.",
              },
              {
                step: "02",
                title: "Design",
                description: "Our team develops creative solutions, presenting concepts and refining them based on your feedback.",
              },
              {
                step: "03",
                title: "Development",
                description: "Detailed documentation, specifications, and 3D visualizations bring the design to life.",
              },
              {
                step: "04",
                title: "Delivery",
                description: "We oversee implementation, ensuring the project meets our high standards and your expectations.",
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="font-display text-6xl text-primary/10 mb-4">
                  {step.step}
                </div>
                <h3 className="font-display text-2xl text-primary-dark mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary-dark via-primary to-primary-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 grain" />
        <AnimatedGrid
          pattern="dots"
          size={50}
          color="rgba(255, 255, 255, 0.1)"
          className="z-0"
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl md:text-2xl text-mauve-100 mb-12 max-w-3xl mx-auto">
              Contact us to discuss your requirements and get a free consultation.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary hover:bg-mauve-50 rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-2xl"
            >
              Contact Us
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ service, index }: { service: typeof services[0], index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${
        index % 2 === 1 ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Content */}
      <div className={index % 2 === 1 ? "md:order-2" : ""}>
        <h2 className="font-display text-4xl md:text-5xl text-primary-dark mb-6">
          {service.title}
        </h2>
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          {service.description}
        </p>
        <h3 className="font-display text-xl text-primary-dark mb-4">
          What We Deliver
        </h3>
        <ul className="space-y-3">
          {service.deliverables.map((item, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex items-start gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <span className="text-gray-600">{item}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Interactive Card */}
      <div className={index % 2 === 1 ? "md:order-1" : ""}>
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="relative h-96 border border-mauve-200 rounded-2xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-500"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-mauve-50 to-mauve-100 group-hover:from-mauve-100 group-hover:to-mauve-200 transition-all duration-500" />

          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0"
              >
                <CanvasRevealEffect
                  animationSpeed={3}
                  containerClassName="bg-transparent"
                  colors={service.color}
                  dotSize={2}
                  showGradient={false}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ scale: hovered ? 1.1 : 1 }}
              transition={{ duration: 0.3 }}
              className="text-center p-8"
            >
              <h3 className="font-display text-3xl md:text-4xl text-primary-dark group-hover:text-primary transition-colors">
                {service.title}
              </h3>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
