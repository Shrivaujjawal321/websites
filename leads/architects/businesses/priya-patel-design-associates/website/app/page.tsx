"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Vortex } from '@/components/ui/vortex';
import { CanvasRevealEffect } from '@/components/ui/canvas-reveal-effect';
import { AnimatedTooltip } from '@/components/ui/animated-tooltip';
import { ArrowRight, Building2, Home, Hotel, Landmark, Award, Users, Briefcase, CheckCircle } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Vortex */}
      <section className="h-screen relative overflow-hidden">
        <Vortex
          backgroundColor="white"
          rangeY={800}
          particleCount={500}
          baseHue={340}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-gray-900 mb-6">
              Priya Patel Design Associates
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-4 font-body">
              Building Tomorrow's Landmarks
            </p>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto font-body">
              With 20 years of architectural excellence in Defence Colony, we transform visions into iconic structures that inspire, function flawlessly, and stand the test of time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-frenchrose-600 hover:bg-frenchrose-700 text-white rounded-full font-body font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
              >
                View Portfolio
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 border-2 border-frenchrose-600 text-frenchrose-600 hover:bg-frenchrose-50 rounded-full font-body font-semibold transition-all duration-200"
              >
                Schedule Consultation
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Services Section with Canvas Reveal */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">
              What We Do
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-body">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard
              icon={<Building2 className="w-12 h-12" />}
              title="Urban Planning"
              description="Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth."
              colors={[[246, 74, 138], [250, 138, 180]]}
            />
            <ServiceCard
              icon={<Home className="w-12 h-12" />}
              title="Residential Design"
              description="Transform your living spaces with thoughtful architecture that balances aesthetics, functionality, and lifestyle."
              colors={[[196, 48, 106], [246, 74, 138]]}
            />
            <ServiceCard
              icon={<Hotel className="w-12 h-12" />}
              title="Hospitality Design"
              description="Create memorable hospitality experiences through architecture that delights guests and drives business."
              colors={[[250, 138, 180], [253, 227, 235]]}
            />
            <ServiceCard
              icon={<Landmark className="w-12 h-12" />}
              title="Heritage Conservation"
              description="Preserve architectural heritage while adapting historic structures for contemporary use and relevance."
              colors={[[246, 74, 138], [196, 48, 106]]}
            />
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-frenchrose-600 hover:bg-frenchrose-700 text-white rounded-full font-body font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Explore All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-frenchrose-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard number="20+" label="Years Experience" />
            <StatCard number="45+" label="Projects Completed" />
            <StatCard number="5" label="Industry Awards" />
            <StatCard number="95%" label="Client Satisfaction" />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">
              Why Priya Patel Design Associates?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Award className="w-10 h-10 text-frenchrose-600" />}
              title="Award-Winning Design"
              description="Recognized with 5 industry awards for design excellence and innovation."
            />
            <FeatureCard
              icon={<Users className="w-10 h-10 text-frenchrose-600" />}
              title="Expert Team"
              description="7 dedicated professionals including licensed architects working on your project."
            />
            <FeatureCard
              icon={<Briefcase className="w-10 h-10 text-frenchrose-600" />}
              title="20+ Years Experience"
              description="Proven track record with 45+ successful projects across Defence Colony and beyond."
            />
            <FeatureCard
              icon={<CheckCircle className="w-10 h-10 text-frenchrose-600" />}
              title="Client-Centric Approach"
              description="Creating spaces that blend functionality with aesthetic appeal."
            />
          </div>
        </div>
      </section>

      {/* Team Section with Animated Tooltips */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 font-body mb-8">
              Expert architects dedicated to excellence
            </p>
            <div className="flex justify-center">
              <AnimatedTooltip items={teamMembers} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-frenchrose-600 to-frenchrose-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto font-body">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-white text-frenchrose-600 hover:bg-gray-100 rounded-full font-body font-semibold transition-all duration-200 shadow-lg"
              >
                Schedule Consultation
              </Link>
              <a
                href="tel:+919838740606"
                className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-frenchrose-600 rounded-full font-body font-semibold transition-all duration-200"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

// Service Card Component with Canvas Reveal
const ServiceCard = ({ icon, title, description, colors }: any) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative h-96 rounded-2xl border border-gray-200 overflow-hidden group cursor-pointer"
    >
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
              colors={colors}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 h-full flex flex-col items-center justify-center p-6 text-center">
        <div className="mb-4 text-frenchrose-600 group-hover:text-white transition-colors">
          {icon}
        </div>
        <h3 className="text-2xl font-heading font-bold text-gray-900 group-hover:text-white mb-3 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 group-hover:text-white font-body transition-colors">
          {description}
        </p>
      </div>
    </div>
  );
};

// Stat Card Component
const StatCard = ({ number, label }: any) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="text-center"
  >
    <div className="text-5xl md:text-6xl font-heading font-bold mb-2">{number}</div>
    <div className="text-lg font-body opacity-90">{label}</div>
  </motion.div>
);

// Feature Card Component
const FeatureCard = ({ icon, title, description }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-all duration-300"
  >
    <div className="mb-4">{icon}</div>
    <h3 className="text-xl font-heading font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 font-body">{description}</p>
  </motion.div>
);

// Team members data
const teamMembers = [
  {
    id: 1,
    name: "Priya Patel",
    designation: "Principal Architect",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    designation: "Senior Architect",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Anita Sharma",
    designation: "Design Lead",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Vikram Singh",
    designation: "Project Manager",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    id: 5,
    name: "Neha Gupta",
    designation: "Interior Designer",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
  },
];

export default HomePage;
