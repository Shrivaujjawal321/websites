"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Award, Users, Building2, CheckCircle2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Vortex } from '@/components/ui/vortex';
import { Boxes } from '@/components/ui/background-boxes';
import { AnimatedGrid } from '@/components/ui/animated-grid';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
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

      {/* Hero Section with Vortex */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-zomp-900 via-zomp-700 to-zomp-600">
        <Vortex
          backgroundColor="transparent"
          rangeY={800}
          particleCount={500}
          baseHue={165}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <motion.h1
              className="heading-xl text-white mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Ritu Sharma Construction Consultants
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-white/90 mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Building Tomorrow&apos;s Landmarks
            </motion.p>
            <motion.p
              className="text-base md:text-lg text-white/80 mb-10 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              With 16 years of architectural excellence in Preet Vihar, we transform visions into iconic structures.
              Specializing in Educational Spaces and Commercial Spaces, we create spaces that inspire, function flawlessly,
              and stand the test of time.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Link href="/contact" className="btn-primary bg-white text-zomp-700 hover:bg-zomp-50 flex items-center gap-2">
                Start Your Project
                <ArrowRight size={18} />
              </Link>
              <Link href="/portfolio" className="btn-secondary border-white text-white hover:bg-white/10">
                View Portfolio
              </Link>
            </motion.div>
          </motion.div>
        </Vortex>
      </section>

      {/* Stats Section with Animated Grid Background */}
      <section className="relative section-padding bg-white overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <AnimatedGrid gridSize={60} />
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { icon: Building2, value: '122+', label: 'Projects Completed' },
              { icon: Award, value: '16+', label: 'Years Experience' },
              { icon: Users, value: '13', label: 'Expert Team' },
              { icon: CheckCircle2, value: '265K+', label: 'Sq.Ft Designed' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center"
              >
                <stat.icon className="w-12 h-12 mx-auto mb-4 text-zomp-600" />
                <h3 className="heading-md text-zomp-700 mb-2">{stat.value}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg text-gray-900 mb-4">What We Do</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Educational Spaces',
                description: 'Professional educational spaces services delivered with expertise and attention to detail.',
                features: ['Comprehensive design documentation', '3D visualizations and renderings', 'Technical drawings and specifications', 'Project coordination and supervision'],
              },
              {
                title: 'Commercial Spaces',
                description: 'Create dynamic commercial environments that inspire productivity and reflect corporate values.',
                features: ['Brand-aligned workspace design', 'Functional space planning', 'Sustainable solutions', 'Modern aesthetics'],
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow"
              >
                <h3 className="heading-sm text-zomp-700 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-zomp-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link href="/services" className="btn-primary inline-flex items-center gap-2">
              Explore All Services
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section with Background Boxes */}
      <section className="relative section-padding overflow-hidden bg-zomp-50">
        <div className="absolute inset-0 w-full h-full">
          <Boxes />
          <div className="absolute inset-0 w-full h-full bg-zomp-50 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        </div>

        <div className="container-custom relative z-30">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg text-gray-900 mb-4">Why Ritu Sharma Construction Consultants?</h2>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              {
                title: '16+ Years Experience',
                description: 'Proven track record with 122+ successful projects across Preet Vihar and beyond.',
              },
              {
                title: 'Award-Winning Design',
                description: 'Recognized with industry awards for design excellence and innovation.',
              },
              {
                title: 'Expert Team',
                description: '13 dedicated professionals including 7 licensed architects working on your project.',
              },
              {
                title: 'Client-Centric Approach',
                description: 'Innovative solutions for modern living challenges',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg"
              >
                <h3 className="heading-sm text-zomp-700 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="section-padding bg-gradient-to-br from-zomp-700 to-zomp-900 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="heading-lg mb-8">What Our Clients Say</h2>
            <blockquote className="text-xl md:text-2xl italic mb-8">
              &ldquo;Working with Ritu Sharma Construction Consultants was an exceptional experience.
              Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations.&rdquo;
            </blockquote>
            <div className="border-t border-white/30 pt-6">
              <p className="font-semibold text-lg">Satisfied Client</p>
              <p className="text-white/80">Residential Project, Preet Vihar</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-zomp-600 to-zomp-800 rounded-2xl p-12 text-center text-white"
          >
            <h2 className="heading-lg mb-4">Ready to Start Your Project?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Let&apos;s discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link href="/contact" className="btn-primary bg-white text-zomp-700 hover:bg-zomp-50 inline-flex items-center gap-2">
              Schedule a Consultation
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
