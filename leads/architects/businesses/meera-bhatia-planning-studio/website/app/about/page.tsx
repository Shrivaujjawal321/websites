"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Calendar } from "lucide-react";

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-primary-light to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl md:text-6xl text-primary-deep mb-6">
              Our Story
            </h1>
            <p className="font-body text-xl text-gray-700">
              17 years of architectural excellence in Malviya Nagar
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6 font-body text-lg text-gray-700"
          >
            <p>
              Meera Bhatia Planning Studio was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Malviya Nagar, we have spent 17 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p>
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 39+ completed projects spanning 255,764 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p>
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-24 bg-primary-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl text-primary-deep mb-4">
              Design Philosophy
            </h2>
            <p className="font-body text-xl text-gray-700">
              Human-centric design focused on user experience
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <p className="font-body text-lg text-gray-700 mb-8">
              At Meera Bhatia Planning Studio, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Modern Contemporary approach ensures that every project we deliver is:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "Contextually Responsive",
                  description: "Designed to harmonize with its surroundings",
                },
                {
                  title: "Functionally Excellent",
                  description: "Optimized for how spaces are actually used",
                },
                {
                  title: "Aesthetically Refined",
                  description: "Beautiful in its simplicity and detail",
                },
                {
                  title: "Sustainably Conscious",
                  description: "Mindful of environmental impact",
                },
                {
                  title: "Technologically Current",
                  description: "Leveraging latest tools and methods",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-6 rounded-lg border-l-4 border-primary"
                >
                  <h3 className="font-heading text-xl text-primary-deep mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body text-gray-600">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-primary text-white p-8 rounded-lg"
            >
              <h2 className="font-heading text-3xl mb-4">Our Mission</h2>
              <p className="font-body text-lg text-primary-light">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-primary-deep text-white p-8 rounded-lg"
            >
              <h2 className="font-heading text-3xl mb-4">Our Vision</h2>
              <p className="font-body text-lg text-primary-light">
                To be the most trusted architecture firm in Malviya Nagar, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-24 bg-primary-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl text-primary-deep mb-4">
              Milestones
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              { year: "2007", event: "Firm established in Malviya Nagar" },
              { year: "2012", event: "Completed 25th project milestone" },
              { year: "2017", event: "Expanded team to 10 professionals" },
              { year: "2021", event: "Won NDTV Design and Architecture Award" },
              { year: "Present", event: "39+ projects completed across 255,764 sq.ft" },
            ].map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-6 bg-white p-6 rounded-lg shadow-sm"
              >
                <div className="flex-shrink-0">
                  <Calendar className="text-primary" size={32} />
                </div>
                <div>
                  <div className="font-heading text-2xl text-primary-deep">
                    {milestone.year}
                  </div>
                  <div className="font-body text-gray-700">{milestone.event}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl text-primary-deep mb-4">
              Awards & Recognition
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "NDTV Design and Architecture Award",
                year: "2024",
              },
              {
                title: "GRIHA Exemplary Performance Award",
                year: "2020",
              },
            ].map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-primary-light p-8 rounded-lg text-center"
              >
                <Award className="text-primary mx-auto mb-4" size={48} />
                <h3 className="font-heading text-2xl text-primary-deep mb-2">
                  {award.title}
                </h3>
                <p className="font-body text-gray-600">Year: {award.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-24 bg-primary-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-primary-deep mb-8">
            Credentials & Affiliations
          </h2>
          <div className="bg-white p-8 rounded-lg shadow-sm">
            <div className="mb-6">
              <h3 className="font-heading text-2xl text-primary-deep mb-2">
                Council of Architecture
              </h3>
              <p className="font-body text-gray-600">Registration Number: CA/34202/2011</p>
            </div>
            <div>
              <h3 className="font-heading text-2xl text-primary-deep mb-2">
                Professional Memberships
              </h3>
              <p className="font-body text-gray-600">
                IGBC - Certified Professional Member since 2018
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary-deep to-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl md:text-5xl mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="font-body text-xl mb-8 text-primary-light">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary font-body text-lg rounded-md hover:bg-primary-light transition-colors duration-200"
            >
              Contact Us <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
