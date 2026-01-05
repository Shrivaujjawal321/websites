"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Award, Target, Eye, TrendingUp } from "lucide-react";

export default function AboutPage() {
  const milestones = [
    { year: "2008", event: "Firm established in Saket" },
    { year: "2013", event: "Completed 25th project milestone" },
    { year: "2018", event: "Expanded team to 14 professionals" },
    { year: "2021", event: "Won Archidesign Award for Sustainable Design" },
    { year: "Present", event: "118+ projects completed across 87,845 sq.ft" },
  ];

  const awards = [
    { name: "Archidesign Award for Sustainable Design", year: "2024" },
    { name: "JK AYA Designer of the Year", year: "2019" },
    { name: "HUDCO Design Award", year: "2020" },
  ];

  const principles = [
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
  ];

  return (
    <div className="w-full pt-20">
      {/* Hero Section */}
      <section className="relative py-32 bg-charcoal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-display text-5xl md:text-7xl text-white mb-6 tracking-wider">
              OUR STORY
            </h1>
            <p className="font-sans text-xl md:text-2xl text-smoke max-w-3xl mx-auto">
              16 years of architectural excellence in Saket
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-invert max-w-none"
          >
            <p className="font-sans text-lg text-smoke/90 leading-relaxed mb-6">
              Gaurav Kapoor Building Designers was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Saket, we have spent 16 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="font-sans text-lg text-smoke/90 leading-relaxed mb-6">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 118+ completed projects spanning 87,845 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="font-sans text-lg text-smoke/90 leading-relaxed">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-charcoal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-charcoal p-8 border border-smoke/20"
            >
              <Target className="w-12 h-12 text-white mb-6" />
              <h2 className="font-display text-3xl text-white mb-4 tracking-wide">
                OUR MISSION
              </h2>
              <p className="font-sans text-smoke/90 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-charcoal p-8 border border-smoke/20"
            >
              <Eye className="w-12 h-12 text-white mb-6" />
              <h2 className="font-display text-3xl text-white mb-4 tracking-wide">
                OUR VISION
              </h2>
              <p className="font-sans text-smoke/90 leading-relaxed">
                To be the most trusted architecture firm in Saket, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-6xl text-white mb-6 tracking-wider">
              DESIGN PHILOSOPHY
            </h2>
            <p className="font-sans text-lg text-smoke max-w-3xl mx-auto leading-relaxed">
              Innovative solutions for modern living challenges
            </p>
            <p className="font-sans text-base text-smoke/80 max-w-4xl mx-auto mt-6 leading-relaxed">
              At Gaurav Kapoor Building Designers, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Neo-Classical approach ensures that every project we deliver is:
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {principles.map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-charcoal-800 p-6 border border-smoke/20"
              >
                <h3 className="font-sans text-xl font-semibold text-white mb-3">
                  {principle.title}
                </h3>
                <p className="font-sans text-smoke/80 leading-relaxed">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-24 bg-charcoal-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-6xl text-white mb-4 tracking-wider">
              MILESTONES
            </h2>
          </motion.div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-6 items-start border-l-2 border-smoke/40 pl-6 py-2"
              >
                <div className="font-display text-2xl text-white min-w-[100px]">
                  {milestone.year}
                </div>
                <div className="font-sans text-lg text-smoke/90">
                  {milestone.event}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-6xl text-white mb-4 tracking-wider">
              AWARDS & RECOGNITION
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {awards.map((award, index) => (
              <motion.div
                key={award.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-charcoal-800 p-8 border border-smoke/20 text-center"
              >
                <Award className="w-16 h-16 text-white mb-6 mx-auto" />
                <h3 className="font-sans text-lg font-semibold text-white mb-2">
                  {award.name}
                </h3>
                <p className="font-sans text-smoke/80">{award.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-24 bg-charcoal-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-4xl md:text-5xl text-white mb-8 tracking-wider">
              CREDENTIALS & AFFILIATIONS
            </h2>

            <div className="bg-charcoal p-8 border border-smoke/20 mb-8">
              <h3 className="font-sans text-xl font-semibold text-white mb-2">
                Council of Architecture
              </h3>
              <p className="font-sans text-smoke/80">
                Registration Number: CA/36599/2000
              </p>
            </div>

            <h3 className="font-sans text-xl font-semibold text-white mb-6">
              Professional Memberships
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-charcoal p-6 border border-smoke/20">
                <p className="font-sans text-lg text-white mb-2">IIID</p>
                <p className="font-sans text-sm text-smoke/80">Member since 2020</p>
              </div>
              <div className="bg-charcoal p-6 border border-smoke/20">
                <p className="font-sans text-lg text-white mb-2">IIA</p>
                <p className="font-sans text-sm text-smoke/80">Associate Member since 2011</p>
              </div>
              <div className="bg-charcoal p-6 border border-smoke/20">
                <p className="font-sans text-lg text-white mb-2">IGBC</p>
                <p className="font-sans text-sm text-smoke/80">Certified Professional Member since 2019</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl text-white mb-6 tracking-wider">
              LET&apos;S CREATE SOMETHING REMARKABLE
            </h2>
            <p className="font-sans text-lg text-smoke mb-12">
              Ready to transform your vision into reality? We&apos;d love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="inline-block px-10 py-5 bg-white text-charcoal font-sans font-bold rounded-sm hover:bg-smoke hover:text-white transition-all duration-300 text-lg uppercase tracking-wider"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
