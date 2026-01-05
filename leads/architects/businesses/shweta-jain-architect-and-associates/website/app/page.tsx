"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Building2, Heart, Lightbulb, Users, Star, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section with Animated Grid Pattern */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-persianrose-50 via-white to-persianrose-100">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
          )}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-6xl md:text-8xl font-bold text-gray-900 mb-6">
              <span className="bg-gradient-to-r from-persianrose-600 via-persianrose-500 to-persianrose-700 bg-clip-text text-transparent">
                Shweta Jain
              </span>
              <br />
              <span className="text-5xl md:text-6xl">Architect & Associates</span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto font-light"
            >
              Transforming Spaces with Traditional and Modern Design Elements
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                href="/portfolio"
                className="group bg-persianrose-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-persianrose-700 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                View Our Work
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="border-2 border-persianrose-600 text-persianrose-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-persianrose-50 transition-all flex items-center justify-center gap-2"
              >
                Get in Touch
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-persianrose-400 rounded-full flex justify-center p-2"
          >
            <div className="w-1 h-2 bg-persianrose-400 rounded-full"></div>
          </motion.div>
        </motion.div>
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
            <h2 className="font-heading text-5xl font-bold text-gray-900 mb-4">Our Expertise</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard
              title="Landscape Architecture"
              description="Creating harmonious outdoor environments that blend natural beauty with functional design"
              icon={<Building2 className="w-8 h-8" />}
              colors={[[254, 40, 162], [255, 109, 196]]}
            />
            <ServiceCard
              title="Heritage Conservation"
              description="Preserving historical significance while adapting spaces for contemporary use"
              icon={<Heart className="w-8 h-8" />}
              colors={[[196, 30, 126], [254, 40, 162]]}
            />
            <ServiceCard
              title="Interior Architecture"
              description="Crafting immersive interior experiences that reflect your unique personality"
              icon={<Lightbulb className="w-8 h-8" />}
              colors={[[255, 109, 196], [196, 30, 126]]}
            />
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-persianrose-600 font-semibold text-lg hover:gap-4 transition-all"
            >
              Explore All Services
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-persianrose-600 to-persianrose-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 grain opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard number="150+" label="Projects Completed" />
            <StatCard number="25+" label="Years Experience" />
            <StatCard number="40+" label="Awards Won" />
            <StatCard number="95%" label="Client Satisfaction" />
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-5xl font-bold text-gray-900 mb-4">Featured Projects</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Award-winning designs that push boundaries
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ProjectCard
              title="Commercial Excellence"
              category="Commercial"
              year="2024"
              image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
            />
            <ProjectCard
              title="Residential Harmony"
              category="Residential"
              year="2024"
              image="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
            />
            <ProjectCard
              title="Urban Innovation"
              category="Mixed Use"
              year="2023"
              image="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80"
            />
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="bg-persianrose-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-persianrose-700 transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-2"
            >
              View Full Portfolio
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-5xl font-bold text-gray-900 mb-4">Client Testimonials</h2>
            <p className="text-xl text-gray-600">What our clients say about us</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard
              quote="Exceptional attention to detail and innovative design solutions. They transformed our vision into reality beyond our expectations."
              author="Satisfied Client"
            />
            <TestimonialCard
              quote="Professional team that delivered on time and within budget. The final result exceeded all our expectations."
              author="Happy Homeowner"
            />
            <TestimonialCard
              quote="Outstanding creativity and technical expertise. They understood our needs perfectly and delivered a masterpiece."
              author="Corporate Client"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 to-gray-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 grain opacity-20"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-5xl font-bold mb-6">Ready to Start Your Project?</h2>
            <p className="text-xl mb-8 text-gray-300">
              Let's collaborate to bring your architectural vision to life
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-persianrose-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-persianrose-700 transition-all shadow-xl hover:shadow-2xl inline-flex items-center justify-center gap-2"
              >
                Schedule Consultation
                <ArrowRight />
              </Link>
              <a
                href="tel:+917065140066"
                className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all inline-flex items-center justify-center gap-2"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// Service Card Component with Canvas Reveal
function ServiceCard({ title, description, icon, colors }: any) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative border-2 border-gray-200 rounded-2xl p-8 hover:border-persianrose-400 transition-all duration-300 bg-white overflow-hidden group h-[350px] flex flex-col"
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
              containerClassName="bg-persianrose-900"
              colors={colors}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 flex flex-col h-full">
        <div className="w-16 h-16 rounded-full bg-persianrose-100 flex items-center justify-center mb-6 text-persianrose-600 group-hover:bg-white group-hover:text-white transition-colors">
          {icon}
        </div>
        <h3 className="font-heading text-2xl font-bold text-gray-900 mb-4 group-hover:text-white transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 group-hover:text-white/90 transition-colors">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

// Stat Card Component
function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <div className="text-5xl md:text-6xl font-bold mb-2">{number}</div>
      <div className="text-white/80 text-lg">{label}</div>
    </motion.div>
  );
}

// Project Card Component
function ProjectCard({ title, category, year, image }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
    >
      <div className="relative h-80">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <h3 className="font-heading text-2xl font-bold mb-2">{title}</h3>
        <div className="flex gap-3">
          <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
            {category}
          </span>
          <span className="px-3 py-1 bg-persianrose-600 rounded-full text-sm">
            {year}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// Testimonial Card Component
function TestimonialCard({ quote, author }: { quote: string; author: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-persianrose-400 transition-all hover:shadow-xl"
    >
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-persianrose-500 text-persianrose-500" />
        ))}
      </div>
      <p className="text-gray-700 italic mb-6 text-lg">"{quote}"</p>
      <p className="font-semibold text-gray-900">- {author}</p>
    </motion.div>
  );
}
