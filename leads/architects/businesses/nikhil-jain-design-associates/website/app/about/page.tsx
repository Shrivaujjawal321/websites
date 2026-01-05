"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Award, Users, CheckCircle, ArrowRight, Target, Eye } from "lucide-react";
import { PulseBeams } from "@/components/ui/pulse-beams";

const beams = [
  {
    path: "M269 220.5H16.5C10.9772 220.5 6.5 224.977 6.5 230.5V398.5",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["0%", "0%", "200%"],
        x2: ["0%", "0%", "180%"],
        y1: ["80%", "0%", "0%"],
        y2: ["100%", "20%", "20%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 6.5, cy: 398.5, r: 6 },
      { cx: 269, cy: 220.5, r: 6 }
    ]
  },
  {
    path: "M568 200H841C846.523 200 851 195.523 851 190V40",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["20%", "100%", "100%"],
        x2: ["0%", "90%", "90%"],
        y1: ["80%", "80%", "-20%"],
        y2: ["100%", "100%", "0%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 851, cy: 34, r: 6.5 },
      { cx: 568, cy: 200, r: 6 }
    ]
  },
];

const gradientColors = {
  start: "#B565A7",
  middle: "#702963",
  end: "#4A1942"
};

const milestones = [
  { year: "2015", event: "Firm established in Hauz Khas" },
  { year: "2018", event: "Won World Architecture Festival Award Nominee" },
  { year: "2020", event: "Completed 25th project milestone" },
  { year: "2023", event: "Won JK AYA Designer of the Year" },
  { year: "2025", event: "Expanded team to 15 professionals" },
  { year: "Present", event: "101+ projects completed across 274,549 sq.ft" },
];

const principles = [
  { title: "Contextually Responsive", description: "Designed to harmonize with its surroundings" },
  { title: "Functionally Excellent", description: "Optimized for how spaces are actually used" },
  { title: "Aesthetically Refined", description: "Beautiful in its simplicity and detail" },
  { title: "Sustainably Conscious", description: "Mindful of environmental impact" },
  { title: "Technologically Current", description: "Leveraging latest tools and methods" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Pulse Beams */}
      <PulseBeams
        beams={beams}
        gradientColors={gradientColors}
        className="h-[70vh] bg-byzantium-950"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center z-40"
        >
          <h1 className="font-italiana text-5xl md:text-7xl text-white mb-6">
            Our Story
          </h1>
          <p className="text-xl text-byzantium-100 max-w-2xl mx-auto">
            9 years of architectural excellence in Hauz Khas
          </p>
        </motion.div>
      </PulseBeams>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6 text-gray-700 leading-relaxed"
          >
            <p className="text-lg">
              Nikhil Jain Design Associates was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Hauz Khas, we have spent 9 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="text-lg">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 101+ completed projects spanning 274,549 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="text-lg">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-italiana text-4xl md:text-5xl text-byzantium-900 mb-4">
              Design Philosophy
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Sustainable design that respects environment and culture
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {principles.map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg border border-gray-200 hover:border-byzantium-500 hover:shadow-lg transition-all duration-300"
              >
                <CheckCircle className="text-byzantium-500 mb-4" size={32} />
                <h3 className="font-italiana text-xl text-byzantium-900 mb-3">
                  {principle.title}
                </h3>
                <p className="text-gray-600">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-byzantium-50 p-8 rounded-lg"
            >
              <Target className="text-byzantium-500 mb-4" size={40} />
              <h3 className="font-italiana text-3xl text-byzantium-900 mb-4">
                Our Mission
              </h3>
              <p className="text-gray-700 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-byzantium-50 p-8 rounded-lg"
            >
              <Eye className="text-byzantium-500 mb-4" size={40} />
              <h3 className="font-italiana text-3xl text-byzantium-900 mb-4">
                Our Vision
              </h3>
              <p className="text-gray-700 leading-relaxed">
                To be the most trusted architecture firm in Hauz Khas, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-italiana text-4xl md:text-5xl text-byzantium-900 mb-4">
              Our Journey
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-byzantium-300"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col md:flex-row`}
                >
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                      <div className="font-italiana text-2xl text-byzantium-700 mb-2">
                        {milestone.year}
                      </div>
                      <p className="text-gray-700">
                        {milestone.event}
                      </p>
                    </div>
                  </div>
                  <div className="w-4 h-4 bg-byzantium-500 rounded-full border-4 border-white shadow-md z-10 my-4 md:my-0"></div>
                  <div className="w-full md:w-5/12"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Credentials & Awards Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Credentials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Users className="text-byzantium-500 mb-4" size={40} />
              <h3 className="font-italiana text-3xl text-byzantium-900 mb-6">
                Credentials & Affiliations
              </h3>
              <div className="space-y-4">
                <div className="border-l-4 border-byzantium-500 pl-4">
                  <h4 className="font-karla font-bold text-lg text-byzantium-900">
                    Council of Architecture
                  </h4>
                  <p className="text-gray-600">Registration Number: CA/7154/2019</p>
                </div>
                <div className="border-l-4 border-byzantium-500 pl-4">
                  <h4 className="font-karla font-bold text-lg text-byzantium-900">
                    IIID Member
                  </h4>
                  <p className="text-gray-600">Member since 2016</p>
                </div>
              </div>
            </motion.div>

            {/* Awards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Award className="text-byzantium-500 mb-4" size={40} />
              <h3 className="font-italiana text-3xl text-byzantium-900 mb-6">
                Awards & Recognition
              </h3>
              <div className="space-y-4">
                <div className="bg-byzantium-50 p-4 rounded-lg">
                  <h4 className="font-karla font-bold text-lg text-byzantium-900">
                    World Architecture Festival Award Nominee
                  </h4>
                  <p className="text-gray-600">2018</p>
                </div>
                <div className="bg-byzantium-50 p-4 rounded-lg">
                  <h4 className="font-karla font-bold text-lg text-byzantium-900">
                    JK AYA Designer of the Year
                  </h4>
                  <p className="text-gray-600">2023</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-byzantium-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-italiana text-4xl md:text-5xl mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="text-xl text-byzantium-100 mb-8">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="bg-white text-byzantium-900 px-8 py-4 rounded-md hover:bg-gray-100 transition-colors duration-200 font-karla font-medium inline-flex items-center gap-2 group"
            >
              Contact Us
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
