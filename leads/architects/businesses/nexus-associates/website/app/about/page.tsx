"use client";

import React from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { Building2, Users, Award, Target, Heart, Lightbulb } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Excellence",
    description:
      "We strive for excellence in every project, ensuring the highest quality standards.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description:
      "We conduct business with honesty, transparency, and ethical practices.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We embrace innovative solutions and cutting-edge design methodologies.",
  },
];

const credentials = [
  {
    icon: Building2,
    value: "74+",
    label: "Completed Projects",
  },
  {
    icon: Users,
    value: "14",
    label: "Professional Team Members",
  },
  {
    icon: Award,
    value: "16",
    label: "Years of Experience",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-dustyBlue-900 to-primary-dark text-white overflow-hidden">
        <AnimatedGrid
          className="opacity-20"
          lineColor="rgba(255, 255, 255, 0.2)"
          dotColor="rgba(255, 255, 255, 0.3)"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold mb-6">
              About Nexus Associates
            </h1>
            <p className="text-xl md:text-2xl font-body text-dustyBlue-100">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lg font-body text-gray-700 leading-relaxed">
                <p>
                  Nexus Associates was founded with a singular vision: to create
                  architecture that transcends the ordinary and enriches lives.
                  Based in Vasant Kunj, we have spent 16 years transforming this
                  vision into reality through thoughtful design and meticulous
                  execution.
                </p>
                <p>
                  Our journey began with a commitment to excellence in
                  Hospitality Design, Heritage Conservation, and Landscape
                  Architecture. Over the years, we have grown into a team of 14
                  dedicated professionals who share a passion for creating
                  spaces that inspire.
                </p>
                <p>
                  With over 74 completed projects, we continue to push
                  boundaries, embracing innovation while respecting tradition.
                  Each project is a testament to our dedication to quality,
                  functionality, and aesthetic appeal.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80"
                alt="Nexus Associates Office"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-dustyBlue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
              Our Credentials
            </h2>
            <p className="text-lg font-body text-gray-600 max-w-2xl mx-auto">
              A track record of excellence in architectural design and execution
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {credentials.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-5xl font-heading font-bold text-primary mb-2">
                  {item.value}
                </div>
                <div className="text-xl font-body text-gray-600">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
              Our Values
            </h2>
            <p className="text-lg font-body text-gray-600 max-w-2xl mx-auto">
              The principles that guide our work and relationships
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl border-2 border-dustyBlue-200 hover:border-primary transition-all duration-300 group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <value.icon className="w-8 h-8 text-primary group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-primary mb-4">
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

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-dustyBlue-900 to-primary-dark text-white relative overflow-hidden">
        <AnimatedGrid
          className="opacity-20"
          lineColor="rgba(255, 255, 255, 0.2)"
          dotColor="rgba(255, 255, 255, 0.3)"
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Our Team
            </h2>
            <p className="text-xl font-body text-dustyBlue-100 mb-8">
              Our team of 14 skilled professionals brings together diverse
              expertise in architecture, design, and project management. Each
              member is committed to delivering excellence and creating spaces
              that make a lasting impact.
            </p>
            <p className="text-lg font-body text-dustyBlue-200">
              From concept to completion, our collaborative approach ensures
              that every project benefits from our collective experience and
              creative vision.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
