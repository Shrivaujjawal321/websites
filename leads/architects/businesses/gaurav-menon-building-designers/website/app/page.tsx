"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { ArrowRight, Building2, Users, Award, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section with Canvas Reveal */}
      <HeroSection />

      {/* Services Overview */}
      <ServicesSection />

      {/* Why Choose Us */}
      <WhyChooseUsSection />

      {/* Testimonial */}
      <TestimonialSection />

      {/* CTA Section */}
      <CTASection />
    </div>
  );
}

function HeroSection() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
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
              containerClassName="bg-dark"
              colors={[
                [235, 150, 5], // #eb9605
                [198, 142, 23], // #c68e17
              ]}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white" />

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-vollkorn font-bold text-dark mb-4">
              Gaurav Menon
              <span className="block text-primary mt-2">Building Designers</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl font-vollkorn italic text-dark-light"
          >
            Designing Your Dreams
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg md:text-xl text-dark-lighter max-w-3xl mx-auto leading-relaxed"
          >
            With 20 years of architectural excellence in Saket, we transform visions into iconic structures.
            Specializing in Hospitality Design, Urban Planning, and Landscape Architecture.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <Link
              href="/contact"
              className="group px-8 py-4 bg-primary text-white rounded-md font-cabin font-semibold hover:bg-caramel transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/portfolio"
              className="px-8 py-4 border-2 border-primary text-primary rounded-md font-cabin font-semibold hover:bg-primary hover:text-white transition-all duration-300"
            >
              View Portfolio
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Hospitality Design",
      description:
        "Create memorable hospitality experiences through architecture that delights guests and drives business.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Urban Planning",
      description:
        "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Landscape Architecture",
      description:
        "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-dark mb-4">
            What We Do
          </h2>
          <p className="text-lg text-dark-lighter max-w-2xl mx-auto">
            Comprehensive architectural services tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border border-caramel/10 group hover:border-primary/30"
            >
              <div className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-vollkorn font-semibold text-dark mb-3">
                {service.title}
              </h3>
              <p className="text-dark-lighter leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-primary hover:text-caramel font-cabin font-semibold text-lg transition-colors duration-300"
          >
            Explore All Services
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
  const reasons = [
    {
      title: "20+ Years Experience",
      description: "Proven track record with 103+ successful projects across Saket and beyond.",
    },
    {
      title: "Award-Winning Design",
      description: "Committed to design excellence that exceeds industry standards.",
    },
    {
      title: "Expert Team",
      description: "11 dedicated professionals including 7 licensed architects working on your project.",
    },
    {
      title: "Client-Centric Approach",
      description: "Creating spaces that blend functionality with aesthetic appeal",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-dark mb-4">
            Why Gaurav Menon Building Designers?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex gap-4 items-start"
            >
              <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-vollkorn font-semibold text-dark mb-2">
                  {reason.title}
                </h3>
                <p className="text-dark-lighter">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialSection() {
  return (
    <section className="py-24 bg-dark text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-vollkorn font-bold mb-12">
            What Our Clients Say
          </h2>
          <blockquote className="text-xl md:text-2xl font-vollkorn italic mb-8 leading-relaxed">
            "Working with Gaurav Menon Building Designers was an exceptional experience. Their attention
            to detail and understanding of our vision resulted in a space that exceeded our expectations."
          </blockquote>
          <div className="border-t border-primary/30 pt-6">
            <p className="font-cabin font-semibold text-primary">Satisfied Client</p>
            <p className="text-gray-400">Residential Project, Saket</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-primary via-caramel to-primary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-vollkorn font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Let's discuss your vision and bring it to life with exceptional architecture.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-white text-primary rounded-md font-cabin font-bold text-lg hover:bg-dark hover:text-white transition-all duration-300 shadow-xl hover:shadow-2xl"
          >
            Schedule a Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
