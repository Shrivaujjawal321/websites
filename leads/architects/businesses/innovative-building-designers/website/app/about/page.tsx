"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Award, Users, Target, Building2 } from "lucide-react";
import { BackgroundPaths } from "@/components/ui/background-paths";

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section with Background Paths */}
      <BackgroundPaths title="Our Story">
        <p className="text-xl md:text-2xl text-gray-700 font-body max-w-3xl mx-auto">
          15 years of architectural excellence in Paschim Vihar
        </p>
      </BackgroundPaths>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="prose prose-lg max-w-none"
            >
              <p className="text-lg text-gray-700 font-body leading-relaxed mb-6">
                Innovative Building Designers was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Paschim Vihar, we have spent 15 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="text-lg text-gray-700 font-body leading-relaxed mb-6">
                What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 147+ completed projects spanning 306,776 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
              </p>
              <p className="text-lg text-gray-700 font-body leading-relaxed">
                Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-cerise-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold font-heading text-cherry-700 mb-6">
                Design Philosophy
              </h2>
              <p className="text-xl font-semibold text-cerise-600 font-body mb-8">
                Innovative solutions for modern living challenges
              </p>
              <p className="text-lg text-gray-700 font-body leading-relaxed mb-8">
                At Innovative Building Designers, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Modern Contemporary approach ensures that every project we deliver is:
              </p>
              <ul className="space-y-4">
                {[
                  { title: "Contextually Responsive", desc: "Designed to harmonize with its surroundings" },
                  { title: "Functionally Excellence", desc: "Optimized for how spaces are actually used" },
                  { title: "Aesthetically Refined", desc: "Beautiful in its simplicity and detail" },
                  { title: "Sustainably Conscious", desc: "Mindful of environmental impact" },
                  { title: "Technologically Current", desc: "Leveraging latest tools and methods" },
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-2 h-2 bg-cerise-600 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <span className="font-semibold text-cherry-700 font-body">{item.title}:</span>
                      <span className="text-gray-700 font-body"> {item.desc}</span>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-cerise-50 to-cherry-50 p-8 rounded-2xl"
            >
              <Target className="w-12 h-12 text-cerise-600 mb-4" />
              <h3 className="text-3xl font-bold font-heading text-cherry-700 mb-4">
                Our Mission
              </h3>
              <p className="text-gray-700 font-body leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-cherry-50 to-cerise-50 p-8 rounded-2xl"
            >
              <Building2 className="w-12 h-12 text-cherry-700 mb-4" />
              <h3 className="text-3xl font-bold font-heading text-cherry-700 mb-4">
                Our Vision
              </h3>
              <p className="text-gray-700 font-body leading-relaxed">
                To be the most trusted architecture firm in Paschim Vihar, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-cerise-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-cherry-700 mb-12 text-center">
              Our Journey
            </h2>
            <div className="space-y-8">
              {[
                { year: "2009", event: "Firm established in Paschim Vihar" },
                { year: "2014", event: "Completed 25th project milestone" },
                { year: "2019", event: "Expanded team to 5 professionals" },
                { year: "2021", event: "Won Trends Excellence Award for Architecture" },
                { year: "Present", event: "147+ projects completed across 306,776 sq.ft" },
              ].map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-6 items-start"
                >
                  <div className="bg-cerise-600 text-white px-4 py-2 rounded-lg font-bold font-heading text-xl min-w-[100px] text-center">
                    {milestone.year}
                  </div>
                  <p className="text-lg text-gray-700 font-body pt-1">{milestone.event}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Credentials & Awards */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Credentials */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h3 className="text-3xl font-bold font-heading text-cherry-700 mb-6">
                  Credentials & Affiliations
                </h3>
                <div className="space-y-6">
                  <div className="border-l-4 border-cerise-600 pl-4">
                    <h4 className="font-semibold text-xl font-heading text-cherry-700 mb-2">
                      Council of Architecture
                    </h4>
                    <p className="text-gray-600 font-body">Registration Number: CA/6183/2014</p>
                  </div>
                  <div className="border-l-4 border-cerise-600 pl-4">
                    <h4 className="font-semibold text-xl font-heading text-cherry-700 mb-2">
                      Professional Memberships
                    </h4>
                    <p className="text-gray-600 font-body">IGBC - Certified Professional Member since 2022</p>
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
                <h3 className="text-3xl font-bold font-heading text-cherry-700 mb-6">
                  Awards & Recognition
                </h3>
                <div className="space-y-6">
                  <div className="bg-cerise-50 p-6 rounded-xl border border-cerise-200">
                    <Award className="w-10 h-10 text-cerise-600 mb-3" />
                    <h4 className="font-semibold text-xl font-heading text-cherry-700 mb-2">
                      Trends Excellence Award for Architecture
                    </h4>
                    <p className="text-gray-600 font-body">Year: 2020</p>
                  </div>
                  <div className="bg-cerise-50 p-6 rounded-xl border border-cerise-200">
                    <Award className="w-10 h-10 text-cerise-600 mb-3" />
                    <h4 className="font-semibold text-xl font-heading text-cherry-700 mb-2">
                      JK AYA Designer of the Year
                    </h4>
                    <p className="text-gray-600 font-body">Year: 2020</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cerise-600 to-cherry-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">
              Let's Create Something Remarkable
            </h2>
            <p className="text-xl font-body mb-8 max-w-2xl mx-auto">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-cerise-600 px-8 py-4 rounded-full font-semibold font-body text-lg hover:bg-cerise-50 transition-all shadow-lg hover:shadow-xl"
            >
              Contact Us
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
