"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import {
  Building2,
  Landmark,
  Store,
  ArrowRight,
  Award,
  Users,
  Calendar,
  CheckCircle2
} from "lucide-react";

export default function Home() {
  return (
    <div className="page-transition">
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="black"
          rangeY={800}
          particleCount={500}
          baseHue={190}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 font-cinzel">
              Urban Urban Designers
            </h1>
            <p className="text-lg md:text-2xl text-white/90 mb-8 font-raleway max-w-2xl mx-auto">
              Transforming Spaces with Minimalist Design
            </p>
            <p className="text-base md:text-lg text-white/80 mb-10 font-raleway">
              Human-centric design focused on user experience. 25 years of architectural excellence in Greater Kailash.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <Link
                href="/portfolio"
                className="bg-pacific-500 hover:bg-pacific-600 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 font-raleway inline-flex items-center gap-2"
              >
                View Projects
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white/80 hover:bg-white/10 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 font-raleway"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-pacific-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Building2, value: "137+", label: "Projects Completed" },
              { icon: Calendar, value: "25", label: "Years Experience" },
              { icon: Award, value: "40+", label: "Awards Won" },
              { icon: Users, value: "95%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-pacific-100"
              >
                <stat.icon className="w-12 h-12 text-pacific-500 mb-4" />
                <h3 className="text-4xl font-bold text-pacific-800 mb-2 font-cinzel">
                  {stat.value}
                </h3>
                <p className="text-gray-600 font-raleway">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section with Canvas Reveal */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-cinzel">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-raleway">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Landscape Architecture",
                icon: Building2,
                description: "Expert landscape architecture solutions for your project",
                color: [[28, 169, 201]],
              },
              {
                title: "Heritage Conservation",
                icon: Landmark,
                description: "Expert heritage conservation solutions for your project",
                color: [[14, 122, 148]],
              },
              {
                title: "Commercial Spaces",
                icon: Store,
                description: "Expert commercial spaces solutions for your project",
                color: [[79, 195, 224]],
              },
            ].map((service, index) => (
              <ServiceCard key={index} {...service} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-pacific-600 hover:text-pacific-700 font-semibold font-raleway text-lg group"
            >
              View All Services
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Team Section with Animated Tooltips */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-pacific-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-cinzel">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-raleway mb-12">
              6 professionals dedicated to bringing your vision to life
            </p>
            <div className="flex justify-center">
              <AnimatedTooltip items={teamMembers} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-cinzel">
              Why Choose Us
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-raleway">
              Excellence in every detail
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "25 years of proven excellence",
              "Human-centric design approach",
              "Sustainable & eco-friendly solutions",
              "Award-winning portfolio",
              "On-time project delivery",
              "Comprehensive post-project support",
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4 p-6 bg-gradient-to-br from-pacific-50 to-white rounded-xl hover:shadow-lg transition-all duration-300"
              >
                <CheckCircle2 className="w-6 h-6 text-pacific-500 flex-shrink-0 mt-1" />
                <p className="text-gray-700 font-raleway text-lg">{benefit}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 animated-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-cinzel">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-white/90 mb-10 font-raleway">
              Let&apos;s collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-pacific-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl font-raleway"
              >
                Schedule Consultation
              </Link>
              <a
                href="tel:+911139321343"
                className="border-2 border-white text-white hover:bg-white/10 font-semibold py-4 px-8 rounded-lg transition-all duration-300 font-raleway"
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

// Service Card Component with Canvas Reveal
function ServiceCard({ title, icon: Icon, description, color, index }: any) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border-2 border-pacific-200 group/canvas-card flex items-center justify-center max-w-sm w-full mx-auto p-6 relative h-[30rem] rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
    >
      <div className="absolute h-10 w-10 -top-3 -left-3 border-t-2 border-l-2 border-pacific-400 rounded-tl-lg" />
      <div className="absolute h-10 w-10 -bottom-3 -left-3 border-b-2 border-l-2 border-pacific-400 rounded-bl-lg" />
      <div className="absolute h-10 w-10 -top-3 -right-3 border-t-2 border-r-2 border-pacific-400 rounded-tr-lg" />
      <div className="absolute h-10 w-10 -bottom-3 -right-3 border-b-2 border-r-2 border-pacific-400 rounded-br-lg" />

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
              containerClassName="bg-pacific-600"
              colors={color}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 text-center">
        <div className="transition duration-200 w-full mx-auto flex items-center justify-center mb-6">
          <Icon className="w-16 h-16 text-pacific-600 group-hover/canvas-card:text-white transition-colors" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4 font-cinzel group-hover/canvas-card:text-white transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 font-raleway group-hover/canvas-card:text-white/90 transition-colors">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

// Team Members Data
const teamMembers = [
  {
    id: 1,
    name: "Lead Architect",
    designation: "Principal Designer",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Senior Architect",
    designation: "Project Manager",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Design Specialist",
    designation: "Interior Designer",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Landscape Expert",
    designation: "Landscape Architect",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
  {
    id: 5,
    name: "Conservation Expert",
    designation: "Heritage Specialist",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop",
  },
  {
    id: 6,
    name: "Technical Lead",
    designation: "Structural Engineer",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
  },
];
