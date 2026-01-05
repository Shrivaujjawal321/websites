"use client";

import { BackgroundPaths } from "@/components/ui/background-paths";
import { motion } from "framer-motion";
import Link from "next/link";
import { Award, Calendar, Users, Target } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      {/* Hero Section with Background Paths */}
      <BackgroundPaths title="Our Story">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-lg md:text-xl text-ocean-700 dark:text-ocean-300 max-w-2xl mx-auto mb-8"
        >
          15 years of architectural excellence in Preet Vihar
        </motion.p>
      </BackgroundPaths>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="prose prose-lg max-w-none"
          >
            <p className="text-lg text-ocean-800 leading-relaxed mb-6">
              Nehru Place Architects was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Preet Vihar, we have spent 15 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="text-lg text-ocean-800 leading-relaxed mb-6">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 99+ completed projects spanning 94,187 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="text-lg text-ocean-800 leading-relaxed">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-ocean-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-philosopher text-ocean-900 mb-4">
              Design Philosophy
            </h2>
            <p className="text-xl text-ocean-700 max-w-3xl mx-auto">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Contextually Responsive",
                description: "Designed to harmonize with its surroundings"
              },
              {
                title: "Functionally Excellent",
                description: "Optimized for how spaces are actually used"
              },
              {
                title: "Aesthetically Refined",
                description: "Beautiful in its simplicity and detail"
              },
              {
                title: "Sustainably Conscious",
                description: "Mindful of environmental impact"
              },
              {
                title: "Technologically Current",
                description: "Leveraging latest tools and methods"
              },
              {
                title: "Client-Focused",
                description: "Tailored to your unique vision and needs"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-md border border-ocean-200"
              >
                <h3 className="text-lg font-bold font-philosopher text-ocean-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-ocean-700">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-ocean-50 p-8 rounded-xl shadow-lg border border-ocean-200"
            >
              <div className="w-14 h-14 bg-ocean-500 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold font-philosopher text-ocean-900 mb-4">
                Our Mission
              </h3>
              <p className="text-ocean-800 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-ocean-50 p-8 rounded-xl shadow-lg border border-ocean-200"
            >
              <div className="w-14 h-14 bg-ocean-500 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold font-philosopher text-ocean-900 mb-4">
                Our Vision
              </h3>
              <p className="text-ocean-800 leading-relaxed">
                To be the most trusted architecture firm in Preet Vihar, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-ocean-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-philosopher mb-4">
              Our Milestones
            </h2>
            <p className="text-xl text-ocean-200">
              A journey of growth and achievement
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-8">
            {[
              { year: "2009", event: "Firm established in Preet Vihar" },
              { year: "2014", event: "Completed 25th project milestone" },
              { year: "2019", event: "Expanded team to 14 professionals" },
              { year: "2021", event: "Won JK AYA Designer of the Year" },
              { year: "Present", event: "99+ projects completed across 94,187 sq.ft" }
            ].map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-start space-x-6 bg-ocean-800 p-6 rounded-lg"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-ocean-500 rounded-full flex items-center justify-center">
                    <Calendar className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-philosopher mb-2">{milestone.year}</h3>
                  <p className="text-ocean-200 text-lg">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-ocean-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-philosopher text-ocean-900 mb-4">
              Credentials & Affiliations
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-6 rounded-lg shadow-md border border-ocean-200"
            >
              <h3 className="text-xl font-bold font-philosopher text-ocean-900 mb-3">
                Council of Architecture
              </h3>
              <p className="text-ocean-700">Registration Number: CA/84865/2004</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white p-6 rounded-lg shadow-md border border-ocean-200"
            >
              <h3 className="text-xl font-bold font-philosopher text-ocean-900 mb-3">
                Professional Memberships
              </h3>
              <ul className="text-ocean-700 space-y-2">
                <li>IIID - Member since 2021</li>
                <li>IIA - Associate Member since 2018</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-ocean-800 to-ocean-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-philosopher mb-6">
              Let&apos;s Create Something Remarkable
            </h2>
            <p className="text-xl text-ocean-200 mb-8 max-w-2xl mx-auto">
              Ready to transform your vision into reality? We&apos;d love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="inline-block px-10 py-5 bg-white text-ocean-900 font-bold rounded-lg shadow-xl hover:shadow-2xl transition transform hover:-translate-y-1 hover:scale-105"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
