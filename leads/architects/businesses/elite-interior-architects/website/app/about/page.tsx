"use client";

import { motion } from "framer-motion";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { Award, Target, Eye } from "lucide-react";

export default function AboutPage() {
  const beams = [
    {
      path: "M269 220.5H16.5C10.9772 220.5 6.5 224.977 6.5 230.5V398.5",
      gradientConfig: {
        initial: {
          x1: "0%",
          x2: "0%",
          y1: "80%",
          y2: "100%",
        },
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
        initial: {
          x1: "0%",
          x2: "0%",
          y1: "80%",
          y2: "100%",
        },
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
    {
      path: "M425.5 274V333C425.5 338.523 421.023 343 415.5 343H152C146.477 343 142 347.477 142 353V426.5",
      gradientConfig: {
        initial: {
          x1: "0%",
          x2: "0%",
          y1: "80%",
          y2: "100%",
        },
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
        { cx: 142, cy: 427, r: 6.5 },
        { cx: 425.5, cy: 274, r: 6 }
      ]
    },
  ];

  const gradientColors = {
    start: "#003153",
    middle: "#1a5276",
    end: "#e8f4f8"
  };

  return (
    <div className="pt-16">
      {/* Hero Section with Pulse Beams */}
      <PulseBeams
        beams={beams}
        gradientColors={gradientColors}
        className="bg-prussian h-[60vh]"
        baseColor="#1a5276"
        accentColor="#003153"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-5xl md:text-6xl font-bold text-light mb-6"
          >
            Our Story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body text-xl text-light/80"
          >
            19 years of architectural excellence in Punjabi Bagh
          </motion.p>
        </div>
      </PulseBeams>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6 font-body text-lg text-prussian/80 leading-relaxed"
          >
            <p>
              Elite Interior Architects was founded with a singular vision: to create architecture that transcends
              the ordinary and enriches lives. Based in Punjabi Bagh, we have spent 19 years transforming this vision
              into reality through thoughtful design and meticulous execution.
            </p>
            <p>
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural
              practice serving clients across Delhi NCR and beyond. Today, with 44+ completed projects spanning
              171,825 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p>
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to
              excellence. Each project we undertake is an opportunity to create something unique—a space that tells
              a story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-prussian mb-4">
              Design Philosophy
            </h2>
            <p className="font-heading text-2xl text-ocean">
              Timeless architecture rooted in contextual sensitivity
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Contextually Responsive: Designed to harmonize with its surroundings",
              "Functionally Excellent: Optimized for how spaces are actually used",
              "Aesthetically Refined: Beautiful in its simplicity and detail",
              "Sustainably Conscious: Mindful of environmental impact",
              "Technologically Current: Leveraging latest tools and methods",
              "Client-Focused: Built around your unique needs and vision",
            ].map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <p className="font-body text-prussian">
                  <span className="font-semibold">{principle.split(':')[0]}:</span>
                  {principle.split(':')[1]}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-light p-8 rounded-lg"
            >
              <div className="flex items-center gap-4 mb-6">
                <Target className="w-12 h-12 text-ocean" />
                <h3 className="font-heading text-3xl font-bold text-prussian">Our Mission</h3>
              </div>
              <p className="font-body text-lg text-prussian/80">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively
                to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-light p-8 rounded-lg"
            >
              <div className="flex items-center gap-4 mb-6">
                <Eye className="w-12 h-12 text-ocean" />
                <h3 className="font-heading text-3xl font-bold text-prussian">Our Vision</h3>
              </div>
              <p className="font-body text-lg text-prussian/80">
                To be the most trusted architecture firm in Punjabi Bagh, known for design excellence, client
                satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-prussian mb-12 text-center">
            Milestones
          </h2>

          <div className="space-y-8">
            {[
              { year: "2005", event: "Firm established in Punjabi Bagh" },
              { year: "2010", event: "Completed 25th project milestone" },
              { year: "2015", event: "Expanded team to 6 professionals" },
              { year: "2021", event: "Won GRIHA Exemplary Performance Award" },
              { year: "Present", event: "44+ projects completed across 171,825 sq.ft" },
            ].map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-8 items-center"
              >
                <div className="font-heading text-3xl font-bold text-ocean min-w-[120px]">
                  {milestone.year}
                </div>
                <div className="flex-1 bg-white p-4 rounded-lg shadow-md">
                  <p className="font-body text-lg text-prussian">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Award className="w-16 h-16 text-ocean mx-auto mb-4" />
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-prussian mb-4">
              Awards & Recognition
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { award: "GRIHA Exemplary Performance Award", year: "2024" },
              { award: "Trends Excellence Award for Architecture", year: "2018" },
              { award: "HUDCO Design Award", year: "2021" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-light p-8 rounded-lg text-center border-2 border-ocean/20"
              >
                <div className="font-heading text-2xl font-bold text-ocean mb-2">
                  {item.year}
                </div>
                <div className="font-body text-lg text-prussian">{item.award}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-prussian mb-12 text-center">
            Credentials & Affiliations
          </h2>

          <div className="bg-white p-8 rounded-lg shadow-lg space-y-6">
            <div>
              <h3 className="font-heading text-2xl font-bold text-prussian mb-2">
                Council of Architecture
              </h3>
              <p className="font-body text-lg text-prussian/70">
                Registration Number: CA/30075/2013
              </p>
            </div>

            <div className="border-t border-prussian/10 pt-6">
              <h3 className="font-heading text-2xl font-bold text-prussian mb-4">
                Professional Memberships
              </h3>
              <ul className="space-y-2">
                <li className="font-body text-lg text-prussian/70">
                  IGBC - Certified Professional Member since 2020
                </li>
                <li className="font-body text-lg text-prussian/70">
                  IIA - Associate Member since 2015
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
