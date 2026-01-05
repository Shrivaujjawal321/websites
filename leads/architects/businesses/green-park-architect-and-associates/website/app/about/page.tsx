"use client";

import { BackgroundPaths } from "@/components/ui/background-paths";
import { motion } from "framer-motion";
import { Award, Target, Eye, TrendingUp } from "lucide-react";
import Link from "next/link";

const milestones = [
  { year: "2007", event: "Firm established in Pitampura" },
  { year: "2012", event: "Completed 25th project milestone" },
  { year: "2017", event: "Expanded team to 8 professionals" },
  { year: "2021", event: "Won GRIHA Exemplary Performance Award" },
  { year: "Present", event: "148+ projects completed across 165004 sq.ft" },
];

const awards = [
  { name: "GRIHA Exemplary Performance Award", year: "2024" },
  { name: "IIA Award for Excellence in Architecture", year: "2024" },
  { name: "Trends Excellence Award for Architecture", year: "2023" },
];

const philosophy = [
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

export default function AboutPage() {
  return (
    <>
      {/* Hero Section with Background Paths */}
      <BackgroundPaths title="Our Story">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-8"
        >
          <p className="text-xl md:text-2xl text-gray-600 font-source">
            17 years of architectural excellence in Pitampura
          </p>
        </motion.div>
      </BackgroundPaths>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none"
          >
            <p className="text-lg text-gray-700 mb-6 font-source leading-relaxed">
              Green Park Architect & Associates was founded with a singular vision: to create architecture
              that transcends the ordinary and enriches lives. Based in Pitampura, we have spent 17 years
              transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="text-lg text-gray-700 mb-6 font-source leading-relaxed">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive
              architectural practice serving clients across Delhi NCR and beyond. Today, with 148+ completed
              projects spanning 165,004 sq.ft, we continue to push boundaries while honoring the fundamental
              principles of good design.
            </p>
            <p className="text-lg text-gray-700 font-source leading-relaxed">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment
              to excellence. Each project we undertake is an opportunity to create something unique—a space
              that tells a story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-primary-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 font-montserrat">
              Design Philosophy
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto font-source">
              Human-centric design focused on user experience. At Green Park Architect & Associates,
              we believe that great architecture emerges from a deep understanding of context, client
              needs, and the interplay between form and function.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {philosophy.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <h3 className="text-xl font-semibold text-primary mb-3 font-montserrat">
                  {item.title}
                </h3>
                <p className="text-gray-600 font-source">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary to-forest text-white p-8 rounded-2xl"
            >
              <Target className="h-12 w-12 mb-4" />
              <h3 className="text-2xl font-bold mb-4 font-montserrat">Our Mission</h3>
              <p className="text-white/90 font-source leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute
                positively to the built environment through innovative design, technical expertise, and
                unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-forest to-primary text-white p-8 rounded-2xl"
            >
              <Eye className="h-12 w-12 mb-4" />
              <h3 className="text-2xl font-bold mb-4 font-montserrat">Our Vision</h3>
              <p className="text-white/90 font-source leading-relaxed">
                To be the most trusted architecture firm in Pitampura, known for design excellence,
                client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-primary-light">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 font-montserrat">
              Milestones
            </h2>
          </motion.div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 items-start"
              >
                <div className="flex-shrink-0">
                  <div className="bg-primary text-white px-4 py-2 rounded-lg font-bold font-montserrat min-w-[100px] text-center">
                    {milestone.year}
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <p className="text-gray-700 font-source">{milestone.event}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials & Awards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6 font-montserrat">
                Credentials & Affiliations
              </h2>
              <div className="space-y-6">
                <div className="bg-primary-light p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-primary mb-2 font-montserrat">
                    Council of Architecture
                  </h3>
                  <p className="text-gray-600 font-source">Registration Number: CA/92380/2010</p>
                </div>
                <div className="bg-primary-light p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-primary mb-3 font-montserrat">
                    Professional Memberships
                  </h3>
                  <ul className="space-y-2 text-gray-600 font-source">
                    <li><strong>IGBC:</strong> Certified Professional Member since 2017</li>
                    <li><strong>IIID:</strong> Member Member since 2019</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6 font-montserrat">
                Awards & Recognition
              </h2>
              <div className="space-y-4">
                {awards.map((award, index) => (
                  <motion.div
                    key={award.name}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gradient-to-r from-primary to-forest text-white p-6 rounded-lg flex items-start gap-4"
                  >
                    <Award className="h-8 w-8 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-lg mb-1 font-montserrat">{award.name}</h3>
                      <p className="text-white/80 font-source">Year: {award.year}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-forest text-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 font-montserrat">
              Let's Create Something Remarkable
            </h2>
            <p className="text-lg text-white/90 mb-8 font-source">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-primary hover:bg-white/90 transition duration-300 rounded-md font-semibold text-lg shadow-lg font-source"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
