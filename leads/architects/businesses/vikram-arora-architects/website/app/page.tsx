"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import { Boxes } from "@/components/ui/background-boxes";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { ArrowRight, Award, Users, Building2, CheckCircle } from "lucide-react";

export default function Home() {
  const beams = [
    {
      path: "M269 220.5H16.5C10.9772 220.5 6.5 224.977 6.5 230.5V398.5",
      gradientConfig: {
        initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
        animate: {
          x1: ["0%", "0%", "200%"],
          x2: ["0%", "0%", "180%"],
          y1: ["80%", "0%", "0%"],
          y2: ["100%", "20%", "20%"],
        },
        transition: {
          duration: 2,
          repeat: Infinity,
          repeatType: "loop" as const,
          ease: "linear",
          repeatDelay: 2,
          delay: Math.random() * 2,
        },
      },
      connectionPoints: [
        { cx: 6.5, cy: 398.5, r: 6 },
        { cx: 269, cy: 220.5, r: 6 },
      ],
    },
    {
      path: "M568 200H841C846.523 200 851 195.523 851 190V40",
      gradientConfig: {
        initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
        animate: {
          x1: ["20%", "100%", "100%"],
          x2: ["0%", "90%", "90%"],
          y1: ["80%", "80%", "-20%"],
          y2: ["100%", "100%", "0%"],
        },
        transition: {
          duration: 2,
          repeat: Infinity,
          repeatType: "loop" as const,
          ease: "linear",
          repeatDelay: 2,
          delay: Math.random() * 2,
        },
      },
      connectionPoints: [
        { cx: 851, cy: 34, r: 6.5 },
        { cx: 568, cy: 200, r: 6 },
      ],
    },
  ];

  const gradientColors = {
    start: "#4D5D53",
    middle: "#616D63",
    end: "#757D73",
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section with Vortex */}
      <section className="h-screen relative overflow-hidden">
        <Vortex
          backgroundColor="#F5F5F0"
          rangeY={800}
          particleCount={500}
          baseHue={144}
          className="flex items-center justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-feldgrau-900 mb-6">
                Vikram Arora Architects
              </h1>
              <p className="text-2xl md:text-3xl font-display text-feldgrau-600 mb-8">
                Redefining Urban Landscapes
              </p>
              <p className="text-lg md:text-xl text-feldgrau-700 max-w-3xl mx-auto mb-12 leading-relaxed">
                With 18 years of architectural excellence in Paschim Vihar, we
                transform visions into iconic structures. Specializing in
                Hospitality Design, Educational Spaces, and Sustainable
                Architecture.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="group px-8 py-4 bg-feldgrau text-white font-sans font-medium rounded hover:bg-feldgrau-600 transition-all flex items-center justify-center gap-2"
                >
                  Start Your Project
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
                <Link
                  href="/portfolio"
                  className="px-8 py-4 border-2 border-feldgrau text-feldgrau font-sans font-medium rounded hover:bg-feldgrau hover:text-white transition-all"
                >
                  View Portfolio
                </Link>
              </div>
            </motion.div>
          </div>
        </Vortex>
      </section>

      {/* Services Overview with Background Boxes */}
      <section className="relative min-h-screen overflow-hidden bg-feldgrau-50 flex items-center">
        <div className="absolute inset-0 w-full h-full bg-feldgrau-50 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />
        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-feldgrau-900 mb-4">
              What We Do
            </h2>
            <p className="text-lg text-feldgrau-600 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Hospitality Design",
                description:
                  "Create memorable hospitality experiences through architecture that delights guests and drives business.",
                icon: Building2,
              },
              {
                title: "Educational Spaces",
                description:
                  "Professional educational spaces services delivered with expertise and attention to detail.",
                icon: Users,
              },
              {
                title: "Sustainable Architecture",
                description:
                  "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
                icon: CheckCircle,
              },
              {
                title: "Healthcare Architecture",
                description:
                  "Professional healthcare architecture services delivered with expertise and attention to detail.",
                icon: Award,
              },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/80 backdrop-blur-sm p-8 rounded-lg border border-feldgrau-200 hover:border-feldgrau-400 transition-all hover:shadow-lg"
              >
                <service.icon className="w-12 h-12 text-feldgrau-600 mb-4" />
                <h3 className="text-2xl font-display text-feldgrau-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-feldgrau-600 mb-4">{service.description}</p>
                <Link
                  href="/services"
                  className="text-feldgrau-700 font-medium inline-flex items-center gap-2 hover:gap-3 transition-all"
                >
                  Learn More
                  <ArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-block px-8 py-4 bg-feldgrau text-white font-sans font-medium rounded hover:bg-feldgrau-600 transition-all"
            >
              Explore All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us with Pulse Beams */}
      <section className="relative">
        <PulseBeams
          beams={beams}
          gradientColors={gradientColors}
          className="bg-feldgrau-900 min-h-screen"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-white mb-6">
                Why Vikram Arora Architects?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
                {[
                  {
                    title: "18+ Years Experience",
                    description:
                      "Proven track record with 119+ successful projects across Paschim Vihar and beyond.",
                  },
                  {
                    title: "Award-Winning Design",
                    description:
                      "Committed to design excellence that exceeds industry standards.",
                  },
                  {
                    title: "Expert Team",
                    description:
                      "15 dedicated professionals including 8 licensed architects working on your project.",
                  },
                  {
                    title: "Client-Centric Approach",
                    description:
                      "Innovative solutions for modern living challenges.",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-left bg-white/5 backdrop-blur-sm p-6 rounded-lg border border-white/10"
                  >
                    <h3 className="text-xl font-display text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-feldgrau-200">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </PulseBeams>
      </section>

      {/* CTA Section */}
      <section className="bg-feldgrau-800 py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-feldgrau-200 mb-8 max-w-2xl mx-auto">
              Let's discuss your vision and bring it to life with exceptional
              architecture.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-feldgrau-900 font-sans font-medium rounded hover:bg-feldgrau-100 transition-all"
            >
              Schedule a Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
