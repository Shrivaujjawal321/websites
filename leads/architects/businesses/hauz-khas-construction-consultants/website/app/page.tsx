"use client";

import Link from "next/link";
import { Boxes } from "@/components/ui/background-boxes";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Building2, Users, Award, Lightbulb, ArrowRight } from "lucide-react";

export default function Home() {
  const services = [
    {
      title: "Urban Planning",
      description: "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
      icon: Building2,
    },
    {
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      icon: Lightbulb,
    },
    {
      title: "Educational Spaces",
      description: "Professional educational spaces services delivered with expertise and attention to detail.",
      icon: Users,
    },
    {
      title: "Interior Architecture",
      description: "Professional interior architecture services delivered with expertise and attention to detail.",
      icon: Award,
    },
  ];

  const stats = [
    { number: "16+", label: "Years Experience" },
    { number: "53+", label: "Projects Completed" },
    { number: "12", label: "Team Members" },
    { number: "368K+", label: "Sq.ft Designed" },
  ];

  return (
    <>
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ivory">
        <div className="absolute inset-0 w-full h-full bg-ivory z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-30 container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className={cn("text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-dark mb-6 leading-tight")}>
              Hauz Khas Construction<br />Consultants
            </h1>
            <p className="text-xl md:text-2xl text-dark/70 font-body mb-8 max-w-3xl mx-auto">
              Crafting Architectural Excellence
            </p>
            <p className="text-lg text-dark/60 font-body mb-12 max-w-2xl mx-auto">
              With 16 years of architectural excellence in Rohini, we transform visions into iconic structures.
              Specializing in Urban Planning, Hospitality Design, and Educational Spaces.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-dark text-cream px-8 py-4 rounded-md font-body font-semibold hover:bg-dark/90 transition-all duration-300 hover:shadow-xl inline-flex items-center justify-center group"
              >
                Start Your Project
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link
                href="/portfolio"
                className="bg-transparent border-2 border-dark text-dark px-8 py-4 rounded-md font-body font-semibold hover:bg-dark hover:text-cream transition-all duration-300 inline-flex items-center justify-center"
              >
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-heading font-bold text-dark mb-2">
                  {stat.number}
                </div>
                <div className="text-dark/60 font-body">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-ivory">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark mb-4">
              What We Do
            </h2>
            <p className="text-xl text-dark/70 font-body max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-cream p-8 rounded-lg hover:shadow-xl transition-all duration-300 border border-dark/10 group hover:-translate-y-2"
              >
                <service.icon className="w-12 h-12 text-dark mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-heading font-bold text-dark mb-3">
                  {service.title}
                </h3>
                <p className="text-dark/70 font-body text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center text-dark font-body font-semibold hover:opacity-70 transition-opacity group"
            >
              Explore All Services
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark mb-4">
              Why Hauz Khas Construction Consultants?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "16+ Years Experience",
                description: "Proven track record with 53+ successful projects across Rohini and beyond.",
              },
              {
                title: "Award-Winning Design",
                description: "Recognized with industry awards for design excellence and innovation.",
              },
              {
                title: "Expert Team",
                description: "12 dedicated professionals including 8 licensed architects working on your project.",
              },
              {
                title: "Client-Centric Approach",
                description: "Creating spaces that blend functionality with aesthetic appeal.",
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
                <h3 className="text-xl font-heading font-bold text-dark mb-3">
                  {item.title}
                </h3>
                <p className="text-dark/70 font-body text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-dark text-cream">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-cream/70 font-body mb-8 max-w-2xl mx-auto">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="bg-cream text-dark px-10 py-5 rounded-md font-body font-semibold hover:bg-cream/90 transition-all duration-300 inline-flex items-center justify-center group text-lg hover:shadow-2xl"
            >
              Schedule a Consultation
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={24} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
