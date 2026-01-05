"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { AnimatedGridPattern } from "@/components/ui/animated-grid";
import { Target, Eye, Award, Calendar, Building } from "lucide-react";

const milestones = [
  { year: "2013", event: "Firm established in Pitampura" },
  { year: "2015", event: "Joined IIID as Member" },
  { year: "2017", event: "Became IIA Associate Member" },
  { year: "2018", event: "Won HUDCO Design Award & Completed 25th project milestone" },
  { year: "2020", event: "IGBC Certified Professional Member" },
  { year: "2021", event: "Won IIA Award for Excellence in Architecture" },
  { year: "2023", event: "World Architecture Festival Award Nominee & Expanded team to 7 professionals" },
  { year: "Present", event: "29+ projects completed across 119395 sq.ft" },
];

const awards = [
  {
    title: "World Architecture Festival Award Nominee",
    year: "2023",
    icon: Award,
  },
  {
    title: "IIA Award for Excellence in Architecture",
    year: "2021",
    icon: Award,
  },
  {
    title: "HUDCO Design Award",
    year: "2018",
    icon: Award,
  },
];

const philosophyPoints = [
  "Contextually Responsive - Designed to harmonize with its surroundings",
  "Functionally Excellent - Optimized for how spaces are actually used",
  "Aesthetically Refined - Beautiful in its simplicity and detail",
  "Sustainably Conscious - Mindful of environmental impact",
  "Technologically Current - Leveraging latest tools and methods",
];

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-iris-primary to-iris-dark text-white overflow-hidden">
        <AnimatedGridPattern className="absolute inset-0 opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-fahkwang text-5xl md:text-7xl font-bold mb-6">
              Our Story
            </h1>
            <p className="font-nunito text-xl md:text-2xl max-w-3xl mx-auto">
              11 years of architectural excellence in Pitampura
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="font-nunito text-lg text-gray-700 leading-relaxed">
              Skyline Associates was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Pitampura, we have spent 11 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="font-nunito text-lg text-gray-700 leading-relaxed">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 29+ completed projects spanning 119395 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="font-nunito text-lg text-gray-700 leading-relaxed">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-xl border border-iris-200"
            >
              <Target className="h-12 w-12 text-iris-primary mb-6" />
              <h2 className="font-fahkwang text-3xl font-bold text-gray-900 mb-4">
                Our Mission
              </h2>
              <p className="font-nunito text-gray-700 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-xl border border-iris-200"
            >
              <Eye className="h-12 w-12 text-iris-primary mb-6" />
              <h2 className="font-fahkwang text-3xl font-bold text-gray-900 mb-4">
                Our Vision
              </h2>
              <p className="font-nunito text-gray-700 leading-relaxed">
                To be the most trusted architecture firm in Pitampura, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-fahkwang text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Design Philosophy
            </h2>
            <p className="font-nunito text-xl text-gray-600">
              Innovative solutions for modern living challenges
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <p className="font-nunito text-lg text-gray-700 leading-relaxed mb-8">
              At Skyline Associates, we believe that great architecture emerges from a deep understanding of context, client needs, and the interplay between form and function. Our Minimalist approach ensures that every project we deliver is:
            </p>
          </motion.div>

          <div className="space-y-4">
            {philosophyPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start space-x-4 bg-gradient-to-r from-iris-50 to-white p-6 rounded-xl border border-iris-200"
              >
                <Building className="h-6 w-6 text-iris-primary flex-shrink-0 mt-1" />
                <p className="font-nunito text-gray-800">{point}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative">
        <AnimatedGridPattern className="absolute inset-0 opacity-30" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-fahkwang text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="font-nunito text-xl text-gray-600">
              Key milestones in our growth story
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-iris-300 hidden md:block"></div>

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex items-start space-x-6"
                >
                  <div className="hidden md:flex items-center justify-center w-16 h-16 rounded-full bg-iris-primary text-white font-fahkwang font-bold flex-shrink-0 z-10">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div className="flex-1 bg-white p-6 rounded-xl shadow-lg border border-iris-200">
                    <span className="font-fahkwang text-2xl font-bold text-iris-primary">
                      {milestone.year}
                    </span>
                    <p className="font-nunito text-gray-700 mt-2">{milestone.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-fahkwang text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Awards & Recognition
            </h2>
            <p className="font-nunito text-xl text-gray-600">
              Celebrating excellence in architectural design
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-iris-50 to-white p-8 rounded-2xl border border-iris-200 shadow-lg hover:shadow-xl transition-all text-center"
              >
                <award.icon className="h-16 w-16 mx-auto mb-6 text-iris-primary" />
                <h3 className="font-fahkwang text-xl font-bold text-gray-900 mb-3">
                  {award.title}
                </h3>
                <p className="font-nunito text-2xl font-bold text-iris-primary">
                  {award.year}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Affiliations */}
      <section className="py-20 bg-gradient-to-br from-iris-primary to-iris-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-fahkwang text-4xl font-bold mb-8">
              Credentials & Affiliations
            </h2>
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 mb-8">
              <p className="font-nunito text-lg mb-2">Council of Architecture</p>
              <p className="font-fahkwang text-2xl font-bold">Registration Number: CA/40084/2010</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                <h3 className="font-fahkwang text-2xl font-bold mb-2">IGBC</h3>
                <p className="font-nunito">Certified Professional Member</p>
                <p className="font-nunito text-sm text-iris-light">Since 2020</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                <h3 className="font-fahkwang text-2xl font-bold mb-2">IIA</h3>
                <p className="font-nunito">Associate Member</p>
                <p className="font-nunito text-sm text-iris-light">Since 2017</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                <h3 className="font-fahkwang text-2xl font-bold mb-2">IIID</h3>
                <p className="font-nunito">Member</p>
                <p className="font-nunito text-sm text-iris-light">Since 2015</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-fahkwang text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="font-nunito text-xl text-gray-600 mb-8">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-iris-primary text-white px-10 py-4 rounded-lg font-nunito font-bold text-lg hover:bg-iris-dark transition-colors shadow-xl"
              >
                Contact Us
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
