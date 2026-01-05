"use client";

import { BackgroundPaths } from "@/components/ui/background-paths";
import { motion } from "framer-motion";
import Link from "next/link";
import { Award, Target, Eye } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section with Background Paths */}
      <BackgroundPaths title="Our Story" />

      {/* Content Section */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <p className="font-body text-lg text-burgundy-800/90 leading-relaxed mb-6">
              Hauz Khas Urban Designers was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Defence Colony, we have spent 22 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="font-body text-lg text-burgundy-800/90 leading-relaxed mb-6">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 101+ completed projects spanning 93,128 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="font-body text-lg text-burgundy-800/90 leading-relaxed">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-burgundy-900 mb-4">
              Design Philosophy
            </h2>
            <p className="font-body text-xl text-burgundy-800/80 max-w-3xl mx-auto">
              Human-centric design focused on user experience
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <p className="font-body text-lg text-burgundy-800/90 leading-relaxed mb-8">
              At Hauz Khas Urban Designers, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Industrial Chic approach ensures that every project we deliver is:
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
              ].map((principle, index) => (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-light p-6 rounded-lg"
                >
                  <h3 className="font-heading text-xl font-bold text-burgundy-900 mb-2">
                    {principle.title}
                  </h3>
                  <p className="font-body text-burgundy-800/80">
                    {principle.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-burgundy-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <Target className="w-8 h-8 mr-3" />
                <h2 className="font-heading text-3xl font-bold">Our Mission</h2>
              </div>
              <p className="font-body text-white/90 text-lg leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <Eye className="w-8 h-8 mr-3" />
                <h2 className="font-heading text-3xl font-bold">Our Vision</h2>
              </div>
              <p className="font-body text-white/90 text-lg leading-relaxed">
                To be the most trusted architecture firm in Defence Colony, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-burgundy-900 mb-4">
              Milestones
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              { year: "2002", event: "Firm established in Defence Colony" },
              { year: "2007", event: "Completed 25th project milestone" },
              { year: "2012", event: "Expanded team to 4 professionals" },
              { year: "2021", event: "Won A+D Spectrum Foundation Architecture Award" },
              { year: "Present", event: "101+ projects completed across 93,128 sq.ft" },
            ].map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start bg-white p-6 rounded-lg shadow-md"
              >
                <div className="font-heading text-2xl font-bold text-burgundy-900 min-w-[100px]">
                  {milestone.year}
                </div>
                <div className="font-body text-lg text-burgundy-800/90">
                  {milestone.event}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-burgundy-900 mb-4">
              Credentials & Affiliations
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-light p-8 rounded-lg text-center"
            >
              <h3 className="font-heading text-2xl font-bold text-burgundy-900 mb-4">
                Council of Architecture
              </h3>
              <p className="font-body text-burgundy-800/80">
                Registration Number: CA/6849/2006
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-light p-8 rounded-lg"
            >
              <h3 className="font-heading text-2xl font-bold text-burgundy-900 mb-4 text-center">
                Professional Memberships
              </h3>
              <ul className="font-body text-burgundy-800/80 space-y-2">
                <li>IIA: Associate Member since 2019</li>
                <li>IIID: Member since 2019</li>
              </ul>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto mt-8 bg-burgundy-900 text-white p-8 rounded-lg text-center"
          >
            <Award className="w-12 h-12 mx-auto mb-4" />
            <h3 className="font-heading text-2xl font-bold mb-2">
              A+D Spectrum Foundation Architecture Award
            </h3>
            <p className="font-body text-white/90">Year: 2023</p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-burgundy-900 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
              Let&apos;s Create Something Remarkable
            </h2>
            <p className="font-body text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Ready to transform your vision into reality? We&apos;d love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-light text-burgundy-900 font-semibold rounded-lg hover:bg-light-hover transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
