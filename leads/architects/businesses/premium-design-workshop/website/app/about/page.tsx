"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Award, Target, Eye, CheckCircle, Users } from "lucide-react";

const milestones = [
  { year: "2004", event: "Firm established in Vasant Vihar" },
  { year: "2009", event: "Completed 25th project milestone" },
  { year: "2014", event: "Expanded team to 14 professionals" },
  { year: "2021", event: "Won JK AYA Designer of the Year" },
  { year: "Present", event: "74+ projects completed across 80,022 sq.ft" },
];

const awards = [
  {
    title: "JK AYA Designer of the Year",
    year: "2018",
  },
  {
    title: "IIA Award for Excellence in Architecture",
    year: "2018",
  },
  {
    title: "NDTV Design and Architecture Award",
    year: "2020",
  },
];

const values = [
  "Contextually Responsive: Designed to harmonize with its surroundings",
  "Functionally Excellent: Optimized for how spaces are actually used",
  "Aesthetically Refined: Beautiful in its simplicity and detail",
  "Sustainably Conscious: Mindful of environmental impact",
  "Technologically Current: Leveraging latest tools and methods",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-glaucous-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-glaucous-dark mb-6">
              Our Story
            </h1>
            <p className="font-body text-xl md:text-2xl text-glaucous-600 mb-4">
              20 years of architectural excellence in Vasant Vihar
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-glaucous-dark">
                About Premium Design Workshop
              </h2>
              <p className="font-body text-lg text-glaucous-600 leading-relaxed">
                Premium Design Workshop was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Vasant Vihar, we have spent 20 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="font-body text-lg text-glaucous-600 leading-relaxed">
                What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 74+ completed projects spanning 80,022 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
              </p>
              <p className="font-body text-lg text-glaucous-600 leading-relaxed">
                Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=1000&fit=crop"
                  alt="Premium Design Workshop"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-glaucous-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-glaucous-dark mb-4">
              Design Philosophy
            </h2>
            <p className="font-body text-xl text-glaucous-primary max-w-3xl mx-auto mb-8 italic">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
            <p className="font-body text-lg text-glaucous-600 max-w-3xl mx-auto">
              At Premium Design Workshop, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Industrial Chic approach ensures that every project we deliver is:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-3 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <CheckCircle className="text-glaucous-primary flex-shrink-0 mt-1" size={24} />
                <p className="font-body text-glaucous-600">{value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 bg-gradient-to-br from-glaucous-primary to-glaucous-dark text-white rounded-2xl shadow-xl"
            >
              <Target className="mb-6" size={48} />
              <h3 className="font-heading text-3xl font-bold mb-4">Our Mission</h3>
              <p className="font-body text-glaucous-100 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 bg-gradient-to-br from-glaucous-dark to-glaucous-600 text-white rounded-2xl shadow-xl"
            >
              <Eye className="mb-6" size={48} />
              <h3 className="font-heading text-3xl font-bold mb-4">Our Vision</h3>
              <p className="font-body text-glaucous-100 leading-relaxed">
                To be the most trusted architecture firm in Vasant Vihar, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-glaucous-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-glaucous-dark mb-4">
              Our Journey
            </h2>
            <p className="font-body text-lg text-glaucous-600">
              Key milestones in our 20-year history
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-glaucous-primary flex items-center justify-center text-white font-heading font-bold text-sm flex-shrink-0">
                    {milestone.year}
                  </div>
                  {index !== milestones.length - 1 && (
                    <div className="w-1 h-full bg-glaucous-200 mt-2" />
                  )}
                </div>
                <div className="pb-8 flex-1">
                  <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                    <p className="font-body text-glaucous-600 text-lg">
                      {milestone.event}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-glaucous-dark mb-4">
              Awards & Recognition
            </h2>
            <p className="font-body text-lg text-glaucous-600">
              Industry recognition for our commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-gradient-to-br from-glaucous-50 to-white border-2 border-glaucous-200 rounded-2xl text-center hover:shadow-xl transition-shadow"
              >
                <Award className="mx-auto mb-4 text-glaucous-primary" size={48} />
                <h3 className="font-heading text-xl font-bold text-glaucous-dark mb-2">
                  {award.title}
                </h3>
                <p className="font-body text-glaucous-600">{award.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-glaucous-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Credentials & Affiliations
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 bg-glaucous-600/30 backdrop-blur-sm rounded-2xl mb-8"
            >
              <h3 className="font-heading text-2xl font-bold mb-2 text-glaucous-light">
                Council of Architecture
              </h3>
              <p className="font-body text-glaucous-100">
                Registration Number: CA/33443/2008
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { org: "IIID", desc: "Member since 2020" },
                { org: "IGBC", desc: "Certified Professional Member since 2022" },
                { org: "IIA", desc: "Associate Member since 2017" },
              ].map((credential, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 bg-glaucous-600/30 backdrop-blur-sm rounded-xl text-center"
                >
                  <h4 className="font-heading text-xl font-bold mb-2 text-glaucous-light">
                    {credential.org}
                  </h4>
                  <p className="font-body text-glaucous-100 text-sm">
                    {credential.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-glaucous-primary to-glaucous-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Let&apos;s Create Something Remarkable
            </h2>
            <p className="font-body text-xl text-glaucous-100 mb-8">
              Ready to transform your vision into reality? We&apos;d love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-5 bg-white text-glaucous-primary rounded-lg hover:bg-glaucous-50 transition-all duration-300 font-body font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
