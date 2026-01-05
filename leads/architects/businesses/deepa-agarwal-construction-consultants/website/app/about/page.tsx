"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Award, Target, Eye, TrendingUp, CheckCircle } from 'lucide-react';

export const metadata = {
  title: "About Us | Deepa Agarwal Construction Consultants - Model Town Architects",
  description: "Learn about Deepa Agarwal Construction Consultants's 12 years of architectural excellence in Model Town. 11 professionals, 62+ projects. IIID member.",
};

const AboutPage = () => {
  const milestones = [
    { year: '2012', event: 'Firm established in Model Town' },
    { year: '2017', event: 'Completed 25th project milestone' },
    { year: '2021', event: 'Won World Architecture Festival Award Nominee' },
    { year: '2022', event: 'Expanded team to 11 professionals' },
    { year: 'Present', event: '62+ projects completed across 115474 sq.ft' },
  ];

  const values = [
    {
      title: 'Contextually Responsive',
      description: 'Designed to harmonize with its surroundings',
      icon: Target,
    },
    {
      title: 'Functionally Excellent',
      description: 'Optimized for how spaces are actually used',
      icon: CheckCircle,
    },
    {
      title: 'Aesthetically Refined',
      description: 'Beautiful in its simplicity and detail',
      icon: Award,
    },
    {
      title: 'Sustainably Conscious',
      description: 'Mindful of environmental impact',
      icon: TrendingUp,
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-aubergine-900 to-aubergine-800 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-heading text-h1 font-bold mb-6">Our Story</h1>
            <p className="font-body text-h3 text-mauve-light">
              12 years of architectural excellence in Model Town
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 font-body text-body text-aubergine-800"
          >
            <p>
              Deepa Agarwal Construction Consultants was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Model Town, we have spent 12 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p>
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 62+ completed projects spanning 115474 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p>
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy Section */}
      <section className="py-20 bg-aubergine-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-h1 font-bold text-aubergine-900 mb-4">
              Design Philosophy
            </h2>
            <p className="font-body text-h3 text-aubergine-700 max-w-3xl mx-auto">
              Sustainable design that respects environment and culture
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto mb-12">
            <p className="font-body text-body text-aubergine-800 text-center">
              At Deepa Agarwal Construction Consultants, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Industrial Chic approach ensures that every project we deliver is:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-lg text-center"
              >
                <value.icon size={48} className="text-aubergine-600 mx-auto mb-4" />
                <h3 className="font-heading text-xl font-bold text-aubergine-900 mb-2">
                  {value.title}
                </h3>
                <p className="font-body text-aubergine-700">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-aubergine-900 text-white p-10 rounded-2xl"
            >
              <Eye size={48} className="text-aubergine-400 mb-6" />
              <h2 className="font-heading text-h2 font-bold mb-4">Our Mission</h2>
              <p className="font-body text-body text-mauve">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-aubergine-600 text-white p-10 rounded-2xl"
            >
              <Target size={48} className="text-aubergine-200 mb-6" />
              <h2 className="font-heading text-h2 font-bold mb-4">Our Vision</h2>
              <p className="font-body text-body text-aubergine-50">
                To be the most trusted architecture firm in Model Town, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className="py-20 bg-aubergine-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-h1 font-bold text-aubergine-900 mb-4">
              Our Journey
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-8 mb-8 bg-white p-6 rounded-lg shadow-md"
              >
                <div className="bg-aubergine-600 text-white font-heading text-2xl font-bold px-6 py-3 rounded-lg min-w-[120px] text-center">
                  {milestone.year}
                </div>
                <p className="font-body text-body text-aubergine-800">{milestone.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-h1 font-bold text-aubergine-900 mb-4">
              Credentials & Affiliations
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-aubergine-50 p-8 rounded-lg text-center"
            >
              <Award size={48} className="text-aubergine-600 mx-auto mb-4" />
              <h3 className="font-heading text-xl font-bold text-aubergine-900 mb-2">
                Council of Architecture
              </h3>
              <p className="font-body text-aubergine-700">Registration: CA/64869/2009</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-aubergine-50 p-8 rounded-lg text-center"
            >
              <Award size={48} className="text-aubergine-600 mx-auto mb-4" />
              <h3 className="font-heading text-xl font-bold text-aubergine-900 mb-2">IIID</h3>
              <p className="font-body text-aubergine-700">Member since 2016</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-aubergine-50 p-8 rounded-lg text-center"
            >
              <Award size={48} className="text-aubergine-600 mx-auto mb-4" />
              <h3 className="font-heading text-xl font-bold text-aubergine-900 mb-2">IIA</h3>
              <p className="font-body text-aubergine-700">Associate Member since 2017</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-20 bg-gradient-to-br from-aubergine-900 to-aubergine-800 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <Award size={64} className="text-aubergine-400 mx-auto mb-6" />
            <h2 className="font-heading text-h1 font-bold mb-4">
              World Architecture Festival Award Nominee
            </h2>
            <p className="font-body text-h3 text-mauve-light mb-2">2021</p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-aubergine-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-h1 font-bold text-aubergine-900 mb-4">
              Let's Create Something Remarkable
            </h2>
            <p className="font-body text-h3 text-aubergine-700 mb-8">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link href="/contact/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-aubergine-600 hover:bg-aubergine-700 text-white px-10 py-4 rounded-full font-body font-bold text-lg transition-colors"
              >
                Contact Us
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
