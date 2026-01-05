"use client";

import Link from "next/link";
import { Boxes } from "@/components/ui/background-boxes";
import { motion } from "framer-motion";
import { ArrowRight, Award, Users, Building2 } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-screen w-full overflow-hidden bg-dark flex flex-col items-center justify-center pt-20">
        <div className="absolute inset-0 w-full h-full bg-dark z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-gold mb-6"
          >
            Deepa Menon Planning Consultants
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-2xl md:text-3xl text-cream mb-4"
          >
            Redefining Urban Landscapes
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-sans text-base md:text-lg text-cream/80 mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            With 20 years of architectural excellence in Punjabi Bagh, we transform visions into iconic structures.
            Specializing in Healthcare Architecture and Sustainable Architecture, we create spaces that inspire,
            function flawlessly, and stand the test of time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="/contact"
              className="group px-8 py-4 bg-gold text-dark font-sans font-semibold rounded-sm hover:bg-gold/90 transition-all duration-300 flex items-center gap-2"
            >
              Start Your Project
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link
              href="/portfolio"
              className="px-8 py-4 bg-transparent border-2 border-cream text-cream font-sans font-semibold rounded-sm hover:bg-cream hover:text-dark transition-all duration-300"
            >
              View Portfolio
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-dark mb-4">
              Why Deepa Menon Planning Consultants?
            </h2>
            <p className="font-sans text-lg text-dark/70 max-w-2xl mx-auto">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Building2 size={40} />,
                title: "20+ Years Experience",
                description: "Proven track record with 61+ successful projects across Punjabi Bagh and beyond.",
              },
              {
                icon: <Award size={40} />,
                title: "Award-Winning Design",
                description: "Recognized with 1 industry awards for design excellence and innovation.",
              },
              {
                icon: <Users size={40} />,
                title: "Expert Team",
                description: "12 dedicated professionals including 7 licensed architects working on your project.",
              },
              {
                icon: <Building2 size={40} />,
                title: "Client-Centric Approach",
                description: "Creating spaces that blend functionality with aesthetic appeal.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-sm shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="text-gold mb-4">{item.icon}</div>
                <h3 className="font-serif text-xl font-semibold text-dark mb-3">
                  {item.title}
                </h3>
                <p className="font-sans text-dark/70 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 md:py-32 bg-dark text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gold mb-4">
              What We Do
            </h2>
            <p className="font-sans text-lg text-cream/80 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {[
              {
                title: "Healthcare Architecture",
                description: "Professional healthcare architecture services delivered with expertise and attention to detail.",
              },
              {
                title: "Sustainable Architecture",
                description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-dark-light p-8 rounded-sm border border-gold/20 hover:border-gold/40 transition-colors duration-300"
              >
                <h3 className="font-serif text-2xl font-semibold text-gold mb-4">
                  {service.title}
                </h3>
                <p className="font-sans text-cream/80 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-dark font-sans font-semibold rounded-sm hover:bg-gold/90 transition-all duration-300"
            >
              Explore All Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 md:py-32 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-dark mb-12">
            What Our Clients Say
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-sm shadow-sm"
          >
            <p className="font-serif text-xl md:text-2xl text-dark/80 italic mb-8 leading-relaxed">
              "Working with Deepa Menon Planning Consultants was an exceptional experience. Their attention to detail
              and understanding of our vision resulted in a space that exceeded our expectations."
            </p>
            <div className="font-sans">
              <p className="text-dark font-semibold">Satisfied Client</p>
              <p className="text-dark/60 text-sm">Residential Project, Punjabi Bagh</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gold text-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="font-sans text-lg mb-8 opacity-90">
            Let's discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-dark text-cream font-sans font-semibold rounded-sm hover:bg-dark-light transition-all duration-300"
          >
            Schedule a Consultation
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </>
  );
}
