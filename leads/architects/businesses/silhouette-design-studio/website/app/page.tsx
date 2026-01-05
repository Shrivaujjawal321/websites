"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { ArrowRight, Building2, Users, Award } from "lucide-react";

const services = [
  {
    title: "Heritage Conservation",
    description: "Preserving architectural legacy with modern expertise and innovative restoration techniques.",
    color: [[145, 95, 109], [106, 69, 79]],
  },
  {
    title: "Hospitality Design",
    description: "Creating memorable spaces that enhance guest experiences and brand identity.",
    color: [[184, 137, 154], [145, 95, 109]],
  },
  {
    title: "Interior Architecture",
    description: "Transforming interiors into functional art through thoughtful spatial design.",
    color: [[106, 69, 79], [86, 57, 67]],
  },
  {
    title: "Healthcare Architecture",
    description: "Designing healing environments that prioritize patient wellbeing and operational efficiency.",
    color: [[145, 95, 109], [184, 137, 154]],
  },
];

const stats = [
  { icon: Building2, value: "36+", label: "Projects Completed" },
  { icon: Users, value: "14", label: "Team Members" },
  { icon: Award, value: "19", label: "Years of Excellence" },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-mauve-900 via-primary-dark to-mauve-800">
        <AnimatedGrid
          pattern="dots"
          size={60}
          color="rgba(184, 137, 154, 0.2)"
          className="z-0"
        />

        <div className="absolute inset-0 grain" />

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight">
              Silhouette Design Studio
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-xl sm:text-2xl md:text-3xl text-mauve-100 mb-12 font-light"
            >
              Designing Spaces That Inspire
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link
                href="/portfolio"
                className="group px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-full font-medium transition-all duration-300 flex items-center gap-2 shadow-xl hover:shadow-2xl hover:scale-105"
              >
                View Portfolio
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/30 rounded-full font-medium transition-all duration-300 hover:scale-105"
              >
                Contact Us
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2"
          >
            <motion.div className="w-1.5 h-2 bg-white/70 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* About Preview */}
      <section className="py-20 md:py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary-dark mb-6">
                About Silhouette Design Studio
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                With 19 years of architectural excellence in Punjabi Bagh, we transform visions into iconic structures. Specializing in Heritage Conservation, Hospitality Design, and Interior Architecture, we create spaces that inspire, function flawlessly, and stand the test of time.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our commitment to sustainable design respects both environment and culture, ensuring every project contributes positively to its community.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Learn More
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-3 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="col-span-3 sm:col-span-1 text-center p-6 bg-gradient-to-br from-mauve-50 to-mauve-100 rounded-2xl"
                >
                  <stat.icon className="w-10 h-10 mx-auto mb-3 text-primary" />
                  <div className="font-display text-4xl text-primary-dark mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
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
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary-dark mb-6">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to meet your unique requirements with expertise and innovation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={index} service={service} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-lg"
            >
              All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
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
              Ready to Start Your Project?
            </h2>
            <p className="text-xl md:text-2xl text-mauve-100 mb-12 max-w-3xl mx-auto">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary hover:bg-mauve-50 rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-2xl"
            >
              Get in Touch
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative h-80 border border-mauve-200 rounded-2xl overflow-hidden group cursor-pointer"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white to-mauve-50 group-hover:from-mauve-50 group-hover:to-mauve-100 transition-all duration-500" />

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

      <div className="relative z-20 h-full p-8 flex flex-col justify-between">
        <div>
          <h3 className="font-display text-3xl text-primary-dark mb-4 group-hover:text-primary transition-colors">
            {service.title}
          </h3>
          <p className="text-gray-600 group-hover:text-gray-700 leading-relaxed">
            {service.description}
          </p>
        </div>

        <div className="flex items-center text-primary group-hover:text-primary-dark transition-colors font-medium">
          Learn More
          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}
