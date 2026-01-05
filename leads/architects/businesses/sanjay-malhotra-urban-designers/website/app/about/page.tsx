"use client";

import React from "react";
import { Boxes } from "@/components/ui/background-boxes";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Target, Eye, Award, Users2, Briefcase, TrendingUp } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section with Background Boxes */}
      <section className="h-96 relative w-full overflow-hidden bg-palatinate-900 flex flex-col items-center justify-center">
        <div className="absolute inset-0 w-full h-full bg-palatinate-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-30 text-center px-4"
        >
          <h1 className={cn("text-4xl md:text-6xl font-philosopher font-bold text-white mb-4")}>
            About Our Studio
          </h1>
          <p className="text-center text-xl text-palatinate-100 font-exo max-w-2xl mx-auto">
            Pioneers in urban design, creating spaces that inspire and endure
          </p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-philosopher font-bold text-palatinate mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 font-exo">
                <p>
                  Founded over two decades ago, Sanjay Malhotra Urban Designers has been
                  at the forefront of transforming urban landscapes across India and beyond.
                  Our journey began with a simple vision: to create spaces that not only
                  serve functional purposes but also inspire and elevate the human experience.
                </p>
                <p>
                  Led by renowned urban planner Sanjay Malhotra, our team combines deep
                  expertise in architecture, urban planning, and sustainable design to
                  deliver projects that stand the test of time. We believe that great
                  urban design is about understanding people, culture, and context.
                </p>
                <p>
                  Today, we're proud to have completed over 250 projects, won numerous
                  awards, and most importantly, made a positive impact on the lives of
                  thousands of people through our work.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="bg-palatinate-50 p-6 rounded-lg border border-palatinate-100">
                <div className="text-4xl font-philosopher font-bold text-palatinate mb-2">
                  20+
                </div>
                <div className="text-gray-600 font-exo">Years of Excellence</div>
              </div>
              <div className="bg-palatinate-50 p-6 rounded-lg border border-palatinate-100">
                <div className="text-4xl font-philosopher font-bold text-palatinate mb-2">
                  250+
                </div>
                <div className="text-gray-600 font-exo">Projects Delivered</div>
              </div>
              <div className="bg-palatinate-50 p-6 rounded-lg border border-palatinate-100">
                <div className="text-4xl font-philosopher font-bold text-palatinate mb-2">
                  50+
                </div>
                <div className="text-gray-600 font-exo">Industry Awards</div>
              </div>
              <div className="bg-palatinate-50 p-6 rounded-lg border border-palatinate-100">
                <div className="text-4xl font-philosopher font-bold text-palatinate mb-2">
                  15+
                </div>
                <div className="text-gray-600 font-exo">Cities Transformed</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-br from-palatinate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-palatinate"
            >
              <div className="flex items-center gap-4 mb-4">
                <Target className="text-palatinate" size={40} />
                <h3 className="text-3xl font-philosopher font-bold text-palatinate">
                  Our Mission
                </h3>
              </div>
              <p className="text-gray-600 font-exo leading-relaxed">
                To create innovative, sustainable, and people-centric urban designs that
                enhance the quality of life, promote community engagement, and contribute
                to the development of vibrant, livable cities. We strive to balance
                aesthetic excellence with functional efficiency in every project we undertake.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-palatinate-light"
            >
              <div className="flex items-center gap-4 mb-4">
                <Eye className="text-palatinate-light" size={40} />
                <h3 className="text-3xl font-philosopher font-bold text-palatinate">
                  Our Vision
                </h3>
              </div>
              <p className="text-gray-600 font-exo leading-relaxed">
                To be recognized globally as leaders in urban design innovation, setting
                new standards for sustainable development and architectural excellence.
                We envision a future where our designs inspire positive social change
                and create lasting legacies for generations to come.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-philosopher font-bold text-palatinate mb-4">
              Our Core Values
            </h2>
            <p className="text-gray-600 font-exo text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Award size={32} />,
                title: "Excellence",
                description: "We pursue the highest standards in every aspect of our work, from initial concept to final execution.",
              },
              {
                icon: <Users2 size={32} />,
                title: "Collaboration",
                description: "We believe the best results come from working closely with clients, communities, and stakeholders.",
              },
              {
                icon: <Briefcase size={32} />,
                title: "Integrity",
                description: "We conduct our business with honesty, transparency, and unwavering ethical standards.",
              },
              {
                icon: <TrendingUp size={32} />,
                title: "Innovation",
                description: "We embrace new ideas, technologies, and approaches to push the boundaries of urban design.",
              },
              {
                icon: <Target size={32} />,
                title: "Sustainability",
                description: "We're committed to environmentally responsible design that protects our planet for future generations.",
              },
              {
                icon: <Eye size={32} />,
                title: "Vision",
                description: "We think long-term, creating designs that remain relevant and valuable for decades to come.",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-palatinate-50 to-white p-6 rounded-lg border border-palatinate-100 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-palatinate mb-4">{value.icon}</div>
                <h3 className="text-xl font-philosopher font-bold text-palatinate mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 font-exo">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-palatinate text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-philosopher font-bold mb-4">
              Meet Our Team
            </h2>
            <p className="text-palatinate-100 font-exo text-lg max-w-2xl mx-auto">
              A diverse group of talented professionals dedicated to excellence in urban design
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sanjay Malhotra",
                role: "Founder & Principal Architect",
                description: "With over 25 years of experience, Sanjay leads our vision for transformative urban design.",
              },
              {
                name: "Priya Sharma",
                role: "Lead Urban Planner",
                description: "Expert in sustainable development with a focus on community-centric design solutions.",
              },
              {
                name: "Rahul Verma",
                role: "Director of Design",
                description: "Award-winning designer specializing in innovative architectural concepts and execution.",
              },
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-palatinate-800 p-6 rounded-lg"
              >
                <div className="w-20 h-20 bg-palatinate-light rounded-full mb-4 flex items-center justify-center text-3xl font-philosopher font-bold">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-2xl font-philosopher font-bold mb-2">
                  {member.name}
                </h3>
                <p className="text-palatinate-light font-exo mb-3">{member.role}</p>
                <p className="text-palatinate-100 font-exo">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
