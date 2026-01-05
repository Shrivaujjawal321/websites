"use client";
import { motion } from "framer-motion";
import { Award, CheckCircle, Users, Target } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-cream to-cream-dark">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold text-claret mb-6"
          >
            Our Story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-wine"
          >
            20 years of architectural excellence in Kalkaji
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none"
          >
            <p className="text-lg text-claret leading-relaxed mb-6">
              Nehru Place Interior Architects was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Kalkaji, we have spent 20 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="text-lg text-claret leading-relaxed mb-6">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 113+ completed projects spanning 255,102 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="text-lg text-claret leading-relaxed">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 px-4 bg-wine">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-cream mb-12 text-center"
          >
            Design Philosophy
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl text-cream-dark text-center mb-12 max-w-3xl mx-auto"
          >
            At Nehru Place Interior Architects, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Contextually Responsive: Designed to harmonize with its surroundings",
              "Functionally Excellent: Optimized for how spaces are actually used",
              "Aesthetically Refined: Beautiful in its simplicity and detail",
              "Sustainably Conscious: Mindful of environmental impact",
              "Technologically Current: Leveraging latest tools and methods",
            ].map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-cream/10 backdrop-blur-sm border border-cream/20 rounded-lg p-6"
              >
                <CheckCircle className="w-8 h-8 text-cream mb-3" />
                <p className="text-cream">{principle}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-claret text-cream p-8 rounded-lg"
          >
            <Target className="w-12 h-12 mb-4" />
            <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
            <p className="text-cream-dark text-lg">
              To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-wine text-cream p-8 rounded-lg"
          >
            <Users className="w-12 h-12 mb-4" />
            <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
            <p className="text-cream-dark text-lg">
              To be the most trusted architecture firm in Kalkaji, known for design excellence, client satisfaction, and meaningful contribution to urban development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 px-4 bg-cream-dark">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-claret mb-12 text-center"
          >
            Milestones
          </motion.h2>

          <div className="space-y-6">
            {[
              { year: "2004", event: "Firm established in Kalkaji" },
              { year: "2009", event: "Completed 25th project milestone" },
              { year: "2014", event: "Expanded team to 7 professionals" },
              { year: "2021", event: "Won Trends Excellence Award for Architecture" },
              { year: "Present", event: "113+ projects completed across 255,102 sq.ft" },
            ].map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-6 bg-cream p-6 rounded-lg shadow-md"
              >
                <div className="bg-claret text-cream px-4 py-2 rounded-lg font-bold min-w-[100px] text-center">
                  {milestone.year}
                </div>
                <p className="text-claret text-lg flex-1">{milestone.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-claret mb-12 text-center"
          >
            Awards & Recognition
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Trends Excellence Award for Architecture", year: "2024" },
              { name: "Archidesign Award for Sustainable Design", year: "2019" },
              { name: "NDTV Design and Architecture Award", year: "2020" },
            ].map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-8 bg-wine rounded-lg"
              >
                <Award className="w-16 h-16 text-cream mx-auto mb-4" />
                <h3 className="text-xl font-bold text-cream mb-2">{award.name}</h3>
                <p className="text-cream-dark">Year: {award.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 px-4 bg-claret">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-cream mb-8"
          >
            Credentials & Affiliations
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl text-cream-dark mb-8"
          >
            Council of Architecture Registration Number: CA/16564/2006
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-cream/10 backdrop-blur-sm border border-cream/20 rounded-lg p-6"
            >
              <h4 className="text-xl font-bold text-cream mb-2">IIA</h4>
              <p className="text-cream-dark">Associate Member since 2020</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-cream/10 backdrop-blur-sm border border-cream/20 rounded-lg p-6"
            >
              <h4 className="text-xl font-bold text-cream mb-2">IIID</h4>
              <p className="text-cream-dark">Member since 2018</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-cream/10 backdrop-blur-sm border border-cream/20 rounded-lg p-6"
            >
              <h4 className="text-xl font-bold text-cream mb-2">IGBC</h4>
              <p className="text-cream-dark">Certified Professional since 2022</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-claret mb-6"
          >
            Let's Create Something Remarkable
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl text-wine mb-8"
          >
            Ready to transform your vision into reality? We'd love to hear about your project.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Link
              href="/contact"
              className="px-8 py-4 bg-claret text-cream rounded-lg font-semibold hover:bg-wine transition-all duration-300 inline-block"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
