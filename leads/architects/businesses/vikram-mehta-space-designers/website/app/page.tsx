"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Award, Users, Briefcase, TrendingUp } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Vortex } from "@/components/ui/vortex";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { useState } from "react";

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden bg-ebony-900">
        <Vortex
          backgroundColor="#555D50"
          rangeY={800}
          particleCount={500}
          baseHue={85}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
              Transforming Spaces with Minimalist Design
            </h1>
            <p className="font-sans text-xl md:text-2xl text-ebony-100 mb-12 max-w-2xl mx-auto">
              Creating architectural excellence that blends functionality with aesthetic appeal
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/portfolio">
                <Button size="lg" className="bg-white text-ebony-900 hover:bg-ebony-50 font-sans text-lg px-8 py-6 h-auto">
                  View Projects
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-ebony-900 font-sans text-lg px-8 py-6 h-auto">
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Services Section with Canvas Reveal */}
      <section className="py-24 bg-ebony-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-ebony-900 mb-4">
              Our Services
            </h2>
            <p className="font-sans text-xl text-ebony-600 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ServiceCard
              title="Interior Architecture"
              description="Expert interior architecture solutions for your project"
              index={0}
            />
            <ServiceCard
              title="Residential Design"
              description="Expert residential design solutions for your project"
              index={1}
            />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/services">
              <Button size="lg" variant="outline" className="font-sans">
                View All Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-ebony-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard icon={<Briefcase />} value="87+" label="Projects Completed" />
            <StatCard icon={<Users />} value="3" label="Team Members" />
            <StatCard icon={<TrendingUp />} value="10" label="Years Experience" />
            <StatCard icon={<Award />} value="100%" label="Client Satisfaction" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-ebony-800 to-ebony-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="font-sans text-xl text-ebony-200 mb-8 max-w-2xl mx-auto">
              Let&apos;s collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-white text-ebony-900 hover:bg-ebony-50 font-sans">
                  Schedule Consultation
                </Button>
              </Link>
              <a href="tel:+911161952421">
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-ebony-900 font-sans">
                  Call Now
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ title, description, index }: { title: string; description: string; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border-2 border-ebony-300 group relative h-96 flex items-center justify-center overflow-hidden rounded-lg bg-white"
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
              containerClassName="bg-ebony-800"
              colors={[[85, 93, 80], [127, 140, 115]]}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 text-center px-8">
        <h3 className="font-serif text-2xl md:text-3xl font-bold text-ebony-900 group-hover:text-white transition-colors duration-300 mb-4">
          {title}
        </h3>
        <p className="font-sans text-lg text-ebony-600 group-hover:text-ebony-100 transition-colors duration-300">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="inline-flex items-center justify-center w-16 h-16 mb-4 text-ebony-300">
        {React.cloneElement(icon as React.ReactElement, { size: 40 })}
      </div>
      <div className="font-serif text-4xl md:text-5xl font-bold mb-2">{value}</div>
      <div className="font-sans text-ebony-300">{label}</div>
    </motion.div>
  );
}
