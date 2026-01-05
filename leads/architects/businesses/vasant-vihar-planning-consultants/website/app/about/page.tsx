"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-4xl mx-auto">
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-zaffre-700 mb-6">Our Story</h1>
            <p className="font-body text-xl text-gray-600">14 years of architectural excellence in Pitampura</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="font-body text-lg text-gray-700 leading-relaxed mb-6">
              Vasant Vihar Planning Consultants was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Pitampura, we have spent 14 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="font-body text-lg text-gray-700 leading-relaxed mb-6">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 36+ completed projects spanning 445,511 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-zaffre-700 to-zaffre-600 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="font-heading text-3xl font-bold mb-4">Our Mission</h2>
              <p className="font-body text-lg text-white/90 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="font-heading text-3xl font-bold mb-4">Our Vision</h2>
              <p className="font-body text-lg text-white/90 leading-relaxed">
                To be the most trusted architecture firm in Pitampura, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="font-heading text-4xl font-bold text-zaffre-700 mb-12 text-center">Awards & Recognition</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { name: "GRIHA Exemplary Performance Award", year: "2020" },
              { name: "A+D Spectrum Foundation Architecture Award", year: "2020" },
            ].map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl shadow-lg"
              >
                <Award className="w-12 h-12 text-zaffre-600 mb-4" />
                <h3 className="font-heading text-2xl font-bold text-zaffre-700 mb-2">{award.name}</h3>
                <p className="font-body text-gray-600">Year: {award.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl mx-auto">
          <h2 className="font-heading text-4xl font-bold text-zaffre-700 mb-6">Let's Create Something Remarkable</h2>
          <p className="font-body text-xl text-gray-600 mb-8">Ready to transform your vision into reality? We'd love to hear about your project.</p>
          <Link href="/contact" className="inline-block px-10 py-4 bg-zaffre-600 text-white rounded-full font-body font-semibold text-lg hover:bg-zaffre-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
