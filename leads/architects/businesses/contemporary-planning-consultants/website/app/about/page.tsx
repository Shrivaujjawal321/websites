"use client";

import { motion } from "framer-motion";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Award, Users, Target } from "lucide-react";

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
      { cx: 269, cy: 220.5, r: 6 },
    ],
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
      { cx: 568, cy: 200, r: 6 },
    ],
  },
];

const gradientColors = {
  start: "#a889b5",
  middle: "#8f6d9f",
  end: "#c1a9ca",
};

export default function AboutPage() {
  const milestones = [
    { year: "2000", event: "Firm established in Mayur Vihar" },
    { year: "2005", event: "Completed 25th project milestone" },
    { year: "2010", event: "Expanded team to 5 professionals" },
    { year: "2021", event: "Won IIA Award for Excellence in Architecture" },
    { year: "Present", event: "47+ projects completed across 191739 sq.ft" },
  ];

  const awards = [
    { name: "IIA Award for Excellence in Architecture", year: "2019" },
    { name: "World Architecture Festival Award Nominee", year: "2020" },
    { name: "A+D Spectrum Foundation Architecture Award", year: "2022" },
  ];

  return (
    <main className="min-h-screen pt-20">
      {/* Hero with Pulse Beams */}
      <PulseBeams
        beams={beams}
        gradientColors={gradientColors}
        className="bg-mauve-950 h-screen"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto px-4"
        >
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-mauve-50 mb-6">
            Our Story
          </h1>
          <p className="text-xl md:text-2xl text-mauve-200">
            24 years of architectural excellence in Mayur Vihar
          </p>
        </motion.div>
      </PulseBeams>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-mauve-700 leading-relaxed mb-6">
              Contemporary Planning Consultants was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Mayur Vihar, we have spent 24 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="text-lg text-mauve-700 leading-relaxed mb-6">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 47+ completed projects spanning 191739 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="text-lg text-mauve-700 leading-relaxed">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-mauve-50">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-mauve-900 mb-6">
              Design Philosophy
            </h2>
            <p className="text-2xl text-mauve-700 font-heading italic">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Contextually Responsive",
                description: "Designed to harmonize with its surroundings",
              },
              {
                title: "Functionally Excellence",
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
              {
                title: "Client-Focused",
                description: "Your vision guides our creativity",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-6 shadow-md"
              >
                <h3 className="text-xl font-heading font-semibold text-mauve-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-mauve-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-mauve-900 text-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-heading font-bold text-mauve-50 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-mauve-200 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-heading font-bold text-mauve-50 mb-6">
                Our Vision
              </h2>
              <p className="text-lg text-mauve-200 leading-relaxed">
                To be the most trusted architecture firm in Mayur Vihar, known for design excellence, client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-mauve-900 mb-4">
              Milestones
            </h2>
          </motion.div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-6"
              >
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-2xl font-heading font-bold text-mauve-700">
                    {milestone.year}
                  </span>
                </div>
                <div className="flex-grow">
                  <div className="h-full border-l-2 border-mauve-300 pl-6">
                    <p className="text-lg text-mauve-800">{milestone.event}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-mauve-50">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-mauve-900 mb-4">
              Credentials & Awards
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg p-8 shadow-md"
            >
              <h3 className="text-2xl font-heading font-semibold text-mauve-900 mb-6">
                Professional Credentials
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-mauve-800 mb-2">
                    Council of Architecture
                  </h4>
                  <p className="text-mauve-600">Registration Number: CA/41783/2008</p>
                </div>
                <div>
                  <h4 className="font-semibold text-mauve-800 mb-2">IIA</h4>
                  <p className="text-mauve-600">Associate Member since 2013</p>
                </div>
                <div>
                  <h4 className="font-semibold text-mauve-800 mb-2">IIID</h4>
                  <p className="text-mauve-600">Member Member since 2019</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg p-8 shadow-md"
            >
              <h3 className="text-2xl font-heading font-semibold text-mauve-900 mb-6">
                Awards & Recognition
              </h3>
              <div className="space-y-4">
                {awards.map((award, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-mauve-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-mauve-800">{award.name}</h4>
                      <p className="text-mauve-600">{award.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-mauve-900 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-mauve-50 mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="text-xl text-mauve-200 mb-10 max-w-2xl mx-auto">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link href="/contact/">
              <Button size="lg" className="text-lg px-10 py-6 bg-mauve-400 hover:bg-mauve-300 text-mauve-900">
                Contact Us
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
