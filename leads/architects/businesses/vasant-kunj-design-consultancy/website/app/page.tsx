"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import Link from "next/link";
import { ArrowRight, Building2, Users, Award, TrendingUp } from "lucide-react";
import { useState } from "react";

const services = [
  {
    title: "Educational Spaces",
    description: "Innovative learning environments designed for the future",
    icon: Building2,
  },
  {
    title: "Residential Design",
    description: "Bespoke homes that reflect your unique lifestyle",
    icon: Users,
  },
  {
    title: "Urban Planning",
    description: "Sustainable urban solutions for modern communities",
    icon: TrendingUp,
  },
  {
    title: "Landscape Architecture",
    description: "Harmonious outdoor spaces that inspire",
    icon: Award,
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const Icon = service.icon;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border border-vermillion-200 group/canvas-card flex items-center justify-center max-w-sm w-full mx-auto p-6 relative h-[30rem] rounded-lg overflow-hidden bg-white"
    >
      <div className="absolute h-10 w-10 -top-3 -left-3">
        <div className="h-full w-full border-l-2 border-t-2 border-vermillion-600" />
      </div>
      <div className="absolute h-10 w-10 -bottom-3 -left-3">
        <div className="h-full w-full border-l-2 border-b-2 border-vermillion-600" />
      </div>
      <div className="absolute h-10 w-10 -top-3 -right-3">
        <div className="h-full w-full border-r-2 border-t-2 border-vermillion-600" />
      </div>
      <div className="absolute h-10 w-10 -bottom-3 -right-3">
        <div className="h-full w-full border-r-2 border-b-2 border-vermillion-600" />
      </div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full w-full absolute inset-0"
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-vermillion-900"
              colors={[
                [227, 66, 52],
                [197, 45, 31],
              ]}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 text-center">
        <div className="flex items-center justify-center mb-6 group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0 transition duration-200">
          <Icon className="h-16 w-16 text-vermillion-600" />
        </div>
        <h3 className="text-2xl font-bold font-serif opacity-0 group-hover/canvas-card:opacity-100 relative z-10 text-white mt-4 group-hover/canvas-card:-translate-y-2 transition duration-200">
          {service.title}
        </h3>
        <p className="text-sm text-white/90 mt-2 opacity-0 group-hover/canvas-card:opacity-100 transition duration-200">
          {service.description}
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-vermillion-50 via-white to-amber-50" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
        </div>

        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold font-serif mb-6 text-transparent bg-clip-text bg-gradient-to-r from-vermillion-700 via-vermillion-600 to-vermillion-500"
            >
              Vasant Kunj Design Consultancy
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl lg:text-3xl text-gray-700 mb-8 font-serif italic"
            >
              Timeless architecture rooted in contextual sensitivity
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto"
            >
              Transforming spaces through innovative design and unwavering commitment to excellence
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                href="/portfolio"
                className="group px-8 py-4 bg-vermillion-600 text-white rounded-md hover:bg-vermillion-700 transition-all duration-300 font-semibold text-lg inline-flex items-center justify-center"
              >
                View Our Work
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 border-2 border-vermillion-600 text-vermillion-600 rounded-md hover:bg-vermillion-50 transition-all duration-300 font-semibold text-lg"
              >
                Start Your Project
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-vermillion-600 rounded-full p-1">
              <div className="w-1 h-3 bg-vermillion-600 rounded-full mx-auto animate-pulse" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-vermillion-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "120+", label: "Projects Completed" },
              { number: "9", label: "Years Experience" },
              { number: "8", label: "Team Members" },
              { number: "95%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold font-serif mb-2">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base text-vermillion-100">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section with Canvas Reveal */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4 text-gray-900">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ServiceCard service={service} index={index} />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center px-8 py-4 bg-vermillion-600 text-white rounded-md hover:bg-vermillion-700 transition-colors font-semibold text-lg"
            >
              Explore All Services
              <ArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-vermillion-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-serif mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-300">
              Let's collaborate to bring your architectural vision to life with our expertise and passion
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-vermillion-600 text-white rounded-md hover:bg-vermillion-700 transition-colors font-semibold text-lg"
              >
                Schedule Consultation
              </Link>
              <a
                href="tel:+911163392660"
                className="px-8 py-4 border-2 border-white text-white rounded-md hover:bg-white hover:text-gray-900 transition-all duration-300 font-semibold text-lg"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
