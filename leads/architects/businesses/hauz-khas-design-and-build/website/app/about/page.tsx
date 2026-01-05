"use client";

import { motion } from "framer-motion";
import { Award, Users, Building2, Calendar } from "lucide-react";
import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-dark-cyan text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Story</h1>
            <p className="text-xl md:text-2xl text-light-teal">
              15 years of architectural excellence in Noida Sector 18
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
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Hauz Khas Design & Build was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Noida Sector 18, we have spent 15 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 115+ completed projects spanning 124,744 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-light-teal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Design Philosophy
            </h2>
            <p className="text-2xl text-primary font-heading italic">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
              {
                title: "Traditional with Modern",
                description: "Blending timeless principles with contemporary innovation",
              },
            ].map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6 bg-white rounded-lg shadow-md"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {principle.title}
                </h3>
                <p className="text-gray-600">{principle.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 bg-primary text-white rounded-lg"
            >
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 bg-dark-cyan text-white rounded-lg"
            >
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-lg leading-relaxed">
                To be the most trusted architecture firm in Noida Sector 18, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-light-teal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Milestones
            </h2>
          </motion.div>

          <div className="space-y-8">
            {[
              { year: "2009", event: "Firm established in Noida Sector 18" },
              { year: "2014", event: "Completed 25th project milestone" },
              { year: "2019", event: "Expanded team to 12 professionals" },
              { year: "2021", event: "Won Construction World Architect of the Year" },
              { year: "Present", event: "115+ projects completed across 124,744 sq.ft" },
            ].map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-center gap-6 p-6 bg-white rounded-lg shadow-md"
              >
                <div className="flex-shrink-0 w-24 h-24 bg-primary rounded-full flex items-center justify-center">
                  <Calendar className="w-10 h-10 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary mb-1">
                    {milestone.year}
                  </div>
                  <p className="text-lg text-gray-700">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials & Awards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Credentials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Credentials & Affiliations
              </h2>
              <div className="space-y-6">
                <div className="p-6 border-2 border-primary rounded-lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Council of Architecture
                  </h3>
                  <p className="text-gray-600">Registration Number: CA/77006/2007</p>
                </div>
                {[
                  { org: "IIA", desc: "Associate Member since 2010" },
                  { org: "IIID", desc: "Member Member since 2015" },
                  { org: "IGBC", desc: "Certified Professional Member since 2015" },
                ].map((affiliation, index) => (
                  <div key={index} className="p-6 bg-light-teal rounded-lg">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {affiliation.org}
                    </h3>
                    <p className="text-gray-600">{affiliation.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Awards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Awards & Recognition
              </h2>
              <div className="space-y-6">
                {[
                  { award: "Construction World Architect of the Year", year: "2024" },
                  { award: "IIA Award for Excellence in Architecture", year: "2021" },
                  { award: "JK AYA Designer of the Year", year: "2021" },
                ].map((award, index) => (
                  <div
                    key={index}
                    className="p-6 bg-gradient-to-r from-primary to-dark-cyan text-white rounded-lg"
                  >
                    <div className="flex items-start gap-4">
                      <Award className="w-8 h-8 flex-shrink-0" />
                      <div>
                        <h3 className="text-xl font-bold mb-1">{award.award}</h3>
                        <p className="text-light-teal">Year: {award.year}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let&apos;s Create Something Remarkable
            </h2>
            <p className="text-xl mb-8 text-light-teal">
              Ready to transform your vision into reality? We&apos;d love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-light-teal transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
