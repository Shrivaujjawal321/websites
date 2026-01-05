"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Building2, Users, Award, TrendingUp, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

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
      { cx: 269, cy: 220.5, r: 6 }
    ]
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
      { cx: 568, cy: 200, r: 6 }
    ]
  },
];

const teamMembers = [
  {
    id: 1,
    name: "Lead Architect",
    designation: "Principal Designer",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop"
  },
  {
    id: 2,
    name: "Project Manager",
    designation: "Senior Coordinator",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop"
  },
  {
    id: 3,
    name: "Interior Designer",
    designation: "Design Specialist",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop"
  },
  {
    id: 4,
    name: "Urban Planner",
    designation: "Planning Expert",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
  },
];

export default function Home() {
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  const services = [
    { title: "Urban Planning", icon: Building2, description: "Strategic urban design for sustainable communities" },
    { title: "Educational Spaces", icon: Users, description: "Innovative learning environments" },
    { title: "Residential Design", icon: Award, description: "Bespoke homes tailored to your lifestyle" },
    { title: "Commercial Spaces", icon: TrendingUp, description: "Dynamic business environments" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white">
      <Navbar />

      {/* Hero Section with Pulse Beams */}
      <section className="relative pt-20">
        <PulseBeams
          beams={beams}
          gradientColors={{
            start: "#26A69A",
            middle: "#006D5B",
            end: "#004D40"
          }}
          className="h-screen bg-gradient-to-br from-teal-900 via-teal-800 to-teal-950"
        >
          <div className="max-w-4xl mx-auto text-center px-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-heading text-5xl md:text-7xl font-bold text-white mb-6"
            >
              Urban Design Associates
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-body text-xl md:text-2xl text-teal-100 mb-8"
            >
              Transforming Spaces with Traditional and Modern Elements Design
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                href="/portfolio"
                className="bg-primary-light text-white px-8 py-4 rounded-lg font-body font-semibold text-lg hover:bg-primary transition-all duration-300 shadow-xl hover:shadow-2xl inline-flex items-center justify-center"
              >
                View Our Work <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                href="/contact"
                className="bg-white text-primary px-8 py-4 rounded-lg font-body font-semibold text-lg hover:bg-teal-50 transition-all duration-300 shadow-xl hover:shadow-2xl inline-flex items-center justify-center"
              >
                Get Started
              </Link>
            </motion.div>
          </div>
        </PulseBeams>
      </section>

      {/* Stats Section with gradient background */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="font-heading text-5xl font-bold mb-2">141+</h3>
              <p className="font-body text-teal-100">Projects Completed</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className="font-heading text-5xl font-bold mb-2">9</h3>
              <p className="font-body text-teal-100">Years of Excellence</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="font-heading text-5xl font-bold mb-2">495K+</h3>
              <p className="font-body text-teal-100">Sq.Ft Designed</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="font-heading text-5xl font-bold mb-2">11</h3>
              <p className="font-body text-teal-100">Team Members</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section with Canvas Reveal Effect */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Services
            </h2>
            <p className="font-body text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
                className="border border-teal-200 group/canvas-card flex items-center justify-center dark:border-white/[0.2] max-w-sm w-full mx-auto p-4 relative h-[30rem] rounded-lg overflow-hidden"
              >
                <AnimatePresence>
                  {hoveredService === index && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="h-full w-full absolute inset-0"
                    >
                      <CanvasRevealEffect
                        animationSpeed={3}
                        containerClassName="bg-primary"
                        colors={[[0, 109, 91], [38, 166, 154]]}
                        dotSize={2}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="relative z-20 text-center">
                  <div className="text-center group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0 transition duration-200 w-full mx-auto flex flex-col items-center justify-center">
                    <service.icon className="h-16 w-16 text-primary mb-4" />
                    <h3 className="font-heading text-2xl font-bold text-gray-800">
                      {service.title}
                    </h3>
                  </div>
                  <div className="opacity-0 group-hover/canvas-card:opacity-100 relative z-10 mt-4 transition duration-200">
                    <h3 className="text-white text-2xl font-heading font-bold mb-2">
                      {service.title}
                    </h3>
                    <p className="text-teal-100 font-body">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center bg-primary text-white px-8 py-4 rounded-lg font-body font-semibold text-lg hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Explore All Services <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Team Section with Animated Tooltip */}
      <section className="py-20 bg-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
              Meet Our Expert Team
            </h2>
            <p className="font-body text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              11 dedicated professionals committed to excellence
            </p>
            <div className="flex justify-center">
              <AnimatedTooltip items={teamMembers} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-dark to-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl font-bold mb-6"
          >
            Ready to Start Your Project?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-body text-xl text-teal-100 mb-8"
          >
            Let's collaborate to bring your architectural vision to life
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/contact"
              className="bg-white text-primary px-8 py-4 rounded-lg font-body font-semibold text-lg hover:bg-teal-50 transition-all duration-300 shadow-xl hover:shadow-2xl inline-flex items-center justify-center"
            >
              Schedule Consultation
            </Link>
            <a
              href="tel:+919823917428"
              className="bg-primary-light text-white px-8 py-4 rounded-lg font-body font-semibold text-lg hover:bg-primary transition-all duration-300 shadow-xl hover:shadow-2xl inline-flex items-center justify-center"
            >
              Call Now
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
