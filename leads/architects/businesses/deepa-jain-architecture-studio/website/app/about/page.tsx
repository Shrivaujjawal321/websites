"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Award, Target, Eye } from "lucide-react";
import { AnimatedGrid } from "@/components/ui/animated-grid";

export default function AboutPage() {
  const milestones = [
    { year: "2014", event: "Firm established in Punjabi Bagh" },
    { year: "2019", event: "Completed 25th project milestone" },
    { year: "2021", event: "Won IIA Award for Excellence in Architecture" },
    { year: "2024", event: "Expanded team to 11 professionals" },
    { year: "Present", event: "132+ projects completed across 380,691 sq.ft" },
  ];

  const awards = [
    { name: "IIA Award for Excellence in Architecture", year: "2020" },
    { name: "Archidesign Award for Sustainable Design", year: "2021" },
    { name: "HUDCO Design Award", year: "2024" },
  ];

  const principles = [
    "Contextually Responsive: Designed to harmonize with its surroundings",
    "Functionally Excellent: Optimized for how spaces are actually used",
    "Aesthetically Refined: Beautiful in its simplicity and detail",
    "Sustainably Conscious: Mindful of environmental impact",
    "Technologically Current: Leveraging latest tools and methods",
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-earth-900">
        <AnimatedGrid className="opacity-30" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-heading text-5xl md:text-7xl text-white mb-6">Our Story</h1>
            <p className="text-xl md:text-2xl text-earth-200 max-w-3xl mx-auto">
              10 years of architectural excellence in Punjabi Bagh
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6 text-lg text-earth-700 leading-relaxed"
            >
              <p>
                Deepa Jain Architecture Studio was founded with a singular vision: to create architecture that
                transcends the ordinary and enriches lives. Based in Punjabi Bagh, we have spent 10 years
                transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p>
                What began as a passion for creating meaningful spaces has evolved into a comprehensive
                architectural practice serving clients across Delhi NCR and beyond. Today, with 132+ completed
                projects spanning 380,691 sq.ft, we continue to push boundaries while honoring the fundamental
                principles of good design.
              </p>
              <p>
                Our journey has been marked by continuous learning, innovation, and an unwavering commitment to
                excellence. Each project we undertake is an opportunity to create something unique—a space that tells
                a story, serves a purpose, and stands the test of time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Philosophy Section */}
      <section className="py-24 bg-rust-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-earth-900 mb-4">Design Philosophy</h2>
            <p className="text-xl text-rust-700 max-w-3xl mx-auto font-medium italic">
              Timeless architecture rooted in contextual sensitivity
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-lg text-earth-700 mb-8 leading-relaxed"
            >
              At Deepa Jain Architecture Studio, we believe that great architecture emerges from a deep
              understanding of context, client needs, and the interplay between form and function. Our Neo-Classical
              approach ensures that every project we deliver is:
            </motion.p>

            <div className="space-y-4">
              {principles.map((principle, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start space-x-3 bg-white p-4 rounded-lg shadow-sm"
                >
                  <div className="bg-rust-500 w-2 h-2 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-earth-700">{principle}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-rust-50 p-8 rounded-2xl"
            >
              <div className="bg-rust-500 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading text-3xl text-earth-900 mb-4">Our Mission</h3>
              <p className="text-earth-700 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute
                positively to the built environment through innovative design, technical expertise, and unwavering
                commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-rust-50 p-8 rounded-2xl"
            >
              <div className="bg-rust-500 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading text-3xl text-earth-900 mb-4">Our Vision</h3>
              <p className="text-earth-700 leading-relaxed">
                To be the most trusted architecture firm in Punjabi Bagh, known for design excellence, client
                satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className="py-24 bg-earth-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-earth-900 mb-4">Milestones</h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start space-x-6 mb-8 last:mb-0"
              >
                <div className="bg-rust-600 text-white px-4 py-2 rounded-lg font-heading text-lg flex-shrink-0">
                  {milestone.year}
                </div>
                <div className="bg-white p-4 rounded-lg flex-grow shadow-sm">
                  <p className="text-earth-700">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-24 bg-rust-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl mb-4">Awards & Recognition</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-md p-8 rounded-2xl text-center"
              >
                <Award className="w-12 h-12 mx-auto mb-4 text-rust-200" />
                <h3 className="font-heading text-xl mb-2">{award.name}</h3>
                <p className="text-rust-200">Year: {award.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="font-heading text-4xl md:text-5xl text-earth-900 mb-4">
                Credentials & Affiliations
              </h2>
            </motion.div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-rust-50 p-6 rounded-xl"
              >
                <h3 className="font-heading text-2xl text-earth-900 mb-2">Council of Architecture</h3>
                <p className="text-earth-700">Registration Number: CA/38886/2001</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-rust-50 p-6 rounded-xl"
              >
                <h3 className="font-heading text-2xl text-earth-900 mb-4">Professional Memberships</h3>
                <ul className="space-y-2">
                  <li className="text-earth-700">
                    <span className="font-medium">IGBC:</span> Certified Professional Member since 2019
                  </li>
                  <li className="text-earth-700">
                    <span className="font-medium">IIID:</span> Member since 2013
                  </li>
                  <li className="text-earth-700">
                    <span className="font-medium">IIA:</span> Associate Member since 2011
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-earth-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl mb-6">Let's Create Something Remarkable</h2>
            <p className="text-xl text-earth-200 mb-10">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link
              href="/contact/"
              className="inline-flex items-center space-x-2 bg-rust-600 hover:bg-rust-700 text-white px-10 py-5 rounded-full font-medium text-xl transition-all duration-300 shadow-2xl hover:scale-105"
            >
              <span>Contact Us</span>
              <ArrowRight size={24} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
