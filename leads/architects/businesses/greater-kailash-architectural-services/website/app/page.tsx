"use client";
import { Vortex } from "@/components/ui/vortex";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { IconCloud } from "@/components/ui/icon-cloud";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Building2,
  Trees,
  Award,
  Users,
  CheckCircle,
  ArrowRight,
  Lightbulb,
  Target,
  Palette,
  Layers
} from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  const services = [
    {
      title: "Commercial Spaces",
      description: "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
      icon: <Building2 size={48} />,
      color: "bg-primary",
    },
    {
      title: "Landscape Architecture",
      description: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
      icon: <Trees size={48} />,
      color: "bg-metallic-dark",
    },
  ];

  const expertise = [
    { icon: <Lightbulb size={32} />, name: "Innovation" },
    { icon: <Target size={32} />, name: "Precision" },
    { icon: <Palette size={32} />, name: "Design" },
    { icon: <Layers size={32} />, name: "Planning" },
    { icon: <Building2 size={32} />, name: "Architecture" },
    { icon: <Trees size={32} />, name: "Landscape" },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="#1a2633"
          rangeY={800}
          particleCount={500}
          baseHue={200}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <h1 className="text-white text-4xl md:text-7xl font-poppins font-bold mb-6">
              Greater Kailash <span className="text-primary">Architectural Services</span>
            </h1>
            <p className="text-metallic text-lg md:text-2xl font-manrope mb-8 max-w-3xl mx-auto">
              Designing Your Dreams with 8 years of architectural excellence in Defence Colony
            </p>
            <p className="text-white/80 text-base md:text-xl font-manrope mb-12 max-w-4xl mx-auto">
              Specializing in Commercial Spaces and Landscape Architecture, we create spaces that inspire,
              function flawlessly, and stand the test of time.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-primary hover:bg-primary-dark transition duration-200 rounded-md text-white font-manrope font-semibold shadow-lg flex items-center gap-2"
              >
                Start Your Project <ArrowRight size={20} />
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-4 border-2 border-metallic hover:border-primary text-white hover:text-primary transition duration-200 rounded-md font-manrope font-semibold"
              >
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Services Section with Canvas Reveal */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-dark mb-4">
              What We Do
            </h2>
            <p className="text-xl text-dark/60 font-manrope max-w-3xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
                className="relative border-2 border-dark/10 hover:border-primary/50 group flex items-center justify-center max-w-2xl w-full mx-auto p-8 h-[30rem] rounded-lg overflow-hidden transition-all duration-300"
              >
                <AnimatePresence>
                  {hoveredService === index && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-full w-full absolute inset-0"
                    >
                      <CanvasRevealEffect
                        animationSpeed={3}
                        containerClassName={index === 0 ? "bg-primary" : "bg-metallic-dark"}
                        colors={index === 0 ? [[70, 130, 180]] : [[176, 196, 222]]}
                        dotSize={2}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="relative z-20 text-center">
                  <motion.div
                    className="text-primary group-hover:text-white transition duration-200 mb-6 flex justify-center"
                    whileHover={{ scale: 1.1 }}
                  >
                    {service.icon}
                  </motion.div>
                  <h3 className="text-dark group-hover:text-white text-2xl font-poppins font-bold mb-4 transition duration-200">
                    {service.title}
                  </h3>
                  <p className="text-dark/70 group-hover:text-white/90 font-manrope transition duration-200">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-manrope font-semibold text-lg"
            >
              Explore All Services <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Expertise Section with Icon Cloud */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-4">
              Our Expertise
            </h2>
            <p className="text-xl text-metallic font-manrope max-w-3xl mx-auto">
              A holistic approach to architectural excellence
            </p>
          </motion.div>

          <div className="relative h-[500px] w-full max-w-4xl mx-auto">
            <IconCloud icons={expertise} className="h-full w-full" />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-dark mb-4">
              Why Greater Kailash Architectural Services?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "8+ Years Experience",
                description: "Proven track record with 77+ successful projects across Defence Colony and beyond.",
                icon: <Award size={40} className="text-primary" />,
              },
              {
                title: "Award-Winning Design",
                description: "Recognized with 1 industry award for design excellence and innovation.",
                icon: <Award size={40} className="text-primary" />,
              },
              {
                title: "Expert Team",
                description: "5 dedicated professionals including 4 licensed architects working on your project.",
                icon: <Users size={40} className="text-primary" />,
              },
              {
                title: "Client-Centric Approach",
                description: "Innovative solutions for modern living challenges",
                icon: <CheckCircle size={40} className="text-primary" />,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white border-2 border-dark/10 hover:border-primary/50 p-8 rounded-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-poppins font-bold text-dark mb-3">
                  {item.title}
                </h3>
                <p className="text-dark/70 font-manrope">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-white/90 font-manrope mb-8 max-w-3xl mx-auto">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary hover:bg-metallic transition duration-200 rounded-md font-manrope font-semibold text-lg shadow-lg"
            >
              Schedule a Consultation <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
