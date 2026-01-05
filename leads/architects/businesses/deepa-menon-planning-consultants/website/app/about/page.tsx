"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-dark to-dark-light text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-gold mb-6">
              Our Story
            </h1>
            <p className="font-sans text-xl text-cream/80 max-w-3xl mx-auto">
              20 years of architectural excellence in Punjabi Bagh
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-32 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6 text-lg leading-relaxed"
          >
            <p className="font-sans text-dark/90">
              Deepa Menon Planning Consultants was founded with a singular vision: to create architecture that
              transcends the ordinary and enriches lives. Based in Punjabi Bagh, we have spent 20 years transforming
              this vision into reality through thoughtful design and meticulous execution.
            </p>

            <p className="font-sans text-dark/90">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural
              practice serving clients across Delhi NCR and beyond. Today, with 61+ completed projects spanning 87,426
              sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>

            <p className="font-sans text-dark/90">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence.
              Each project we undertake is an opportunity to create something unique—a space that tells a story, serves
              a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 md:py-32 bg-dark text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gold mb-6">
              Design Philosophy
            </h2>
            <p className="font-serif text-xl text-cream/80 max-w-3xl mx-auto">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <p className="font-sans text-lg text-cream/90 mb-8 leading-relaxed">
              At Deepa Menon Planning Consultants, we believe that great architecture emerges from a deep understanding
              of context, client needs, and the interplay between form and function. Our Modern Contemporary approach
              ensures that every project we deliver is:
            </p>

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
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="text-gold flex-shrink-0 mt-1" size={24} />
                  <p className="font-sans text-cream/90">{principle}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-sm shadow-sm"
            >
              <h3 className="font-serif text-3xl font-bold text-gold mb-6">Our Mission</h3>
              <p className="font-sans text-dark/80 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively
                to the built environment through innovative design, technical expertise, and unwavering commitment to
                quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-sm shadow-sm"
            >
              <h3 className="font-serif text-3xl font-bold text-gold mb-6">Our Vision</h3>
              <p className="font-sans text-dark/80 leading-relaxed">
                To be the most trusted architecture firm in Punjabi Bagh, known for design excellence, client
                satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 md:py-32 bg-dark text-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gold mb-4">
              Milestones
            </h2>
          </div>

          <div className="space-y-8">
            {[
              { year: "2004", event: "Firm established in Punjabi Bagh" },
              { year: "2009", event: "Completed 25th project milestone" },
              { year: "2014", event: "Expanded team to 12 professionals" },
              { year: "2021", event: "Won World Architecture Festival Award Nominee" },
              { year: "Present", event: "61+ projects completed across 87,426 sq.ft" },
            ].map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-6 border-l-2 border-gold pl-6"
              >
                <div className="flex-shrink-0">
                  <span className="font-serif text-2xl font-bold text-gold">{milestone.year}</span>
                </div>
                <div>
                  <p className="font-sans text-lg text-cream/90">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials & Awards */}
      <section className="py-20 md:py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Credentials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="font-serif text-3xl font-bold text-dark mb-6">
                Credentials & Affiliations
              </h3>

              <div className="space-y-6">
                <div className="bg-white p-6 rounded-sm shadow-sm">
                  <h4 className="font-serif text-xl font-semibold text-gold mb-2">
                    Council of Architecture
                  </h4>
                  <p className="font-sans text-dark/70">Registration Number: CA/96986/2018</p>
                </div>

                <div className="bg-white p-6 rounded-sm shadow-sm">
                  <h4 className="font-serif text-xl font-semibold text-gold mb-3">
                    Professional Memberships
                  </h4>
                  <ul className="space-y-2 font-sans text-dark/70">
                    <li>IIID: Member Member since 2019</li>
                    <li>IGBC: Certified Professional Member since 2021</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Awards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="font-serif text-3xl font-bold text-dark mb-6">
                Awards & Recognition
              </h3>

              <div className="bg-white p-8 rounded-sm shadow-sm">
                <div className="flex items-start gap-4">
                  <Award className="text-gold flex-shrink-0" size={32} />
                  <div>
                    <h4 className="font-serif text-xl font-semibold text-dark mb-2">
                      World Architecture Festival Award Nominee
                    </h4>
                    <p className="font-sans text-dark/70">Year: 2018</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gold text-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Let's Create Something Remarkable
          </h2>
          <p className="font-sans text-lg mb-8 opacity-90">
            Ready to transform your vision into reality? We'd love to hear about your project.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-dark text-cream font-sans font-semibold rounded-sm hover:bg-dark-light transition-all duration-300"
          >
            Contact Us
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </>
  );
}
