"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Building2,
  Users,
  Award,
  Target,
  CheckCircle,
  TrendingUp,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <HeroSection />

      {/* Our Story */}
      <StorySection />

      {/* Design Philosophy */}
      <PhilosophySection />

      {/* Mission & Vision */}
      <MissionVisionSection />

      {/* Milestones */}
      <MilestonesSection />

      {/* Credentials */}
      <CredentialsSection />

      {/* CTA */}
      <CTASection />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-warm-white to-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-dark-text mb-6">
            Our Story
          </h1>
          <p className="text-xl text-dark-text/70 font-worksans max-w-3xl mx-auto">
            20 years of architectural excellence in South Extension
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section className="py-20 bg-ivory">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6 text-lg text-dark-text/80 font-worksans leading-relaxed"
        >
          <p>
            Defence Colony Space Designers was founded with a singular vision:
            to create architecture that transcends the ordinary and enriches
            lives. Based in South Extension, we have spent 20 years transforming
            this vision into reality through thoughtful design and meticulous
            execution.
          </p>
          <p>
            What began as a passion for creating meaningful spaces has evolved
            into a comprehensive architectural practice serving clients across
            Delhi NCR and beyond. Today, with 148+ completed projects spanning
            87,622 sq.ft, we continue to push boundaries while honoring the
            fundamental principles of good design.
          </p>
          <p>
            Our journey has been marked by continuous learning, innovation, and
            an unwavering commitment to excellence. Each project we undertake is
            an opportunity to create something unique—a space that tells a
            story, serves a purpose, and stands the test of time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function PhilosophySection() {
  const principles = [
    {
      title: "Contextually Responsive",
      description: "Designed to harmonize with its surroundings",
      icon: Target,
    },
    {
      title: "Functionally Excellent",
      description: "Optimized for how spaces are actually used",
      icon: CheckCircle,
    },
    {
      title: "Aesthetically Refined",
      description: "Beautiful in its simplicity and detail",
      icon: Award,
    },
    {
      title: "Sustainably Conscious",
      description: "Mindful of environmental impact",
      icon: TrendingUp,
    },
    {
      title: "Technologically Current",
      description: "Leveraging latest tools and methods",
      icon: Building2,
    },
  ];

  return (
    <section className="py-20 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-dark-text mb-4">
            Design Philosophy
          </h2>
          <p className="text-xl text-dark-text/70 font-worksans max-w-3xl mx-auto">
            Sustainable design that respects environment and culture
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {principles.map((principle, index) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-ivory p-6 rounded-lg"
            >
              <principle.icon className="w-10 h-10 text-accent-bronze mb-4" />
              <h3 className="text-xl font-playfair font-bold text-dark-text mb-2">
                {principle.title}
              </h3>
              <p className="text-dark-text/70 font-worksans">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MissionVisionSection() {
  return (
    <section className="py-20 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-warm-white p-8 rounded-lg"
          >
            <h2 className="text-3xl font-playfair font-bold text-dark-text mb-4">
              Our Mission
            </h2>
            <p className="text-dark-text/80 font-worksans leading-relaxed">
              To deliver architectural solutions that exceed expectations,
              enhance lives, and contribute positively to the built environment
              through innovative design, technical expertise, and unwavering
              commitment to quality.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-warm-white p-8 rounded-lg"
          >
            <h2 className="text-3xl font-playfair font-bold text-dark-text mb-4">
              Our Vision
            </h2>
            <p className="text-dark-text/80 font-worksans leading-relaxed">
              To be the most trusted architecture firm in South Extension, known
              for design excellence, client satisfaction, and meaningful
              contribution to urban development.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MilestonesSection() {
  const milestones = [
    { year: "2004", event: "Firm established in South Extension" },
    { year: "2009", event: "Completed 25th project milestone" },
    { year: "2014", event: "Expanded team to 10 professionals" },
    { year: "Present", event: "148+ projects completed across 87,622 sq.ft" },
  ];

  return (
    <section className="py-20 bg-warm-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-dark-text mb-4">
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
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex items-center gap-6 bg-ivory p-6 rounded-lg"
            >
              <div className="text-3xl font-playfair font-bold text-accent-bronze min-w-[120px]">
                {milestone.year}
              </div>
              <div className="h-12 w-px bg-accent-bronze/30" />
              <div className="text-lg font-worksans text-dark-text">
                {milestone.event}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CredentialsSection() {
  return (
    <section className="py-20 bg-ivory">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-dark-text mb-4">
            Credentials & Affiliations
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-warm-white p-8 rounded-lg text-center"
          >
            <Award className="w-12 h-12 text-accent-bronze mx-auto mb-4" />
            <h3 className="text-xl font-playfair font-bold text-dark-text mb-2">
              Council of Architecture
            </h3>
            <p className="text-dark-text/70 font-worksans">
              Registration Number: CA/38887/2000
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-warm-white p-8 rounded-lg"
          >
            <h3 className="text-xl font-playfair font-bold text-dark-text mb-4">
              Professional Memberships
            </h3>
            <ul className="space-y-3 font-worksans text-dark-text/80">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-accent-bronze" />
                <span>
                  <strong>IGBC:</strong> Certified Professional Member since
                  2021
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-accent-bronze" />
                <span>
                  <strong>IIA:</strong> Associate Member since 2015
                </span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 bg-dark-text text-ivory">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
            Let&apos;s Create Something Remarkable
          </h2>
          <p className="text-xl text-warm-white/90 font-worksans mb-8">
            Ready to transform your vision into reality? We&apos;d love to hear
            about your project.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-accent-bronze text-ivory px-10 py-4 rounded-md font-worksans font-semibold hover:bg-accent-gold transition-all transform hover:scale-105 shadow-lg"
          >
            Contact Us
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
