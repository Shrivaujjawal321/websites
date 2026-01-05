"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Award, Users, TrendingUp, Target, Eye, Lightbulb } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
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

export default function About() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-zomp-900 via-zomp-700 to-zomp-600">
        <div className="absolute inset-0 opacity-20">
          <AnimatedGrid gridSize={50} dotColor="rgba(255,255,255,0.3)" lineColor="rgba(255,255,255,0.1)" />
        </div>
        <div className="container-custom relative z-10 text-center pt-32 pb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="heading-xl text-white mb-6"
          >
            Our Story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-white/90 max-w-2xl mx-auto"
          >
            16 years of architectural excellence in Preet Vihar
          </motion.p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="prose prose-lg max-w-none"
            >
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Ritu Sharma Construction Consultants was founded with a singular vision: to create architecture
                that transcends the ordinary and enriches lives. Based in Preet Vihar, we have spent 16 years
                transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                What began as a passion for creating meaningful spaces has evolved into a comprehensive
                architectural practice serving clients across Delhi NCR and beyond. Today, with 122+ completed
                projects spanning 265,514 sq.ft, we continue to push boundaries while honoring the fundamental
                principles of good design.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our journey has been marked by continuous learning, innovation, and an unwavering commitment to
                excellence. Each project we undertake is an opportunity to create something unique—a space that
                tells a story, serves a purpose, and stands the test of time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Philosophy Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg text-gray-900 mb-4">Design Philosophy</h2>
            <p className="text-xl text-zomp-700 font-medium">
              Innovative solutions for modern living challenges
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto mb-12">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-700 text-center mb-12"
            >
              At Ritu Sharma Construction Consultants, we believe that great architecture emerges from a deep
              understanding of context, client needs, and the interplay between form and function. Our
              Sustainable Green Architecture approach ensures that every project we deliver is:
            </motion.p>
          </div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              { icon: Target, title: 'Contextually Responsive', desc: 'Designed to harmonize with its surroundings' },
              { icon: Lightbulb, title: 'Functionally Excellence', desc: 'Optimized for how spaces are actually used' },
              { icon: Award, title: 'Aesthetically Refined', desc: 'Beautiful in its simplicity and detail' },
              { icon: TrendingUp, title: 'Sustainably Conscious', desc: 'Mindful of environmental impact' },
              { icon: Users, title: 'Technologically Current', desc: 'Leveraging latest tools and methods' },
              { icon: Eye, title: 'Client-Focused', desc: 'Every detail serves your vision' },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <item.icon className="w-12 h-12 text-zomp-600 mb-4" />
                <h3 className="heading-sm text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-zomp-600 to-zomp-800 p-10 rounded-2xl text-white"
            >
              <h2 className="heading-md mb-6">Our Mission</h2>
              <p className="text-lg leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute
                positively to the built environment through innovative design, technical expertise, and
                unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-10 rounded-2xl text-white"
            >
              <h2 className="heading-md mb-6">Our Vision</h2>
              <p className="text-lg leading-relaxed">
                To be the most trusted architecture firm in Preet Vihar, known for design excellence, client
                satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg text-gray-900 mb-4">Milestones</h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="space-y-8"
            >
              {[
                { year: '2008', event: 'Firm established in Preet Vihar' },
                { year: '2013', event: 'Completed 25th project milestone' },
                { year: '2018', event: 'Expanded team to 13 professionals' },
                { year: '2021', event: 'Won World Architecture Festival Award Nominee' },
                { year: 'Present', event: '122+ projects completed across 265,514 sq.ft' },
              ].map((milestone, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="flex items-start gap-6 bg-white p-6 rounded-xl shadow-lg"
                >
                  <div className="bg-zomp-600 text-white font-bold text-xl px-6 py-4 rounded-lg flex-shrink-0">
                    {milestone.year}
                  </div>
                  <p className="text-lg text-gray-700 pt-4">{milestone.event}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg text-gray-900 mb-4">Credentials & Affiliations</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-zomp-50 p-8 rounded-xl border-2 border-zomp-200"
            >
              <h3 className="heading-sm text-zomp-700 mb-4">Council of Architecture</h3>
              <p className="text-gray-700">
                <span className="font-semibold">Registration Number:</span> CA/6052/2020
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-zomp-50 p-8 rounded-xl border-2 border-zomp-200"
            >
              <h3 className="heading-sm text-zomp-700 mb-4">Professional Memberships</h3>
              <p className="text-gray-700">
                <span className="font-semibold">IGBC:</span> Certified Professional Member since 2020
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="section-padding bg-gradient-to-br from-zomp-700 to-zomp-900 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-lg mb-4">Awards & Recognition</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto bg-white/10 backdrop-blur-sm p-10 rounded-2xl text-center"
          >
            <Award className="w-16 h-16 mx-auto mb-6" />
            <h3 className="heading-md mb-4">World Architecture Festival Award Nominee</h3>
            <p className="text-xl mb-2">Year: 2022</p>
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
            <h2 className="heading-lg mb-4">Let&apos;s Create Something Remarkable</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Ready to transform your vision into reality? We&apos;d love to hear about your project.
            </p>
            <Link href="/contact" className="btn-primary bg-white text-zomp-700 hover:bg-zomp-50 inline-flex items-center gap-2">
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
