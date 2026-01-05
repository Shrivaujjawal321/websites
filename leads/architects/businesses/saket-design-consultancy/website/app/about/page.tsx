"use client";

import { motion } from "framer-motion";
import { Award, Target, Eye, TrendingUp } from "lucide-react";

const milestones = [
  { year: "2005", event: "Firm established in South Extension" },
  { year: "2010", event: "Completed 25th project milestone" },
  { year: "2015", event: "Expanded team to 3 professionals" },
  { year: "2021", event: "Won IIA Award for Excellence in Architecture" },
  { year: "Present", event: "80+ projects completed across 102820 sq.ft" },
];

const awards = [
  {
    title: "IIA Award for Excellence in Architecture",
    year: "2021",
  },
  {
    title: "NDTV Design and Architecture Award",
    year: "2023",
  },
  {
    title: "HUDCO Design Award",
    year: "2019",
  },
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

export default function About() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-raisin-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-lora font-bold text-cream mb-6">
              Our Story
            </h1>
            <p className="text-xl text-gold font-barlow">
              19 years of architectural excellence in South Extension
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-raisin-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6 text-cream/80 font-barlow text-lg leading-relaxed"
          >
            <p>
              Saket Design Consultancy was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in South Extension, we have spent 19 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p>
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 80+ completed projects spanning 102820 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p>
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-24 bg-raisin-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-lora font-bold text-cream mb-4">
              Design Philosophy
            </h2>
            <p className="text-xl text-gold font-barlow max-w-3xl mx-auto">
              Human-centric design focused on user experience
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-cream/80 font-barlow text-lg text-center max-w-4xl mx-auto mb-12"
          >
            At Saket Design Consultancy, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Modern Contemporary approach ensures that every project we deliver is:
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {principles.map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-raisin-dark border border-raisin-light/20 p-6 rounded-lg hover:border-gold/50 transition-all"
              >
                <h3 className="text-xl font-lora font-bold text-gold mb-3">
                  {principle.title}
                </h3>
                <p className="text-cream/70 font-barlow">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-raisin-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-raisin-black border border-raisin-light/20 p-8 rounded-lg"
            >
              <Target className="w-12 h-12 text-gold mb-4" />
              <h3 className="text-3xl font-lora font-bold text-cream mb-4">
                Our Mission
              </h3>
              <p className="text-cream/80 font-barlow text-lg">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-raisin-black border border-raisin-light/20 p-8 rounded-lg"
            >
              <Eye className="w-12 h-12 text-gold mb-4" />
              <h3 className="text-3xl font-lora font-bold text-cream mb-4">
                Our Vision
              </h3>
              <p className="text-cream/80 font-barlow text-lg">
                To be the most trusted architecture firm in South Extension, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-24 bg-raisin-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-lora font-bold text-cream mb-4">
              Milestones
            </h2>
            <p className="text-xl text-cream/70 font-barlow">
              Our journey of growth and achievement
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gold/30" />
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex items-center ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8"}`}>
                    <div className="bg-raisin-dark border border-raisin-light/20 p-6 rounded-lg hover:border-gold/50 transition-all">
                      <h3 className="text-2xl font-lora font-bold text-gold mb-2">
                        {milestone.year}
                      </h3>
                      <p className="text-cream/80 font-barlow">{milestone.event}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2">
                    <div className="w-4 h-4 bg-gold rounded-full border-4 border-raisin-black" />
                  </div>
                  <div className="w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-24 bg-raisin-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-lora font-bold text-cream mb-4">
              Awards & Recognition
            </h2>
            <p className="text-xl text-cream/70 font-barlow">
              Celebrating excellence in architectural design
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-raisin-black border border-raisin-light/20 p-8 rounded-lg text-center hover:border-gold/50 transition-all"
              >
                <Award className="w-16 h-16 text-gold mx-auto mb-4" />
                <h3 className="text-xl font-lora font-bold text-cream mb-2">
                  {award.title}
                </h3>
                <p className="text-gold font-barlow text-lg">{award.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-24 bg-raisin-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-raisin-dark border border-raisin-light/20 p-8 rounded-lg"
          >
            <h2 className="text-3xl font-lora font-bold text-cream mb-6 text-center">
              Credentials & Affiliations
            </h2>

            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-xl font-lora font-semibold text-gold mb-2">
                  Council of Architecture
                </h3>
                <p className="text-cream/80 font-barlow">
                  Registration Number: CA/46537/2014
                </p>
              </div>

              <div className="border-t border-raisin-light/20 pt-6">
                <h3 className="text-xl font-lora font-semibold text-gold mb-4 text-center">
                  Professional Memberships
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-cream font-barlow font-semibold">IIA</p>
                    <p className="text-cream/70 font-barlow text-sm">Associate Member since 2013</p>
                  </div>
                  <div>
                    <p className="text-cream font-barlow font-semibold">IIID</p>
                    <p className="text-cream/70 font-barlow text-sm">Member since 2019</p>
                  </div>
                  <div>
                    <p className="text-cream font-barlow font-semibold">IGBC</p>
                    <p className="text-cream/70 font-barlow text-sm">Certified Professional since 2021</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-raisin-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-lora font-bold text-cream mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="text-xl text-cream/70 font-barlow mb-8">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <a
              href="/contact"
              className="bg-gold text-raisin-dark px-10 py-5 rounded-md font-barlow font-semibold text-lg hover:bg-gold-light transition-all duration-300 inline-block"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
