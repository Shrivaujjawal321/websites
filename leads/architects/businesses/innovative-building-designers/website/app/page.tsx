"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, Users, Building2, Target } from "lucide-react";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";

export default function Home() {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Hero Section with Canvas Reveal */}
      <section
        className="relative h-screen flex items-center justify-center overflow-hidden bg-cerise-50"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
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
                containerClassName="bg-cerise-50"
                colors={[
                  [222, 49, 99],
                  [196, 30, 58],
                ]}
                dotSize={2}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold font-heading text-cherry-700 mb-6">
              Innovative Building Designers
            </h1>
            <p className="text-2xl md:text-3xl font-heading text-cerise-600 mb-4">
              Building Tomorrow's Landmarks
            </p>
            <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-8 font-body">
              With 15 years of architectural excellence in Paschim Vihar, we transform visions into iconic structures that inspire, function flawlessly, and stand the test of time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/contact"
                className="group bg-cerise-600 text-white px-8 py-4 rounded-full font-semibold font-body text-lg hover:bg-cherry-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                Start Your Project
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link
                href="/portfolio"
                className="border-2 border-cerise-600 text-cerise-600 px-8 py-4 rounded-full font-semibold font-body text-lg hover:bg-cerise-50 transition-all"
              >
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute inset-0 [mask-image:radial-gradient(600px_at_center,white,transparent)] bg-cerise-100/30 dark:bg-cerise-900/10" />
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-cherry-700 mb-4">
              What We Do
            </h2>
            <p className="text-xl text-gray-600 font-body">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Sustainable Architecture",
                description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
                icon: "🌿",
              },
              {
                title: "Healthcare Architecture",
                description: "Professional healthcare architecture services delivered with expertise and attention to detail.",
                icon: "🏥",
              },
              {
                title: "Heritage Conservation",
                description: "Preserve architectural heritage while adapting historic structures for contemporary use.",
                icon: "🏛️",
              },
              {
                title: "Residential Design",
                description: "Transform your living spaces with thoughtful residential architecture that balances aesthetics and functionality.",
                icon: "🏠",
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-cerise-50 p-6 rounded-2xl hover:shadow-xl transition-shadow border border-cerise-100"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold font-heading text-cherry-700 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 font-body">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-cerise-600 font-semibold font-body text-lg hover:text-cherry-700 transition-colors"
            >
              Explore All Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-b from-cerise-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-cherry-700 mb-4">
              Why Innovative Building Designers?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Award className="w-12 h-12 text-cerise-600" />,
                title: "15+ Years Experience",
                description: "Proven track record with 147+ successful projects across Paschim Vihar and beyond.",
              },
              {
                icon: <Target className="w-12 h-12 text-cerise-600" />,
                title: "Award-Winning Design",
                description: "Recognized with 2 industry awards for design excellence and innovation.",
              },
              {
                icon: <Users className="w-12 h-12 text-cerise-600" />,
                title: "Expert Team",
                description: "5 dedicated professionals including 4 licensed architects working on your project.",
              },
              {
                icon: <Building2 className="w-12 h-12 text-cerise-600" />,
                title: "Client-Centric Approach",
                description: "Innovative solutions for modern living challenges.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="flex justify-center mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold font-heading text-cherry-700 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 font-body">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-cherry-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="text-6xl mb-8">"</div>
              <p className="text-2xl md:text-3xl font-body mb-8 leading-relaxed">
                Working with Innovative Building Designers was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations.
              </p>
              <div className="border-t border-cerise-300 pt-6">
                <p className="font-semibold font-heading text-xl">Satisfied Client</p>
                <p className="text-cerise-200 font-body">Residential Project, Paschim Vihar</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-cerise-600 to-cherry-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl font-body mb-8 max-w-2xl mx-auto">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-cerise-600 px-8 py-4 rounded-full font-semibold font-body text-lg hover:bg-cerise-50 transition-all shadow-lg hover:shadow-xl"
            >
              Schedule a Consultation
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
