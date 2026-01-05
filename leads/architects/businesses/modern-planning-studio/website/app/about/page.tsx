"use client";

import React from "react";
import { motion } from "framer-motion";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { CheckCircle2, Target, Lightbulb, Users } from "lucide-react";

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
  {
    path: "M425.5 274V333C425.5 338.523 421.023 343 415.5 343H152C146.477 343 142 347.477 142 353V426.5",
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
      { cx: 142, cy: 427, r: 6.5 },
      { cx: 425.5, cy: 274, r: 6 },
    ],
  },
];

const gradientColors = {
  start: "#000080",
  middle: "#191970",
  end: "#4169E1",
};

const teamMembers = [
  {
    id: 1,
    name: "Rajesh Kumar",
    designation: "Principal Architect",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
  {
    id: 2,
    name: "Priya Sharma",
    designation: "Senior Designer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
  },
  {
    id: 3,
    name: "Amit Patel",
    designation: "Project Manager",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
  },
  {
    id: 4,
    name: "Neha Gupta",
    designation: "Interior Specialist",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
  },
  {
    id: 5,
    name: "Vikram Singh",
    designation: "Urban Planner",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section with Pulse Beams */}
      <PulseBeams
        beams={beams}
        gradientColors={gradientColors}
        className="bg-navy h-[70vh]"
        baseColor="#191970"
        accentColor="#000080"
      >
        <div className="text-center max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-5xl md:text-6xl font-bold text-white mb-6"
          >
            About Modern Planning Studio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-body text-xl text-light-100"
          >
            Transforming visions into architectural masterpieces since 2006
          </motion.p>
        </div>
      </PulseBeams>

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl font-bold text-navy mb-6">
                Our Story
              </h2>
              <p className="font-body text-gray-600 text-lg leading-relaxed mb-6">
                Modern Planning Studio was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Malviya Nagar, Delhi NCR, we have spent 19 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="font-body text-gray-600 text-lg leading-relaxed mb-6">
                Our approach combines innovative design thinking with sustainable practices, ensuring that every project we undertake not only meets but exceeds our clients&apos; expectations.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-navy flex-shrink-0 mt-1" />
                  <span className="font-body text-gray-700">78+ Successfully Completed Projects</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-navy flex-shrink-0 mt-1" />
                  <span className="font-body text-gray-700">14 Dedicated Professional Team Members</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-navy flex-shrink-0 mt-1" />
                  <span className="font-body text-gray-700">19 Years of Industry Experience</span>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                alt="Modern Planning Studio Office"
                className="rounded-lg shadow-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-light-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy mb-4">
              Our Values
            </h2>
            <p className="font-body text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Excellence",
                description: "We strive for excellence in every project, ensuring the highest standards of quality and craftsmanship.",
              },
              {
                icon: Lightbulb,
                title: "Innovation",
                description: "We embrace innovative solutions and cutting-edge design to create spaces that inspire and function seamlessly.",
              },
              {
                icon: Users,
                title: "Collaboration",
                description: "We believe in working closely with our clients, understanding their vision and bringing it to life through partnership.",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-md"
              >
                <div className="w-16 h-16 bg-navy/10 rounded-lg flex items-center justify-center mb-6">
                  <value.icon className="h-8 w-8 text-navy" />
                </div>
                <h3 className="font-heading text-2xl font-semibold text-navy mb-4">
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

      {/* Team Section with Animated Tooltip */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy mb-4">
              Our Team
            </h2>
            <p className="font-body text-lg text-gray-600 max-w-2xl mx-auto mb-12">
              Meet the talented professionals behind our success
            </p>
            <div className="flex justify-center">
              <AnimatedTooltip items={teamMembers} />
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-24 bg-midnight text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl font-bold mb-4">
            Visit Our Studio
          </h2>
          <p className="font-body text-light-100 text-lg mb-8">
            Located in the heart of Malviya Nagar, Delhi NCR
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div>
              <h3 className="font-heading text-xl font-semibold mb-2">Address</h3>
              <p className="font-body text-light-100">
                Malviya Nagar<br />
                Delhi NCR, India
              </p>
            </div>
            <div>
              <h3 className="font-heading text-xl font-semibold mb-2">Phone</h3>
              <p className="font-body text-light-100">
                +91-11-32377609<br />
                +91-9873458557
              </p>
            </div>
            <div>
              <h3 className="font-heading text-xl font-semibold mb-2">Hours</h3>
              <p className="font-body text-light-100">
                Mon-Fri: 10AM - 6PM<br />
                Sat: 10AM - 2PM
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
