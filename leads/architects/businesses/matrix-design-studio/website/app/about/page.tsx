"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import {
  Award,
  Target,
  Eye,
  CheckCircle2,
  Calendar,
  Users,
} from "lucide-react";

export default function AboutPage() {
  const team = [
    {
      id: 1,
      name: "Rajesh Kumar",
      designation: "Principal Architect",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    },
    {
      id: 2,
      name: "Priya Sharma",
      designation: "Senior Architect",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    },
    {
      id: 3,
      name: "Amit Patel",
      designation: "Design Architect",
      image:
        "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&q=80",
    },
    {
      id: 4,
      name: "Sneha Verma",
      designation: "Project Architect",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    },
  ];

  const milestones = [
    { year: "2002", event: "Firm established in Mayur Vihar" },
    { year: "2007", event: "Completed 25th project milestone" },
    { year: "2012", event: "Expanded team to 4 professionals" },
    { year: "2021", event: "Won JK AYA Designer of the Year" },
    { year: "Present", event: "47+ projects completed across 96546 sq.ft" },
  ];

  const philosophyPoints = [
    "Contextually Responsive: Designed to harmonize with its surroundings",
    "Functionally Excellent: Optimized for how spaces are actually used",
    "Aesthetically Refined: Beautiful in its simplicity and detail",
    "Sustainably Conscious: Mindful of environmental impact",
    "Technologically Current: Leveraging latest tools and methods",
  ];

  const awards = [
    {
      title: "JK AYA Designer of the Year",
      year: "2020",
    },
    {
      title: "A+D Spectrum Foundation Architecture Award",
      year: "2020",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-6 bg-gradient-to-br from-mint-50 via-white to-seafoam-50 dark:from-dark-950 dark:via-dark-900 dark:to-dark-800">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 font-righteous bg-gradient-to-r from-seafoam-600 to-mint-600 dark:from-mint-300 dark:to-seafoam-300 bg-clip-text text-transparent">
              Our Story
            </h1>
            <p className="text-xl md:text-2xl text-dark-700 dark:text-mint-100 font-asap">
              22 years of architectural excellence in Mayur Vihar
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"
              alt="Matrix Design Studio Office"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950/70 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4 md:px-6 bg-white dark:bg-dark-950">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="prose prose-lg dark:prose-invert max-w-none"
          >
            <p className="text-lg text-dark-700 dark:text-mint-100 leading-relaxed mb-6 font-asap">
              Matrix Design Studio was founded with a singular vision: to create
              architecture that transcends the ordinary and enriches lives. Based
              in Mayur Vihar, we have spent 22 years transforming this vision
              into reality through thoughtful design and meticulous execution.
            </p>
            <p className="text-lg text-dark-700 dark:text-mint-100 leading-relaxed mb-6 font-asap">
              What began as a passion for creating meaningful spaces has evolved
              into a comprehensive architectural practice serving clients across
              Delhi NCR and beyond. Today, with 47+ completed projects spanning
              96546 sq.ft, we continue to push boundaries while honoring the
              fundamental principles of good design.
            </p>
            <p className="text-lg text-dark-700 dark:text-mint-100 leading-relaxed font-asap">
              Our journey has been marked by continuous learning, innovation, and
              an unwavering commitment to excellence. Each project we undertake is
              an opportunity to create something unique—a space that tells a
              story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 px-4 md:px-6 bg-gradient-to-b from-seafoam-50 to-mint-50 dark:from-dark-900 dark:to-dark-800">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-righteous text-dark-900 dark:text-mint-300">
              Design Philosophy
            </h2>
            <p className="text-xl text-dark-700 dark:text-mint-100 font-asap">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {philosophyPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start space-x-4 p-6 bg-white dark:bg-dark-900 rounded-xl border border-seafoam-200/30 dark:border-mint-300/20"
              >
                <CheckCircle2 className="w-6 h-6 text-seafoam-600 dark:text-mint-300 flex-shrink-0 mt-1" />
                <p className="text-dark-800 dark:text-mint-100 font-asap">
                  {point}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center text-lg text-dark-700 dark:text-mint-100 font-asap"
          >
            At Matrix Design Studio, we believe that great architecture emerges
            from a deep understanding of context, client needs, and the interplay
            between form and function. Our Traditional with Modern Elements
            approach ensures that every project we deliver is exceptional.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 md:px-6 bg-white dark:bg-dark-950">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-seafoam-50 to-mint-50 dark:from-dark-900 dark:to-dark-800 p-8 rounded-2xl border border-seafoam-200/30 dark:border-mint-300/20"
            >
              <Target className="w-12 h-12 text-seafoam-600 dark:text-mint-300 mb-4" />
              <h3 className="text-3xl font-bold mb-4 font-righteous text-dark-900 dark:text-mint-300">
                Our Mission
              </h3>
              <p className="text-lg text-dark-700 dark:text-mint-100 font-asap">
                To deliver architectural solutions that exceed expectations,
                enhance lives, and contribute positively to the built environment
                through innovative design, technical expertise, and unwavering
                commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-mint-50 to-seafoam-50 dark:from-dark-800 dark:to-dark-900 p-8 rounded-2xl border border-seafoam-200/30 dark:border-mint-300/20"
            >
              <Eye className="w-12 h-12 text-mint-600 dark:text-seafoam-300 mb-4" />
              <h3 className="text-3xl font-bold mb-4 font-righteous text-dark-900 dark:text-mint-300">
                Our Vision
              </h3>
              <p className="text-lg text-dark-700 dark:text-mint-100 font-asap">
                To be the most trusted architecture firm in Mayur Vihar, known
                for design excellence, client satisfaction, and meaningful
                contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 px-4 md:px-6 bg-dark-950 text-white">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-righteous text-mint-300">
              Our Journey
            </h2>
          </motion.div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-6 border-l-4 border-mint-300 pl-6 py-4"
              >
                <Calendar className="w-8 h-8 text-mint-300 flex-shrink-0" />
                <div>
                  <div className="text-2xl font-bold font-righteous text-mint-300">
                    {milestone.year}
                  </div>
                  <div className="text-lg text-mint-100 font-asap">
                    {milestone.event}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 md:px-6 bg-gradient-to-b from-seafoam-50 to-white dark:from-dark-900 dark:to-dark-950">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-righteous text-dark-900 dark:text-mint-300">
              Our Expert Team
            </h2>
            <p className="text-xl text-dark-700 dark:text-mint-100 mb-12 font-asap">
              4 dedicated professionals committed to excellence
            </p>

            <div className="flex justify-center">
              <AnimatedTooltip items={team} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-16 grid md:grid-cols-2 gap-8"
          >
            <div className="bg-white dark:bg-dark-900 p-8 rounded-2xl border border-seafoam-200/30 dark:border-mint-300/20">
              <Users className="w-12 h-12 text-seafoam-600 dark:text-mint-300 mb-4" />
              <h3 className="text-2xl font-bold mb-4 font-righteous text-dark-900 dark:text-mint-300">
                Council of Architecture
              </h3>
              <p className="text-dark-700 dark:text-mint-100 font-asap">
                Registration Number: CA/54573/1999
              </p>
            </div>

            <div className="bg-white dark:bg-dark-900 p-8 rounded-2xl border border-seafoam-200/30 dark:border-mint-300/20">
              <CheckCircle2 className="w-12 h-12 text-mint-600 dark:text-seafoam-300 mb-4" />
              <h3 className="text-2xl font-bold mb-4 font-righteous text-dark-900 dark:text-mint-300">
                Professional Memberships
              </h3>
              <p className="text-dark-700 dark:text-mint-100 font-asap">
                IGBC: Certified Professional Member since 2018
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 px-4 md:px-6 bg-white dark:bg-dark-950">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-righteous text-dark-900 dark:text-mint-300">
              Awards & Recognition
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-mint-50 to-seafoam-50 dark:from-dark-900 dark:to-dark-800 p-8 rounded-2xl border border-seafoam-200/30 dark:border-mint-300/20 text-center"
              >
                <Award className="w-16 h-16 text-seafoam-600 dark:text-mint-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2 font-righteous text-dark-900 dark:text-mint-300">
                  {award.title}
                </h3>
                <p className="text-xl text-dark-700 dark:text-mint-100 font-asap">
                  {award.year}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-6 bg-gradient-to-br from-seafoam-600 to-mint-600 dark:from-dark-950 dark:to-seafoam-900">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-righteous text-white dark:text-mint-300">
              Let&apos;s Create Something Remarkable
            </h2>
            <p className="text-xl mb-8 text-white/90 dark:text-mint-100 font-asap">
              Ready to transform your vision into reality? We&apos;d love to hear
              about your project.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white text-seafoam-600 hover:bg-mint-50 dark:bg-mint-300 dark:text-dark-900 dark:hover:bg-mint-400 px-8 py-6 text-lg font-asap"
            >
              <Link href="/contact">Contact Us →</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
