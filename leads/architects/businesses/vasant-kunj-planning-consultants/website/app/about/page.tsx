"use client";

import { motion } from "framer-motion";
import { Users, Target, Award, TrendingUp } from "lucide-react";
import Link from "next/link";

const values = [
  {
    icon: Target,
    title: "Innovation",
    description:
      "Pushing boundaries with creative solutions that redefine architectural possibilities.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "Commitment to the highest standards in every project we undertake.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Working closely with clients to understand and exceed their expectations.",
  },
  {
    icon: TrendingUp,
    title: "Sustainability",
    description:
      "Designing with the future in mind, prioritizing eco-friendly practices.",
  },
];

export default function About() {
  return (
    <>
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-oxblood-950 via-burgundy-900 to-oxblood-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl md:text-7xl font-black text-white mb-6">
              About Us
            </h1>
            <p className="font-body text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              25 Years of Architectural Excellence in Greater Kailash
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-black text-oxblood-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 font-body text-lg text-gray-700 leading-relaxed">
                <p>
                  Vasant Kunj Planning Consultants was founded with a singular vision: to
                  create architecture that transcends the ordinary and enriches lives.
                  Based in Greater Kailash, we have spent 25 years transforming this
                  vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our journey has been marked by a commitment to innovation, sustainability,
                  and excellence. We believe that great architecture is more than just
                  buildings—it's about creating spaces that inspire, function seamlessly,
                  and stand the test of time.
                </p>
                <p className="font-bold text-oxblood-900">
                  Innovative solutions for modern living challenges
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-burgundy-200 to-oxblood-300 rounded-none border-8 border-oxblood-900 shadow-2xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center text-oxblood-900 font-heading text-2xl font-bold">
                  [Office Image]
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-24 bg-oxblood-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-black mb-4">
              Our Credentials
            </h2>
            <p className="font-body text-lg text-white/80">
              Numbers that reflect our commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { number: "48+", label: "Completed Projects" },
              { number: "10", label: "Professional Team Members" },
              { number: "25", label: "Years of Experience" },
            ].map((credential, index) => (
              <motion.div
                key={credential.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center border-2 border-burgundy-300 p-8 hover:bg-burgundy-950 transition-colors duration-300"
              >
                <div className="font-heading text-6xl md:text-7xl font-black mb-4 text-burgundy-200">
                  {credential.number}
                </div>
                <div className="font-body text-lg uppercase tracking-wider">
                  {credential.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-black text-oxblood-900 mb-4">
              Our Values
            </h2>
            <p className="font-body text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide our work and define our approach
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="mb-6 flex justify-center">
                  <div className="w-20 h-20 bg-oxblood-900 group-hover:bg-burgundy-800 transition-colors duration-300 flex items-center justify-center">
                    <value.icon size={40} className="text-white" />
                  </div>
                </div>
                <h3 className="font-heading text-2xl font-bold text-oxblood-900 mb-3">
                  {value.title}
                </h3>
                <p className="font-body text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-burgundy-950 to-oxblood-950 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-4xl md:text-5xl font-black mb-6"
          >
            Let's Build Something Extraordinary
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-xl text-white/90 mb-12"
          >
            Ready to discuss your architectural vision? We're here to help.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              href="/contact"
              className="inline-block px-12 py-5 bg-white text-oxblood-900 font-body font-bold text-lg uppercase tracking-wider hover:bg-burgundy-100 transition-all duration-300"
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
