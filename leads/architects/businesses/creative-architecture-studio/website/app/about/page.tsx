"use client";
import { motion } from "framer-motion";
import { Award, Users, Building2, Target, Eye, Lightbulb, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 px-4 bg-gradient-to-br from-deep-plum-950 via-deep-plum-900 to-deep-plum-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-vollkorn font-bold text-gold-100 mb-6">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl text-gold-300/80 font-inter">
              11 years of architectural excellence in Preet Vihar
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-4 bg-deep-plum-900/30">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 text-lg text-gold-200/80 font-inter leading-relaxed"
          >
            <p>
              Creative Architecture Studio was founded with a singular vision: to create architecture that transcends
              the ordinary and enriches lives. Based in Preet Vihar, we have spent 11 years transforming this vision
              into reality through thoughtful design and meticulous execution.
            </p>
            <p>
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural
              practice serving clients across Delhi NCR and beyond. Today, with 96+ completed projects spanning 349,362
              sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p>
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to
              excellence. Each project we undertake is an opportunity to create something unique—a space that tells a
              story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-24 px-4 bg-deep-plum-950">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-gold-100 mb-6">
              Design Philosophy
            </h2>
            <p className="text-xl text-gold-300/80 font-inter max-w-3xl mx-auto">
              Sustainable design that respects environment and culture
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Contextually Responsive",
                description: "Designed to harmonize with its surroundings",
              },
              {
                title: "Functionally Excellence",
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
                title: "Client-Focused",
                description: "Built around your unique needs",
              },
            ].map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="p-6 bg-deep-plum-900/30 border border-gold-600/20 rounded-xl hover:border-gold-600/40 transition-all"
              >
                <h3 className="text-xl font-vollkorn font-bold text-gold-100 mb-3">
                  {principle.title}
                </h3>
                <p className="text-gold-200/70 font-inter">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 px-4 bg-deep-plum-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-deep-plum-950/50 border-2 border-gold-600/20 rounded-2xl p-10"
            >
              <div className="w-16 h-16 bg-gold-600/20 rounded-2xl flex items-center justify-center mb-6">
                <Target size={32} className="text-gold-400" />
              </div>
              <h2 className="text-3xl font-vollkorn font-bold text-gold-100 mb-6">
                Our Mission
              </h2>
              <p className="text-gold-200/80 font-inter leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to
                the built environment through innovative design, technical expertise, and unwavering commitment to
                quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-deep-plum-950/50 border-2 border-gold-600/20 rounded-2xl p-10"
            >
              <div className="w-16 h-16 bg-gold-600/20 rounded-2xl flex items-center justify-center mb-6">
                <Eye size={32} className="text-gold-400" />
              </div>
              <h2 className="text-3xl font-vollkorn font-bold text-gold-100 mb-6">
                Our Vision
              </h2>
              <p className="text-gold-200/80 font-inter leading-relaxed">
                To be the most trusted architecture firm in Preet Vihar, known for design excellence, client
                satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-24 px-4 bg-deep-plum-950">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-gold-100 mb-4">
              Milestones
            </h2>
          </motion.div>

          <div className="space-y-6">
            {[
              { year: "2013", event: "Firm established in Preet Vihar" },
              { year: "2018", event: "Completed 25th project milestone" },
              { year: "2021", event: "Won IIA Award for Excellence in Architecture" },
              { year: "2023", event: "Expanded team to 8 professionals" },
              { year: "Present", event: "96+ projects completed across 349,362 sq.ft" },
            ].map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="flex items-center space-x-6 p-6 bg-deep-plum-900/30 border-l-4 border-gold-600 rounded-r-xl"
              >
                <span className="text-3xl font-vollkorn font-bold text-gold-400 min-w-[100px]">
                  {milestone.year}
                </span>
                <span className="text-lg font-inter text-gold-200/80">
                  {milestone.event}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials & Awards */}
      <section className="py-24 px-4 bg-deep-plum-900/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-gold-100 mb-4">
              Credentials & Recognition
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-deep-plum-950/50 border-2 border-gold-600/20 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-vollkorn font-bold text-gold-100 mb-4">
                Council of Architecture
              </h3>
              <p className="text-gold-200/80 font-inter">
                Registration Number: <span className="text-gold-400 font-semibold">CA/13264/2015</span>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="bg-deep-plum-950/50 border-2 border-gold-600/20 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-vollkorn font-bold text-gold-100 mb-4">
                Professional Memberships
              </h3>
              <p className="text-gold-200/80 font-inter">
                <span className="font-semibold text-gold-400">IIA:</span> Associate Member since 2018
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "IIA Award for Excellence in Architecture",
                year: "2022",
              },
              {
                title: "GRIHA Exemplary Performance Award",
                year: "2024",
              },
            ].map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gold-600/10 to-gold-700/5 border-2 border-gold-600/30 rounded-2xl p-8"
              >
                <div className="w-12 h-12 bg-gold-600/20 rounded-xl flex items-center justify-center mb-4">
                  <Award size={24} className="text-gold-400" />
                </div>
                <h3 className="text-xl font-vollkorn font-bold text-gold-100 mb-2">
                  {award.title}
                </h3>
                <p className="text-gold-300/70 font-inter">
                  Year: {award.year}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-br from-deep-plum-900 to-deep-plum-950">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-gold-100 mb-6">
              Let&apos;s Create Something Remarkable
            </h2>
            <p className="text-xl text-gold-300/80 font-inter mb-10 max-w-2xl mx-auto">
              Ready to transform your vision into reality? We&apos;d love to hear about your project.
            </p>
            <Link href="/contact">
              <Button size="lg" className="text-lg px-10 py-7 shadow-2xl shadow-gold-600/20">
                Contact Us
                <ArrowRight className="ml-2" size={22} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
