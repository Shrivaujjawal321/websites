"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { Building2, Users, Award, Target } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Canvas Reveal */}
      <HeroSection />

      {/* Services Overview */}
      <ServicesSection />

      {/* Why Choose Us */}
      <WhyChooseUsSection />

      {/* CTA Section */}
      <CTASection />
    </div>
  );
}

function HeroSection() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-text"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Canvas Reveal Effect */}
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
              containerClassName="bg-dark-text"
              colors={[
                [205, 127, 50], // bronze
                [212, 175, 55], // gold
              ]}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-text/50 via-dark-text/70 to-dark-text z-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-playfair font-bold text-ivory mb-6">
            Design That Defines Living
          </h1>
          <p className="text-xl md:text-2xl text-warm-white/90 font-worksans max-w-3xl mx-auto mb-8">
            With 20 years of architectural excellence in South Extension,
            Defence Colony Space Designers transforms visions into iconic
            structures through sustainable design.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/contact"
              className="bg-accent-bronze text-ivory px-8 py-4 rounded-md font-worksans font-semibold hover:bg-accent-gold transition-all transform hover:scale-105 shadow-lg"
            >
              Start Your Project
            </Link>
            <Link
              href="/portfolio"
              className="border-2 border-ivory text-ivory px-8 py-4 rounded-md font-worksans font-semibold hover:bg-ivory hover:text-dark-text transition-all"
            >
              View Portfolio
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-playfair font-bold text-accent-bronze">
                148+
              </div>
              <div className="text-sm text-warm-white/80 font-worksans mt-2">
                Projects Completed
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-playfair font-bold text-accent-bronze">
                20+
              </div>
              <div className="text-sm text-warm-white/80 font-worksans mt-2">
                Years Experience
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-playfair font-bold text-accent-bronze">
                87K+
              </div>
              <div className="text-sm text-warm-white/80 font-worksans mt-2">
                Sq.ft Designed
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      title: "Urban Planning",
      description:
        "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
      icon: Building2,
    },
    {
      title: "Interior Architecture",
      description:
        "Professional interior architecture services delivered with expertise and attention to detail.",
      icon: Target,
    },
    {
      title: "Hospitality Design",
      description:
        "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      icon: Award,
    },
  ];

  return (
    <section className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-dark-text mb-4">
            What We Do
          </h2>
          <p className="text-lg text-dark-text/70 font-worksans max-w-2xl mx-auto">
            Comprehensive architectural services tailored to your needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-ivory p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow group"
            >
              <service.icon className="w-12 h-12 text-accent-bronze mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-playfair font-bold text-dark-text mb-4">
                {service.title}
              </h3>
              <p className="text-dark-text/70 font-worksans">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-block text-accent-bronze font-worksans font-semibold hover:text-accent-gold transition-colors"
          >
            Explore All Services →
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
  const features = [
    {
      title: "20+ Years Experience",
      description:
        "Proven track record with 148+ successful projects across South Extension and beyond.",
      icon: Award,
    },
    {
      title: "Award-Winning Design",
      description:
        "Committed to design excellence that exceeds industry standards.",
      icon: Target,
    },
    {
      title: "Expert Team",
      description:
        "10 dedicated professionals including 7 licensed architects working on your project.",
      icon: Users,
    },
    {
      title: "Client-Centric Approach",
      description:
        "Sustainable design that respects environment and culture.",
      icon: Building2,
    },
  ];

  return (
    <section className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-dark-text mb-4">
            Why Defence Colony Space Designers?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-bronze/10 rounded-full mb-4">
                <feature.icon className="w-8 h-8 text-accent-bronze" />
              </div>
              <h3 className="text-xl font-playfair font-bold text-dark-text mb-2">
                {feature.title}
              </h3>
              <p className="text-dark-text/70 font-worksans text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-dark-text text-ivory">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-warm-white/90 font-worksans mb-8">
            Let&apos;s discuss your vision and bring it to life with exceptional
            architecture.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-accent-bronze text-ivory px-10 py-4 rounded-md font-worksans font-semibold hover:bg-accent-gold transition-all transform hover:scale-105 shadow-lg"
          >
            Schedule a Consultation
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
