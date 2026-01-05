"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Award, Target, Eye, ArrowRight } from "lucide-react";

export const metadata = {
  title: "About Us | Nehru Place Design Workshop - Noida Sector 18 Architects",
  description: "Learn about Nehru Place Design Workshop's 13 years of architectural excellence in Noida Sector 18. 13 professionals, 50+ projects. IIA member.",
};

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 md:py-28 bg-rose-dark text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-cinzel text-4xl md:text-6xl font-bold mb-6">
              Our Story
            </h1>
            <p className="font-lato text-xl md:text-2xl text-rose-dusty">
              13 years of architectural excellence in Noida Sector 18
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6 font-lato text-lg text-gray-700 leading-relaxed"
            >
              <p>
                Nehru Place Design Workshop was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Noida Sector 18, we have spent 13 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p>
                What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 50+ completed projects spanning 460,773 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
              </p>
              <p>
                Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 md:py-28 bg-rose-dark/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold text-rose-dark mb-4">
              Design Philosophy
            </h2>
            <p className="font-lato text-xl text-rose-primary max-w-3xl mx-auto">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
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
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <h3 className="font-cinzel text-xl font-bold text-rose-primary mb-3">
                  {item.title}
                </h3>
                <p className="font-lato text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-rose-primary text-white p-10 rounded-2xl"
            >
              <Target className="w-12 h-12 mb-6" />
              <h2 className="font-cinzel text-3xl font-bold mb-6">Our Mission</h2>
              <p className="font-lato text-lg leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-rose-dark text-white p-10 rounded-2xl"
            >
              <Eye className="w-12 h-12 mb-6" />
              <h2 className="font-cinzel text-3xl font-bold mb-6">Our Vision</h2>
              <p className="font-lato text-lg leading-relaxed">
                To be the most trusted architecture firm in Noida Sector 18, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 md:py-28 bg-rose-dark/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold text-rose-dark mb-4">
              Milestones
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-rose-primary"></div>
              <div className="space-y-8">
                {[
                  { year: "2011", event: "Firm established in Noida Sector 18" },
                  { year: "2016", event: "Completed 25th project milestone" },
                  { year: "2021", event: "Expanded team to 13 professionals" },
                  { year: "2021", event: "Won JK AYA Designer of the Year" },
                  { year: "Present", event: "50+ projects completed across 460,773 sq.ft" },
                ].map((milestone, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="relative pl-20"
                  >
                    <div className="absolute left-0 w-16 h-16 bg-rose-primary rounded-full flex items-center justify-center">
                      <span className="font-cinzel font-bold text-white text-sm">
                        {milestone.year}
                      </span>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                      <p className="font-lato text-lg text-gray-700">
                        {milestone.event}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold text-rose-dark mb-4">
              Awards & Recognition
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-rose-dark/5 p-8 rounded-2xl text-center"
            >
              <Award className="w-16 h-16 text-rose-primary mx-auto mb-4" />
              <h3 className="font-cinzel text-2xl font-bold text-rose-dark mb-2">
                JK AYA Designer of the Year
              </h3>
              <p className="font-lato text-gray-600">2021</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-rose-dark/5 p-8 rounded-2xl text-center"
            >
              <Award className="w-16 h-16 text-rose-primary mx-auto mb-4" />
              <h3 className="font-cinzel text-2xl font-bold text-rose-dark mb-2">
                HUDCO Design Award
              </h3>
              <p className="font-lato text-gray-600">2022</p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-12 text-center"
          >
            <div className="bg-rose-primary/10 p-8 rounded-2xl max-w-2xl mx-auto">
              <h3 className="font-cinzel text-xl font-bold text-rose-dark mb-4">
                Professional Credentials
              </h3>
              <p className="font-lato text-gray-700 mb-2">
                Council of Architecture Registration: CA/30629/2020
              </p>
              <p className="font-lato text-gray-700">
                IIA Associate Member since 2020
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-rose-primary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="font-lato text-lg md:text-xl mb-10 text-white/90">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="bg-white text-rose-primary px-10 py-5 rounded-full font-lato text-lg font-semibold hover:bg-rose-dark hover:text-white transition-all duration-300 hover:shadow-2xl inline-flex items-center gap-2"
            >
              Contact Us
              <ArrowRight size={24} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
