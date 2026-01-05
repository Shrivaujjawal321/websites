"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Building2, Users, Award, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { IconCloud } from "@/components/ui/interactive-icon-cloud";

const services = [
  {
    title: "Commercial Spaces",
    description:
      "Expert commercial spaces solutions for your project with innovative design and functionality.",
    icon: Building2,
  },
  {
    title: "Hospitality Design",
    description:
      "Creating memorable experiences through thoughtful hospitality design and architecture.",
    icon: Users,
  },
  {
    title: "Educational Spaces",
    description:
      "Inspiring learning environments designed for the future of education.",
    icon: Award,
  },
  {
    title: "Heritage Conservation",
    description:
      "Preserving history while adapting structures for modern use and sustainability.",
    icon: TrendingUp,
  },
];

const beams = [
  {
    path: "M269 220.5H16.5C10.9772 220.5 6.5 224.977 6.5 230.5V398.5",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["0%", "0%", "200%"],
        x2: ["0%", "0%", "180%"],
        y1: ["80%", "0%", "0%"],
        y2: ["100%", "20%", "20%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 6.5, cy: 398.5, r: 6 },
      { cx: 269, cy: 220.5, r: 6 },
    ],
  },
  {
    path: "M568 200H841C846.523 200 851 195.523 851 190V40",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["20%", "100%", "100%"],
        x2: ["0%", "90%", "90%"],
        y1: ["80%", "80%", "-20%"],
        y2: ["100%", "100%", "0%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 851, cy: 34, r: 6.5 },
      { cx: 568, cy: 200, r: 6 },
    ],
  },
];

const iconSlugs = [
  "autocad",
  "sketchup",
  "revit",
  "archicad",
  "rhino",
  "blender",
  "unity",
  "adobephotoshop",
  "adobeillustrator",
  "adobeindesign",
  "figma",
  "sketch",
];

export default function Home() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <>
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Hero Section with Pulse Beams */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-oxblood-950 via-burgundy-900 to-oxblood-900">
        <PulseBeams
          beams={beams}
          className="h-screen"
          gradientColors={{
            start: "#8B0000",
            middle: "#4A0000",
            end: "#2D0000",
          }}
        >
          <div className="text-center z-20 px-4 max-w-5xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-heading text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-tight"
            >
              Vasant Kunj
              <br />
              <span className="text-burgundy-200">Planning Consultants</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="font-body text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              Transforming Spaces with Sustainable Green Architecture Design
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <Link
                href="/portfolio"
                className="group px-8 py-4 bg-white text-oxblood-900 font-body font-bold uppercase tracking-wider rounded-none hover:bg-burgundy-100 transition-all duration-300 flex items-center gap-2"
              >
                View Projects
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 border-2 border-white text-white font-body font-bold uppercase tracking-wider rounded-none hover:bg-white hover:text-oxblood-900 transition-all duration-300"
              >
                Contact Us
              </Link>
            </motion.div>
          </div>
        </PulseBeams>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-oxblood-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "48+", label: "Projects Completed" },
              { number: "25", label: "Years Experience" },
              { number: "10", label: "Team Members" },
              { number: "95%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-heading text-5xl md:text-6xl font-black mb-2 text-burgundy-200">
                  {stat.number}
                </div>
                <div className="font-body text-sm md:text-base text-white/80 uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section with Canvas Reveal */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-6xl font-black text-oxblood-900 mb-4">
              Our Services
            </h2>
            <p className="font-body text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="border-2 border-oxblood-900 group relative h-80 flex items-center justify-center overflow-hidden"
              >
                <AnimatePresence>
                  {hoveredIndex === index && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-full w-full absolute inset-0"
                    >
                      <CanvasRevealEffect
                        animationSpeed={3}
                        containerClassName="bg-oxblood-900"
                        colors={[
                          [74, 0, 0],
                          [139, 0, 0],
                        ]}
                        dotSize={2}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="relative z-20 text-center px-6">
                  <div className="mb-4 flex justify-center">
                    <service.icon
                      size={48}
                      className="text-oxblood-900 group-hover:text-white transition-colors duration-300"
                    />
                  </div>
                  <h3 className="font-heading text-xl font-bold mb-3 text-oxblood-900 group-hover:text-white transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="font-body text-sm text-gray-700 group-hover:text-white/90 transition-colors duration-300">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-block px-8 py-4 bg-oxblood-900 text-white font-body font-bold uppercase tracking-wider hover:bg-oxblood-800 transition-all duration-300"
            >
              All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Icon Cloud Section */}
      <section className="py-24 bg-gradient-to-br from-burgundy-950 to-oxblood-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-black text-white mb-6">
                Cutting-Edge Tools & Technology
              </h2>
              <p className="font-body text-lg text-white/80 mb-8 leading-relaxed">
                We leverage industry-leading software and innovative technologies to bring
                your architectural visions to life with precision and creativity.
              </p>
              <Link
                href="/about"
                className="inline-block px-8 py-4 border-2 border-white text-white font-body font-bold uppercase tracking-wider hover:bg-white hover:text-oxblood-900 transition-all duration-300"
              >
                Learn More
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex justify-center"
            >
              <div className="w-full max-w-lg">
                <IconCloud iconSlugs={iconSlugs} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-oxblood-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-4xl md:text-6xl font-black mb-6"
          >
            Ready to Start Your Project?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-xl text-white/90 mb-12 leading-relaxed"
          >
            Let's collaborate to bring your architectural vision to life. Contact us today
            for a free consultation.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              href="/contact"
              className="inline-block px-12 py-5 bg-white text-oxblood-900 font-body font-bold text-lg uppercase tracking-wider hover:bg-burgundy-100 transition-all duration-300"
            >
              Schedule Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
