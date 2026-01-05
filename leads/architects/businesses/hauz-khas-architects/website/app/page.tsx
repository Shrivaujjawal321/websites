"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Users, Building2, CheckCircle } from "lucide-react";

export default function Home() {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="pt-20">
      {/* Hero Section with Canvas Reveal */}
      <section
        className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-dark"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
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
                containerClassName="bg-dark"
                colors={[
                  [255, 153, 102],
                  [255, 102, 0],
                ]}
                dotSize={2}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark/50 to-dark" />

        <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
              Hauz Khas Architects
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl text-tangerine-400 mb-8 font-light">
              Transforming Ideas Into Reality
            </p>
            <p className="text-lg text-white/80 max-w-3xl mx-auto mb-12 leading-relaxed">
              With 16 years of architectural excellence in Defence Colony, we transform visions into iconic structures. Specializing in Heritage Conservation, Educational Spaces, and Healthcare Architecture.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="text-lg px-8 py-6 bg-tangerine-400 hover:bg-tangerine-500">
                  Start Your Project
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-white text-white hover:bg-white/10">
                  View Portfolio
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Building2, label: "Projects Completed", value: "149+" },
              { icon: Users, label: "Expert Team", value: "13" },
              { icon: Award, label: "Years Experience", value: "16+" },
              { icon: CheckCircle, label: "Happy Clients", value: "100%" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <stat.icon className="w-12 h-12 text-tangerine-400 mx-auto mb-4" />
                <h3 className="text-3xl md:text-4xl font-bold text-dark mb-2">
                  {stat.value}
                </h3>
                <p className="text-dark/60">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
              What We Do
            </h2>
            <p className="text-xl text-dark/60 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Heritage Conservation",
                description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
              },
              {
                title: "Educational Spaces",
                description: "Professional educational spaces services delivered with expertise and attention to detail.",
              },
              {
                title: "Healthcare Architecture",
                description: "Professional healthcare architecture services delivered with expertise and attention to detail.",
              },
              {
                title: "Hospitality Design",
                description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                <h3 className="text-xl font-bold text-dark mb-4">
                  {service.title}
                </h3>
                <p className="text-dark/60 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button size="lg" className="bg-tangerine-400 hover:bg-tangerine-500">
                Explore All Services
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
              Why Hauz Khas Architects?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "16+ Years Experience",
                description: "Proven track record with 149+ successful projects across Defence Colony and beyond.",
              },
              {
                title: "Award-Winning Design",
                description: "Recognized with industry awards for design excellence and innovation.",
              },
              {
                title: "Expert Team",
                description: "13 dedicated professionals including 2 licensed architects working on your project.",
              },
              {
                title: "Client-Centric Approach",
                description: "Sustainable design that respects environment and culture.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-tangerine-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-8 h-8 bg-tangerine-400 rounded-full" />
                </div>
                <h3 className="text-xl font-bold text-dark mb-4">
                  {item.title}
                </h3>
                <p className="text-dark/60 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              What Our Clients Say
            </h2>
            <blockquote className="text-xl md:text-2xl text-white/90 italic leading-relaxed mb-8">
              "Working with Hauz Khas Architects was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations."
            </blockquote>
            <div className="text-tangerine-400">
              <p className="font-semibold text-lg">Satisfied Client</p>
              <p className="text-white/60">Residential Project, Defence Colony</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-tangerine-400 to-tangerine-500 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-tangerine-500 hover:bg-white/90 text-lg px-8 py-6">
                Schedule a Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
