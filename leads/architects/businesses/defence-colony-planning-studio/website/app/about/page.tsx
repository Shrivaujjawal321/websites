"use client";

import { motion } from "framer-motion";
import { Target, Eye, Award, Users, Calendar, Building2, ArrowRight } from "lucide-react";
import Link from "next/link";

const milestones = [
  { year: "2009", event: "Firm established in Punjabi Bagh" },
  { year: "2014", event: "Completed 25th project milestone" },
  { year: "2019", event: "Expanded team to 13 professionals" },
  { year: "Present", event: "67+ projects completed across 262,135 sq.ft" },
];

const values = [
  {
    icon: Target,
    title: "Contextually Responsive",
    description: "Designed to harmonize with its surroundings",
  },
  {
    icon: Building2,
    title: "Functionally Excellent",
    description: "Optimized for how spaces are actually used",
  },
  {
    icon: Award,
    title: "Aesthetically Refined",
    description: "Beautiful in its simplicity and detail",
  },
  {
    icon: Users,
    title: "Sustainably Conscious",
    description: "Mindful of environmental impact",
  },
];

export default function About() {
  return (
    <div className="w-full pt-16">
      {/* Hero Section */}
      <section className="relative py-20 bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-700 to-primary-900"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Story</h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto font-body">
              15 years of architectural excellence in Punjabi Bagh
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 font-body text-lg text-gray-700 leading-relaxed"
          >
            <p>
              Defence Colony Planning Studio was founded with a singular vision: to create architecture
              that transcends the ordinary and enriches lives. Based in Punjabi Bagh, we have spent 15
              years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p>
              What began as a passion for creating meaningful spaces has evolved into a comprehensive
              architectural practice serving clients across Delhi NCR and beyond. Today, with 67+ completed
              projects spanning 262,135 sq.ft, we continue to push boundaries while honoring the fundamental
              principles of good design.
            </p>
            <p>
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment
              to excellence. Each project we undertake is an opportunity to create something unique—a space
              that tells a story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Design Philosophy
            </h2>
            <p className="text-xl text-gray-600 font-body max-w-3xl mx-auto">
              Human-centric design focused on user experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <value.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 font-body">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 bg-primary-50 rounded-lg"
            >
              <Target className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Our Mission
              </h3>
              <p className="text-gray-700 font-body text-lg">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute
                positively to the built environment through innovative design, technical expertise, and
                unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 bg-primary-50 rounded-lg"
            >
              <Eye className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Our Vision
              </h3>
              <p className="text-gray-700 font-body text-lg">
                To be the most trusted architecture firm in Punjabi Bagh, known for design excellence,
                client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Milestones
            </h2>
          </motion.div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-6 p-6 bg-white rounded-lg shadow-sm"
              >
                <div className="flex items-center justify-center w-20 h-20 bg-primary text-white rounded-full flex-shrink-0">
                  <span className="text-lg font-bold">{milestone.year}</span>
                </div>
                <div className="flex-1 pt-4">
                  <p className="text-xl text-gray-700 font-body">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">
              Credentials & Affiliations
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-6 bg-gray-50 rounded-lg">
                <Calendar className="w-10 h-10 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-gray-900 mb-2">Council of Architecture</h3>
                <p className="text-gray-600 font-body text-sm">CA/32006/2007</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg">
                <Award className="w-10 h-10 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-gray-900 mb-2">IIA Member</h3>
                <p className="text-gray-600 font-body text-sm">Associate Member since 2020</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg">
                <Users className="w-10 h-10 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-gray-900 mb-2">IGBC Certified</h3>
                <p className="text-gray-600 font-body text-sm">Professional Member since 2016</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="text-xl text-primary-100 mb-8 font-body">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-md hover:bg-primary-50 transition-all duration-200 font-body font-semibold shadow-lg hover:shadow-xl group"
            >
              Contact Us
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
