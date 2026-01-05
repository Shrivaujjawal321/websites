"use client";
import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Briefcase, Target } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GradientMesh } from "@/components/ui/animated-grid";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";

const stats = [
  { icon: Briefcase, value: "146+", label: "Completed Projects" },
  { icon: Users, value: "9", label: "Team Members" },
  { icon: Award, value: "21", label: "Years of Experience" },
  { icon: Target, value: "100%", label: "Client Satisfaction" },
];

const team = [
  {
    id: 1,
    name: "Rajesh Kumar",
    designation: "Principal Architect",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
  },
  {
    id: 2,
    name: "Priya Sharma",
    designation: "Senior Designer",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
  },
  {
    id: 3,
    name: "Amit Patel",
    designation: "Project Manager",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
  {
    id: 4,
    name: "Neha Gupta",
    designation: "Interior Designer",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
  },
];

const values = [
  {
    title: "Innovation",
    description: "Pushing boundaries with creative solutions that blend aesthetics with functionality.",
  },
  {
    title: "Sustainability",
    description: "Designing with environmental consciousness and respect for our planet's future.",
  },
  {
    title: "Excellence",
    description: "Maintaining the highest standards of quality in every project we undertake.",
  },
  {
    title: "Integrity",
    description: "Building trust through honest communication and ethical business practices.",
  },
];

export default function About() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <GradientMesh />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-mulberry-900 mb-6">
              About Vaastu Design Studio
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Transforming visions into iconic structures through 21 years of architectural excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-mulberry-100 rounded-2xl mb-4">
                    <Icon className="w-8 h-8 text-mulberry-600" />
                  </div>
                  <div className="font-serif text-4xl font-bold text-mulberry-900 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 bg-gradient-to-br from-mulberry-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-mulberry-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  Vaastu Design Studio was founded with a singular vision: to create architecture that transcends
                  the ordinary and enriches lives. Based in Dwarka, we have spent 21 years transforming this vision
                  into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach combines traditional architectural principles with contemporary innovation, creating
                  spaces that are both timeless and forward-thinking. Every project we undertake reflects our
                  commitment to sustainable design that respects environment and culture.
                </p>
                <p>
                  With a dedicated team of 9 professionals and over 146 completed projects, we continue to set new
                  standards in residential and hospitality design across Delhi NCR and beyond.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
                  alt="Our Studio"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-mulberry-600 text-white p-8 rounded-xl shadow-2xl">
                <p className="font-serif text-3xl font-bold mb-1">21 Years</p>
                <p className="text-mulberry-100">of Excellence</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative py-24 overflow-hidden">
        <GradientMesh />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-mulberry-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-xl border border-mulberry-100"
              >
                <h3 className="font-serif text-2xl font-bold text-mulberry-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gradient-to-br from-mulberry-900 via-mulberry-800 to-mulberry-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-mulberry-100 max-w-2xl mx-auto mb-12">
              Talented professionals dedicated to bringing your vision to life
            </p>

            <div className="flex justify-center">
              <AnimatedTooltip items={team} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8 mt-16"
          >
            {[
              {
                title: "Collaborative Approach",
                description: "Working together to achieve exceptional results",
              },
              {
                title: "Expert Knowledge",
                description: "Years of experience across diverse project types",
              },
              {
                title: "Client-Focused",
                description: "Your vision and satisfaction are our top priority",
              },
            ].map((item, index) => (
              <div key={item.title} className="text-center">
                <div className="w-12 h-12 bg-mulberry-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold">{index + 1}</span>
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-mulberry-200">{item.description}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
