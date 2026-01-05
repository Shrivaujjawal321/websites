"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Award, Users, Target, Eye, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function About() {
  const milestones = [
    { year: "2015", event: "Firm established in Defence Colony" },
    { year: "2020", event: "Completed 25th project milestone" },
    { year: "2021", event: "Won GRIHA Exemplary Performance Award" },
    { year: "2025", event: "Expanded team to 11 professionals" },
    { year: "Present", event: "141+ projects completed across 495,530 sq.ft" },
  ];

  const values = [
    "Contextually Responsive: Designed to harmonize with its surroundings",
    "Functionally Excellent: Optimized for how spaces are actually used",
    "Aesthetically Refined: Beautiful in its simplicity and detail",
    "Sustainably Conscious: Mindful of environmental impact",
    "Technologically Current: Leveraging latest tools and methods",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-teal-50">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6">
              Our Story
            </h1>
            <p className="font-body text-xl md:text-2xl text-teal-100 max-w-3xl mx-auto">
              9 years of architectural excellence in Defence Colony
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="aspect-video bg-gradient-to-br from-primary to-primary-light rounded-lg shadow-2xl flex items-center justify-center">
                <Users className="w-32 h-32 text-white opacity-50" />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-4xl font-bold text-primary mb-6">
                Our Journey
              </h2>
              <div className="space-y-4 font-body text-lg text-gray-700">
                <p>
                  Urban Design Associates was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Defence Colony, we have spent 9 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 141+ completed projects spanning 495,530 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
                </p>
                <p>
                  Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
              Design Philosophy
            </h2>
            <p className="font-body text-xl text-gray-600 max-w-3xl mx-auto">
              Innovative solutions for modern living challenges
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-lg shadow-xl p-8 md:p-12"
          >
            <p className="font-body text-lg text-gray-700 mb-8">
              At Urban Design Associates, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Traditional with Modern Elements approach ensures that every project we deliver is:
            </p>
            <div className="space-y-4">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <span className="font-body text-lg text-gray-700">{value}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary to-primary-dark text-white rounded-lg shadow-xl p-8"
            >
              <Target className="w-16 h-16 mb-6" />
              <h3 className="font-heading text-3xl font-bold mb-4">Our Mission</h3>
              <p className="font-body text-lg text-teal-100">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-primary-light to-primary text-white rounded-lg shadow-xl p-8"
            >
              <Eye className="w-16 h-16 mb-6" />
              <h3 className="font-heading text-3xl font-bold mb-4">Our Vision</h3>
              <p className="font-body text-lg text-teal-100">
                To be the most trusted architecture firm in Defence Colony, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Journey
            </h2>
            <p className="font-body text-xl text-gray-600">Key milestones in our growth</p>
          </motion.div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-6 bg-white rounded-lg shadow-lg p-6"
              >
                <div className="bg-primary text-white rounded-full w-20 h-20 flex items-center justify-center flex-shrink-0">
                  <span className="font-heading font-bold text-lg">{milestone.year}</span>
                </div>
                <p className="font-body text-lg text-gray-700">{milestone.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
              Credentials & Recognition
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-teal-50 rounded-lg shadow-lg p-8 text-center"
            >
              <Award className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="font-heading text-2xl font-bold text-primary mb-2">
                Council of Architecture
              </h3>
              <p className="font-body text-gray-600">Registration: CA/99966/2001</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-teal-50 rounded-lg shadow-lg p-8 text-center"
            >
              <Award className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="font-heading text-2xl font-bold text-primary mb-2">IGBC</h3>
              <p className="font-body text-gray-600">Certified Professional Member since 2022</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-teal-50 rounded-lg shadow-lg p-8 text-center"
            >
              <Award className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="font-heading text-2xl font-bold text-primary mb-2">IIID</h3>
              <p className="font-body text-gray-600">Member since 2021</p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-gradient-to-r from-primary to-primary-dark text-white rounded-lg shadow-2xl p-8 text-center"
          >
            <Award className="w-20 h-20 mx-auto mb-4" />
            <h3 className="font-heading text-3xl font-bold mb-2">
              GRIHA Exemplary Performance Award
            </h3>
            <p className="font-body text-xl text-teal-100">Awarded in 2023</p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary-dark to-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl font-bold mb-6"
          >
            Let's Create Something Remarkable
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-body text-xl text-teal-100 mb-8"
          >
            Ready to transform your vision into reality? We'd love to hear about your project.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              href="/contact"
              className="bg-white text-primary px-8 py-4 rounded-lg font-body font-semibold text-lg hover:bg-teal-50 transition-all duration-300 shadow-xl hover:shadow-2xl inline-block"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
