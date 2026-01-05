"use client";

import { motion } from "framer-motion";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import Link from "next/link";
import { Award, Users, Building, Target, Eye, Heart, ArrowRight } from "lucide-react";

const milestones = [
  { year: "1999", event: "Firm established in Greater Kailash" },
  { year: "2004", event: "Completed 25th project milestone" },
  { year: "2009", event: "Expanded team to 12 professionals" },
  { year: "2021", event: "Won Archidesign Award for Sustainable Design" },
  { year: "Present", event: "130+ projects completed across 346,272 sq.ft" },
];

const values = [
  {
    icon: Target,
    title: "Contextually Responsive",
    description: "Designed to harmonize with its surroundings",
  },
  {
    icon: Building,
    title: "Functionally Excellent",
    description: "Optimized for how spaces are actually used",
  },
  {
    icon: Heart,
    title: "Aesthetically Refined",
    description: "Beautiful in its simplicity and detail",
  },
  {
    icon: Eye,
    title: "Sustainably Conscious",
    description: "Mindful of environmental impact",
  },
];

const teamMembers = [
  {
    id: 1,
    name: "Manish Reddy",
    designation: "Principal Architect",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1887&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Priya Sharma",
    designation: "Senior Designer",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Raj Kumar",
    designation: "Project Manager",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Anita Desai",
    designation: "Interior Designer",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Vikram Singh",
    designation: "Structural Engineer",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1887&auto=format&fit=crop",
  },
];

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero Section with Background Paths */}
      <BackgroundPaths title="Our Story" />

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-4xl font-bold text-primary-800 mb-6">
                25 Years of Architectural Excellence
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  Manish Reddy Planning Consultants was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Greater Kailash, we have spent 25 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural practice serving clients across Delhi NCR and beyond. Today, with 130+ completed projects spanning 346,272 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
                </p>
                <p>
                  Our journey has been marked by continuous learning, innovation, and an unwavering commitment to excellence. Each project we undertake is an opportunity to create something unique—a space that tells a story, serves a purpose, and stands the test of time.
                </p>
              </div>
            </motion.div>

            {/* Mission & Vision */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-primary-50 p-8 rounded-lg"
              >
                <h3 className="text-2xl font-bold text-primary-800 mb-4">Our Mission</h3>
                <p className="text-gray-700">
                  To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively to the built environment through innovative design, technical expertise, and unwavering commitment to quality.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-primary-50 p-8 rounded-lg"
              >
                <h3 className="text-2xl font-bold text-primary-800 mb-4">Our Vision</h3>
                <p className="text-gray-700">
                  To be the most trusted architecture firm in Greater Kailash, known for design excellence, client satisfaction, and meaningful contribution to urban development.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-primary-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary-800 mb-4">
              Design Philosophy
            </h2>
            <p className="text-xl text-primary-700 max-w-3xl mx-auto">
              Sustainable design that respects environment and culture
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <value.icon className="h-12 w-12 text-primary-600 mb-4" />
                <h3 className="text-xl font-bold text-primary-800 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-primary-800 mb-4">
                Our Journey
              </h2>
              <p className="text-lg text-gray-700">
                Key milestones in our 25-year history
              </p>
            </motion.div>

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  <div className="flex-shrink-0 w-24 text-right">
                    <span className="text-2xl font-bold text-primary-600">
                      {milestone.year}
                    </span>
                  </div>
                  <div className="flex-shrink-0 w-4 h-4 rounded-full bg-primary-600 mt-2 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary-200 opacity-50" />
                  </div>
                  <div className="flex-1">
                    <p className="text-lg text-gray-700">{milestone.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section with Animated Tooltip */}
      <section className="py-20 bg-primary-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-primary-800 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              12 professionals dedicated to bringing your vision to life
            </p>
          </motion.div>

          <div className="flex justify-center">
            <AnimatedTooltip items={teamMembers} />
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold text-primary-800 mb-8">
                Credentials & Recognition
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-primary-50 p-8 rounded-lg"
              >
                <Award className="h-12 w-12 text-primary-600 mb-4" />
                <h3 className="text-2xl font-bold text-primary-800 mb-4">
                  Council of Architecture
                </h3>
                <p className="text-gray-700 mb-2">Registration Number: CA/65862/2010</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-primary-50 p-8 rounded-lg"
              >
                <Users className="h-12 w-12 text-primary-600 mb-4" />
                <h3 className="text-2xl font-bold text-primary-800 mb-4">
                  Professional Memberships
                </h3>
                <p className="text-gray-700">IIID Member since 2012</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-primary-50 p-8 rounded-lg md:col-span-2"
              >
                <Award className="h-12 w-12 text-primary-600 mb-4" />
                <h3 className="text-2xl font-bold text-primary-800 mb-4">
                  Awards & Recognition
                </h3>
                <p className="text-gray-700">
                  <strong>Archidesign Award for Sustainable Design</strong> - 2019
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-b from-primary-50 to-primary-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-primary-800 mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="text-xl text-primary-700 mb-8 max-w-2xl mx-auto">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
            >
              Contact Us
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
