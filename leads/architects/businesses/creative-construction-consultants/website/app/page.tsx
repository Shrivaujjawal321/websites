"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Award, Users, Building2, CheckCircle } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { PulseBeams } from "@/components/ui/pulse-beams";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <AnimatedGrid className="absolute inset-0 z-0" />
        <PulseBeams className="z-10" />

        <div className="container-custom px-6 md:px-12 relative z-20">
          <motion.div
            initial="initial"
            animate="animate"
            variants={stagger}
            className="max-w-5xl mx-auto text-center"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl lg:text-8xl font-cardo font-bold mb-6 text-white"
            >
              Creative Construction <span className="text-gradient">Consultants</span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-charcoal-200 mb-8 max-w-3xl mx-auto"
            >
              Where Vision Meets Structure
            </motion.p>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-charcoal-300 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              With 22 years of architectural excellence in Defence Colony, we transform visions into iconic structures.
              Specializing in Urban Planning, Educational Spaces, and Heritage Conservation.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/contact/">
                <button className="btn-primary group">
                  Start Your Project
                  <ArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </button>
              </Link>
              <Link href="/portfolio/">
                <button className="btn-outline">View Portfolio</button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-coral-500 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-coral-500 rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding bg-charcoal-900 relative overflow-hidden">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-cardo font-bold mb-4 text-white">
              What We Do
            </h2>
            <p className="text-xl text-charcoal-300 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Urban Planning",
                description: "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
                icon: Building2
              },
              {
                title: "Educational Spaces",
                description: "Professional educational spaces services delivered with expertise and attention to detail.",
                icon: Award
              },
              {
                title: "Heritage Conservation",
                description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
                icon: CheckCircle
              },
              {
                title: "Landscape Architecture",
                description: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
                icon: Users
              }
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card group hover:scale-105"
              >
                <service.icon className="text-coral-500 mb-4" size={48} />
                <h3 className="text-2xl font-cardo font-bold mb-3 text-white">{service.title}</h3>
                <p className="text-charcoal-300 mb-4">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link href="/services/">
              <button className="btn-secondary group">
                Explore All Services
                <ArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding relative overflow-hidden">
        <PulseBeams className="opacity-30" beamCount={3} />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-cardo font-bold mb-4 text-white">
              Why Creative Construction Consultants?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                stat: "22+",
                label: "Years Experience",
                description: "Proven track record with 49+ successful projects across Defence Colony and beyond."
              },
              {
                stat: "4",
                label: "Industry Awards",
                description: "Recognized for design excellence and innovation."
              },
              {
                stat: "15",
                label: "Expert Team",
                description: "Dedicated professionals including 8 licensed architects working on your project."
              },
              {
                stat: "49+",
                label: "Projects Completed",
                description: "Timeless architecture rooted in contextual sensitivity."
              }
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-cardo font-bold text-gradient mb-2">
                  {item.stat}
                </div>
                <h3 className="text-xl font-cardo font-bold text-white mb-2">{item.label}</h3>
                <p className="text-charcoal-300">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-cardo font-bold mb-12 text-white">
              What Our Clients Say
            </h2>
            <blockquote className="text-2xl md:text-3xl font-cardo italic text-charcoal-200 mb-8">
              &ldquo;Working with Creative Construction Consultants was an exceptional experience. Their attention to detail
              and understanding of our vision resulted in a space that exceeded our expectations.&rdquo;
            </blockquote>
            <div className="text-charcoal-300">
              <p className="font-semibold text-white">Satisfied Client</p>
              <p>Residential Project, Defence Colony</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding relative overflow-hidden">
        <AnimatedGrid className="absolute inset-0 opacity-20" />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-6xl font-cardo font-bold mb-6 text-white">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-charcoal-300 mb-12">
              Let&apos;s discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link href="/contact/">
              <button className="btn-primary text-lg group">
                Schedule a Consultation
                <ArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" size={24} />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
