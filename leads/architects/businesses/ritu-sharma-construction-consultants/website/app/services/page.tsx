"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, GraduationCap, Building2, Users, Target, Clock, Award } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Boxes } from '@/components/ui/background-boxes';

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

export default function Services() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-zomp-900 via-zomp-700 to-zomp-600">
        <div className="container-custom relative z-10 text-center pt-32 pb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="heading-xl text-white mb-6"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-white/90 max-w-2xl mx-auto"
          >
            From concept to completion, we deliver excellence at every stage
          </motion.p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-lg text-gray-700 text-center leading-relaxed"
            >
              At Ritu Sharma Construction Consultants, we offer a complete range of architectural services
              tailored to meet diverse project requirements. With 16 years of experience and 122+ successful
              projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Educational Spaces Service */}
      <section id="educational" className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-zomp-100 rounded-full mb-6">
                <GraduationCap className="w-8 h-8 text-zomp-700" />
              </div>
              <h2 className="heading-lg text-gray-900 mb-6">Educational Spaces</h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Professional educational spaces services delivered with expertise, innovation, and attention
                to detail that defines Ritu Sharma Construction Consultants.
              </p>

              <h3 className="heading-sm text-zomp-700 mb-4">What We Deliver</h3>
              <ul className="space-y-3 mb-8">
                {[
                  'Comprehensive design documentation',
                  '3D visualizations and renderings',
                  'Technical drawings and specifications',
                  'Project coordination and supervision',
                  'Post-completion support',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-zomp-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>

              <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                Discuss Your Educational Spaces Project
                <ArrowRight size={18} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-2xl shadow-xl"
            >
              <h3 className="heading-sm text-gray-900 mb-6">Our Process</h3>
              <div className="space-y-6">
                {[
                  { step: '1', title: 'Consultation', desc: 'Understand your requirements, budget, and timeline' },
                  { step: '2', title: 'Concept Development', desc: 'Create initial designs and options' },
                  { step: '3', title: 'Design Development', desc: 'Refine selected concept with details' },
                  { step: '4', title: 'Documentation', desc: 'Prepare construction drawings and specs' },
                  { step: '5', title: 'Execution Support', desc: 'Coordinate with contractors and supervise' },
                ].map((process, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-zomp-600 text-white rounded-full flex items-center justify-center font-bold">
                      {process.step}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{process.title}</h4>
                      <p className="text-gray-600 text-sm">{process.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Commercial Spaces Service */}
      <section id="commercial" className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1"
            >
              <div className="bg-white p-8 rounded-2xl shadow-xl">
                <h3 className="heading-sm text-gray-900 mb-6">Ideal For</h3>
                <p className="text-gray-700 mb-6">
                  Businesses seeking functional, brand-aligned workspaces
                </p>
                <div className="space-y-4">
                  {[
                    { icon: Building2, text: 'Office buildings and corporate headquarters' },
                    { icon: Users, text: 'Retail and hospitality spaces' },
                    { icon: Target, text: 'Mixed-use developments' },
                    { icon: Award, text: 'Renovation and adaptive reuse projects' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-zomp-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-zomp-700" />
                      </div>
                      <span className="text-gray-700">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-zomp-100 rounded-full mb-6">
                <Building2 className="w-8 h-8 text-zomp-700" />
              </div>
              <h2 className="heading-lg text-gray-900 mb-6">Commercial Spaces</h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Create dynamic commercial environments that inspire productivity and reflect corporate values.
              </p>

              <h3 className="heading-sm text-zomp-700 mb-4">What We Deliver</h3>
              <ul className="space-y-3 mb-8">
                {[
                  'Comprehensive design documentation',
                  '3D visualizations and renderings',
                  'Technical drawings and specifications',
                  'Project coordination and supervision',
                  'Post-completion support',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-zomp-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>

              <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                Discuss Your Commercial Spaces Project
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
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
            <h2 className="heading-lg text-gray-900 mb-4">Our Approach</h2>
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
                title: 'Client-Centric Design',
                description: 'Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.',
              },
              {
                title: 'Technical Excellence',
                description: 'Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.',
              },
              {
                title: 'Collaborative Process',
                description: 'We believe in transparent communication and collaborative decision-making throughout the project lifecycle.',
              },
              {
                title: 'Quality Assurance',
                description: 'Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.',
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

      {/* Project Statistics */}
      <section className="section-padding bg-gradient-to-br from-zomp-700 to-zomp-900 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg mb-4">Project Statistics</h2>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8"
          >
            {[
              { label: 'Total Projects', value: '122+' },
              { label: 'Residential', value: '48' },
              { label: 'Commercial', value: '36' },
              { label: 'Institutional', value: '24' },
              { label: 'Total Area', value: '265K sq.ft' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center bg-white/10 backdrop-blur-sm p-6 rounded-xl"
              >
                <div className="heading-md mb-2">{stat.value}</div>
                <p className="text-white/80">{stat.label}</p>
              </motion.div>
            ))}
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
            <h2 className="heading-lg mb-4">Ready to Begin?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Tell us about your project and let&apos;s explore how we can help bring your vision to life.
            </p>
            <Link href="/contact" className="btn-primary bg-white text-zomp-700 hover:bg-zomp-50 inline-flex items-center gap-2">
              Get a Free Consultation
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
