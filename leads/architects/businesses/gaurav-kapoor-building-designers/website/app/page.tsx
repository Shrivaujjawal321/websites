"use client";

import { Vortex } from "@/components/ui/vortex";
import Link from "next/link";
import { ArrowRight, Award, Users, Building2, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const services = [
    {
      title: "Residential Design",
      description: "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
      icon: Building2,
    },
    {
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise and attention to detail.",
      icon: Users,
    },
    {
      title: "Sustainable Architecture",
      description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
      icon: TrendingUp,
    },
  ];

  const stats = [
    { number: "16+", label: "Years Experience" },
    { number: "118+", label: "Projects Completed" },
    { number: "14", label: "Team Members" },
    { number: "3", label: "Industry Awards" },
  ];

  return (
    <div className="w-full">
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="#36454f"
          rangeY={800}
          particleCount={500}
          baseHue={200}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white mb-6 tracking-wider">
              GAURAV KAPOOR
              <br />
              BUILDING DESIGNERS
            </h1>
            <p className="font-display text-2xl md:text-3xl text-smoke mb-8 tracking-wide">
              Building With Passion
            </p>
            <p className="font-sans text-lg md:text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
              With 16 years of architectural excellence in Saket, we transform visions into iconic structures.
              Specializing in Residential Design, Healthcare Architecture, and Sustainable Architecture.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                href="/contact"
                className="px-8 py-4 bg-white text-charcoal font-sans font-semibold rounded-sm hover:bg-smoke hover:text-white transition-all duration-300 shadow-lg uppercase tracking-wider"
              >
                Start Your Project
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-sans font-semibold rounded-sm hover:bg-white hover:text-charcoal transition-all duration-300 uppercase tracking-wider"
              >
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-charcoal-800 border-y border-smoke/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-display text-5xl md:text-6xl text-white mb-2">
                  {stat.number}
                </div>
                <div className="font-sans text-sm md:text-base text-smoke uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-6xl text-white mb-4 tracking-wider">
              WHAT WE DO
            </h2>
            <p className="font-sans text-lg text-smoke max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-charcoal-800 p-8 border border-smoke/20 hover:border-smoke/40 transition-all duration-300 group"
              >
                <service.icon className="w-12 h-12 text-white mb-6 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-display text-2xl text-white mb-4 tracking-wide">
                  {service.title}
                </h3>
                <p className="font-sans text-smoke/80 leading-relaxed mb-6">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-charcoal font-sans font-semibold rounded-sm hover:bg-smoke hover:text-white transition-all duration-300 uppercase tracking-wider"
            >
              Explore All Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-charcoal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-6xl text-white mb-4 tracking-wider">
              WHY CHOOSE US?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "16+ Years Experience",
                description: "Proven track record with 118+ successful projects across Saket and beyond.",
              },
              {
                title: "Award-Winning Design",
                description: "Recognized with 3 industry awards for design excellence and innovation.",
              },
              {
                title: "Expert Team",
                description: "14 dedicated professionals including 2 licensed architects working on your project.",
              },
              {
                title: "Client-Centric Approach",
                description: "Innovative solutions for modern living challenges",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <Award className="w-12 h-12 text-white mb-4 mx-auto" />
                <h3 className="font-sans text-xl font-semibold text-white mb-3">
                  {item.title}
                </h3>
                <p className="font-sans text-smoke/80 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-charcoal border-t border-smoke/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-6xl text-white mb-6 tracking-wider">
              READY TO START YOUR PROJECT?
            </h2>
            <p className="font-sans text-lg md:text-xl text-smoke mb-12 max-w-2xl mx-auto">
              Let&apos;s discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-5 bg-white text-charcoal font-sans font-bold rounded-sm hover:bg-smoke hover:text-white transition-all duration-300 text-lg uppercase tracking-wider shadow-xl"
            >
              Schedule a Consultation
              <ArrowRight size={24} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
