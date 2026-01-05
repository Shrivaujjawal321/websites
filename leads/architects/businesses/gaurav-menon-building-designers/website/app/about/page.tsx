"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Award, Users, Ruler, CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-primary/5 via-caramel/5 to-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-vollkorn font-bold text-dark mb-6">
              Our Story
            </h1>
            <p className="text-xl text-dark-lighter">
              20 years of architectural excellence in Saket
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="prose prose-lg max-w-none"
            >
              <p className="text-lg text-dark-lighter leading-relaxed mb-6">
                Gaurav Menon Building Designers was founded with a singular vision: to create architecture
                that transcends the ordinary and enriches lives. Based in Saket, we have spent 20 years
                transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="text-lg text-dark-lighter leading-relaxed mb-6">
                What began as a passion for creating meaningful spaces has evolved into a comprehensive
                architectural practice serving clients across Delhi NCR and beyond. Today, with 103+
                completed projects spanning 167,865 sq.ft, we continue to push boundaries while honoring
                the fundamental principles of good design.
              </p>
              <p className="text-lg text-dark-lighter leading-relaxed">
                Our journey has been marked by continuous learning, innovation, and an unwavering
                commitment to excellence. Each project we undertake is an opportunity to create something
                unique—a space that tells a story, serves a purpose, and stands the test of time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-dark mb-4">
                Design Philosophy
              </h2>
              <p className="text-xl text-primary font-vollkorn italic">
                Creating spaces that blend functionality with aesthetic appeal
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <p className="text-lg text-dark-lighter leading-relaxed mb-8">
                At Gaurav Menon Building Designers, we believe that great architecture emerges from a deep
                understanding of context, client needs, and the interplay between form and function. Our
                Traditional with Modern Elements approach ensures that every project we deliver is:
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Contextually Responsive: Designed to harmonize with its surroundings",
                "Functionally Excellent: Optimized for how spaces are actually used",
                "Aesthetically Refined: Beautiful in its simplicity and detail",
                "Sustainably Conscious: Mindful of environmental impact",
                "Technologically Current: Leveraging latest tools and methods",
              ].map((principle, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-3 items-start"
                >
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-dark-lighter">{principle}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-dark text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-vollkorn font-bold text-primary mb-6">Our Mission</h3>
              <p className="text-gray-300 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute
                positively to the built environment through innovative design, technical expertise, and
                unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-vollkorn font-bold text-primary mb-6">Our Vision</h3>
              <p className="text-gray-300 leading-relaxed">
                To be the most trusted architecture firm in Saket, known for design excellence, client
                satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-vollkorn font-bold text-dark text-center mb-12"
            >
              Milestones
            </motion.h2>

            <div className="space-y-8">
              {[
                { year: "2004", event: "Firm established in Saket" },
                { year: "2009", event: "Completed 25th project milestone" },
                { year: "2014", event: "Expanded team to 11 professionals" },
                { year: "Present", event: "103+ projects completed across 167,865 sq.ft" },
              ].map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-6 items-center border-l-4 border-primary pl-6 py-2"
                >
                  <div className="text-3xl font-vollkorn font-bold text-primary min-w-[100px]">
                    {milestone.year}
                  </div>
                  <p className="text-lg text-dark-lighter">{milestone.event}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-vollkorn font-bold text-dark text-center mb-12"
            >
              Credentials & Affiliations
            </motion.h2>

            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg shadow-md border border-caramel/10"
              >
                <h3 className="text-2xl font-vollkorn font-semibold text-dark mb-3">
                  Council of Architecture
                </h3>
                <p className="text-dark-lighter">Registration Number: CA/12113/2001</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg shadow-md border border-caramel/10"
              >
                <h3 className="text-2xl font-vollkorn font-semibold text-dark mb-4">
                  Professional Memberships
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-primary" />
                    <p className="text-dark-lighter">
                      <strong>IGBC:</strong> Certified Professional Member since 2016
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-primary" />
                    <p className="text-dark-lighter">
                      <strong>IIID:</strong> Member Member since 2020
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary via-caramel to-primary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-vollkorn font-bold mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 bg-white text-primary rounded-md font-cabin font-bold text-lg hover:bg-dark hover:text-white transition-all duration-300 shadow-xl"
            >
              Contact Us
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
