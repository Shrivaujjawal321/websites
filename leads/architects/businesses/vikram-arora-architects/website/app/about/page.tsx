"use client";

import { motion } from "framer-motion";
import { Boxes } from "@/components/ui/background-boxes";
import Link from "next/link";
import { Award, Users, Building2, TrendingUp, CheckCircle } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] overflow-hidden bg-feldgrau-900 flex items-center">
        <div className="absolute inset-0 w-full h-full bg-feldgrau-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes className="opacity-20" />
        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display text-white mb-6">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl text-feldgrau-200 max-w-3xl">
              18 years of architectural excellence in Paschim Vihar
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-feldgrau-700 mb-6 leading-relaxed">
              Vikram Arora Architects was founded with a singular vision: to
              create architecture that transcends the ordinary and enriches
              lives. Based in Paschim Vihar, we have spent 18 years transforming
              this vision into reality through thoughtful design and meticulous
              execution.
            </p>
            <p className="text-lg text-feldgrau-700 mb-6 leading-relaxed">
              What began as a passion for creating meaningful spaces has evolved
              into a comprehensive architectural practice serving clients across
              Delhi NCR and beyond. Today, with 119+ completed projects spanning
              410,236 sq.ft, we continue to push boundaries while honoring the
              fundamental principles of good design.
            </p>
            <p className="text-lg text-feldgrau-700 leading-relaxed">
              Our journey has been marked by continuous learning, innovation,
              and an unwavering commitment to excellence. Each project we
              undertake is an opportunity to create something unique—a space
              that tells a story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-24 bg-feldgrau-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display text-feldgrau-900 mb-6">
              Design Philosophy
            </h2>
            <p className="text-xl text-feldgrau-600 max-w-3xl mx-auto">
              Innovative solutions for modern living challenges
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Contextually Responsive",
                description: "Designed to harmonize with its surroundings",
                icon: Building2,
              },
              {
                title: "Functionally Excellent",
                description: "Optimized for how spaces are actually used",
                icon: CheckCircle,
              },
              {
                title: "Aesthetically Refined",
                description: "Beautiful in its simplicity and detail",
                icon: Award,
              },
              {
                title: "Sustainably Conscious",
                description: "Mindful of environmental impact",
                icon: TrendingUp,
              },
              {
                title: "Technologically Current",
                description: "Leveraging latest tools and methods",
                icon: Users,
              },
            ].map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg border border-feldgrau-200 hover:border-feldgrau-400 transition-all"
              >
                <principle.icon className="w-12 h-12 text-feldgrau-600 mb-4" />
                <h3 className="text-xl font-display text-feldgrau-900 mb-3">
                  {principle.title}
                </h3>
                <p className="text-feldgrau-600">{principle.description}</p>
              </motion.div>
            ))}
          </div>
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
              className="bg-feldgrau-50 p-8 rounded-lg"
            >
              <h2 className="text-3xl font-display text-feldgrau-900 mb-4">
                Our Mission
              </h2>
              <p className="text-lg text-feldgrau-700 leading-relaxed">
                To deliver architectural solutions that exceed expectations,
                enhance lives, and contribute positively to the built
                environment through innovative design, technical expertise, and
                unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-feldgrau-50 p-8 rounded-lg"
            >
              <h2 className="text-3xl font-display text-feldgrau-900 mb-4">
                Our Vision
              </h2>
              <p className="text-lg text-feldgrau-700 leading-relaxed">
                To be the most trusted architecture firm in Paschim Vihar, known
                for design excellence, client satisfaction, and meaningful
                contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-24 bg-feldgrau-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display text-white mb-6">
              Milestones
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { year: "2006", event: "Firm established in Paschim Vihar" },
              { year: "2011", event: "Completed 25th project milestone" },
              { year: "2016", event: "Expanded team to 15 professionals" },
              {
                year: "Present",
                event: "119+ projects completed across 410,236 sq.ft",
              },
            ].map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl font-display text-feldgrau-300 mb-4">
                  {milestone.year}
                </div>
                <p className="text-feldgrau-200">{milestone.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-24 bg-feldgrau-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-display text-feldgrau-900 mb-12">
              Credentials & Affiliations
            </h2>

            <div className="space-y-8">
              <div className="bg-white p-8 rounded-lg border border-feldgrau-200">
                <h3 className="text-2xl font-display text-feldgrau-900 mb-2">
                  Council of Architecture
                </h3>
                <p className="text-feldgrau-600">
                  Registration Number: CA/46933/2000
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg border border-feldgrau-200">
                <h3 className="text-2xl font-display text-feldgrau-900 mb-2">
                  Professional Memberships
                </h3>
                <p className="text-feldgrau-600">
                  IGBC: Certified Professional Member since 2021
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-feldgrau-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display text-white mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="text-xl text-feldgrau-200 mb-8 max-w-2xl mx-auto">
              Ready to transform your vision into reality? We'd love to hear
              about your project.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-feldgrau-900 font-sans font-medium rounded hover:bg-feldgrau-100 transition-all"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
