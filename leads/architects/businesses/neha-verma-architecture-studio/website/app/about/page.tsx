"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Award, Target, Eye, CheckCircle, ArrowRight } from "lucide-react";

export const metadata = {
  title: "About Us | Neha Verma Architecture Studio - Connaught Place Architects",
  description: "Learn about Neha Verma Architecture Studio's 13 years of architectural excellence in Connaught Place. 8 professionals, 60+ projects. IIID member.",
};

export default function AboutPage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-pewter-700 to-steel-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-domine font-bold mb-4">
              Our Story
            </h1>
            <p className="text-xl text-pewter-100">
              13 years of architectural excellence in Connaught Place
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-pewter-700 leading-relaxed mb-6">
              Neha Verma Architecture Studio was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Connaught Place, we have spent 13 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="text-lg text-pewter-700 leading-relaxed mb-6">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 60+ completed projects spanning 234,870 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="text-lg text-pewter-700 leading-relaxed">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-pewter-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-domine font-bold text-pewter-800 mb-4">
              Design Philosophy
            </h2>
            <p className="text-xl text-pewter-600">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Contextually Responsive",
                description: "Designed to harmonize with its surroundings"
              },
              {
                title: "Functionally Excellent",
                description: "Optimized for how spaces are actually used"
              },
              {
                title: "Aesthetically Refined",
                description: "Beautiful in its simplicity and detail"
              },
              {
                title: "Sustainably Conscious",
                description: "Mindful of environmental impact"
              },
              {
                title: "Technologically Current",
                description: "Leveraging latest tools and methods"
              },
              {
                title: "Modern Contemporary",
                description: "Embracing current design principles"
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-sm"
              >
                <CheckCircle className="text-pewter-600 mb-4" size={32} />
                <h3 className="font-domine text-xl font-bold text-pewter-800 mb-2">
                  {item.title}
                </h3>
                <p className="text-pewter-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-pewter-50 p-8 rounded-lg"
            >
              <Target className="text-pewter-600 mb-4" size={48} />
              <h2 className="text-3xl font-domine font-bold text-pewter-800 mb-4">
                Our Mission
              </h2>
              <p className="text-lg text-pewter-700 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-pewter-50 p-8 rounded-lg"
            >
              <Eye className="text-pewter-600 mb-4" size={48} />
              <h2 className="text-3xl font-domine font-bold text-pewter-800 mb-4">
                Our Vision
              </h2>
              <p className="text-lg text-pewter-700 leading-relaxed">
                To be the most trusted architecture firm in Connaught Place, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-pewter-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-domine font-bold text-center mb-12">
            Our Journey
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { year: "2011", event: "Firm established in Connaught Place" },
              { year: "2016", event: "Completed 25th project milestone" },
              { year: "2021", event: "Expanded team to 8 professionals" },
              { year: "2021", event: "Won World Architecture Festival Award Nominee" },
              { year: "Present", event: "60+ projects completed across 234,870 sq.ft" },
            ].map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl font-domine font-bold mb-2">
                  {milestone.year}
                </div>
                <p className="text-pewter-200">
                  {milestone.event}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-domine font-bold text-pewter-800 mb-4">
              Credentials & Affiliations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-pewter-50 p-6 rounded-lg text-center">
              <h3 className="font-domine text-xl font-bold text-pewter-800 mb-2">
                Council of Architecture
              </h3>
              <p className="text-pewter-600">
                Registration Number: CA/74715/2019
              </p>
            </div>

            <div className="bg-pewter-50 p-6 rounded-lg">
              <h3 className="font-domine text-xl font-bold text-pewter-800 mb-4">
                Professional Memberships
              </h3>
              <ul className="space-y-2 text-pewter-700">
                <li><strong>IIID:</strong> Member since 2019</li>
                <li><strong>IIA:</strong> Associate Member since 2012</li>
                <li><strong>IGBC:</strong> Certified Professional since 2016</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 bg-pewter-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-domine font-bold text-pewter-800 mb-4">
              Awards & Recognition
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-lg shadow-sm text-center"
          >
            <Award className="text-pewter-600 mx-auto mb-4" size={64} />
            <h3 className="font-domine text-2xl font-bold text-pewter-800 mb-2">
              World Architecture Festival Award Nominee
            </h3>
            <p className="text-pewter-600 text-lg">
              2024
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-pewter-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-domine font-bold mb-4">
            Let's Create Something Remarkable
          </h2>
          <p className="text-xl text-pewter-100 mb-8">
            Ready to transform your vision into reality? We'd love to hear about your project.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-white text-pewter-800 font-semibold rounded-md hover:bg-pewter-100 transition-colors group"
          >
            Contact Us
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
