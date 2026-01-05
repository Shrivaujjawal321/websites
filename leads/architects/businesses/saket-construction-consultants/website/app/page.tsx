"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import Link from "next/link";
import { ArrowRight, Award, Users, Building2, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Vortex */}
      <section className="h-screen relative">
        <Vortex
          backgroundColor="#0F1519"
          rangeY={800}
          particleCount={500}
          baseHue={190}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl"
          >
            <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              Saket Construction Consultants
            </h1>
            <p className="text-neutral-200 text-lg md:text-2xl max-w-2xl mx-auto mb-8">
              Creating Timeless Spaces
            </p>
            <p className="text-neutral-300 text-base md:text-lg max-w-3xl mx-auto mb-10">
              With 11 years of architectural excellence in Malviya Nagar, we transform
              visions into iconic structures. Specializing in Sustainable Architecture,
              Landscape Architecture, and Heritage Conservation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-moonstone-primary hover:bg-moonstone-dark transition duration-200 rounded-full text-white font-semibold shadow-lg flex items-center gap-2"
                >
                  Start Your Project
                  <ArrowRight size={20} />
                </motion.button>
              </Link>
              <Link href="/portfolio">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border-2 border-moonstone-light text-moonstone-light hover:bg-moonstone-light hover:text-neutral-900 transition duration-200 rounded-full font-semibold"
                >
                  View Portfolio
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Services Section with Canvas Reveal Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
              What We Do
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <ServiceCard
              title="Sustainable Architecture"
              description="Build responsibly with green design principles that reduce environmental impact while maximizing efficiency."
              icon={<Building2 className="w-10 h-10" />}
              colors={[[58, 168, 193], [109, 196, 214]]}
            />
            <ServiceCard
              title="Landscape Architecture"
              description="Design outdoor spaces that harmonize with architecture and enhance the natural environment."
              icon={<Building2 className="w-10 h-10" />}
              colors={[[38, 122, 141], [58, 168, 193]]}
            />
            <ServiceCard
              title="Heritage Conservation"
              description="Preserve architectural heritage while adapting historic structures for contemporary use and relevance."
              icon={<Building2 className="w-10 h-10" />}
              colors={[[109, 196, 214], [165, 224, 234]]}
            />
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-moonstone-primary hover:bg-moonstone-dark text-white rounded-full font-semibold transition duration-200 inline-flex items-center gap-2"
              >
                Explore All Services
                <ArrowRight size={20} />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
              Why Saket Construction Consultants?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCard
              icon={<Award className="w-8 h-8 text-moonstone-primary" />}
              title="11+ Years Experience"
              description="Proven track record with 126+ successful projects across Malviya Nagar and beyond."
            />
            <StatCard
              icon={<Award className="w-8 h-8 text-moonstone-primary" />}
              title="Award-Winning Design"
              description="Recognized with 4 industry awards for design excellence and innovation."
            />
            <StatCard
              icon={<Users className="w-8 h-8 text-moonstone-primary" />}
              title="Expert Team"
              description="3 dedicated professionals including 2 licensed architects working on your project."
            />
            <StatCard
              icon={<CheckCircle2 className="w-8 h-8 text-moonstone-primary" />}
              title="Client-Centric Approach"
              description="Timeless architecture rooted in contextual sensitivity"
            />
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-gradient-moonstone">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-8 md:p-12"
          >
            <p className="text-2xl md:text-3xl text-white font-bitter italic mb-6">
              "Working with Saket Construction Consultants was an exceptional experience.
              Their attention to detail and understanding of our vision resulted in a space
              that exceeded our expectations."
            </p>
            <div className="text-moonstone-light">
              <p className="font-semibold text-lg">Satisfied Client</p>
              <p className="text-sm">Residential Project, Malviya Nagar</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-neutral-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-neutral-300 mb-8 max-w-2xl mx-auto">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-moonstone-primary hover:bg-moonstone-dark text-white rounded-full font-semibold text-lg transition duration-200 inline-flex items-center gap-2"
              >
                Schedule a Consultation
                <ArrowRight size={24} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

// Service Card Component with Canvas Reveal
function ServiceCard({
  title,
  description,
  icon,
  colors,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  colors: number[][];
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="border border-neutral-200 group/canvas-card flex items-center justify-center max-w-sm w-full mx-auto p-6 relative h-[30rem] rounded-xl overflow-hidden bg-white"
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
              containerClassName="bg-neutral-900"
              colors={colors}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 text-center">
        <div className="text-moonstone-primary group-hover/canvas-card:text-white transition duration-200 mb-4 flex justify-center">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-neutral-900 group-hover/canvas-card:text-white transition duration-200 mb-4">
          {title}
        </h3>
        <p className="text-neutral-600 group-hover/canvas-card:text-neutral-200 transition duration-200">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

// Stat Card Component
function StatCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="bg-white p-6 rounded-xl shadow-lg"
    >
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-neutral-900 mb-2">{title}</h3>
      <p className="text-neutral-600">{description}</p>
    </motion.div>
  );
}
