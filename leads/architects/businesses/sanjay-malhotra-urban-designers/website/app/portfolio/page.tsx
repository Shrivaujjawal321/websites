"use client";

import React from "react";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { motion } from "framer-motion";
import { MapPin, Calendar, Award } from "lucide-react";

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
  {
    path: "M493 274V333.226C493 338.749 497.477 343.226 503 343.226H760C765.523 343.226 770 347.703 770 353.226V427",
    gradientConfig: {
      initial: { x1: "40%", x2: "50%", y1: "160%", y2: "180%" },
      animate: { x1: "0%", x2: "10%", y1: "-40%", y2: "-20%" },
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
      { cx: 770, cy: 427, r: 6.5 },
      { cx: 493, cy: 274, r: 6 },
    ],
  },
  {
    path: "M380 168V17C380 11.4772 384.477 7 390 7H414",
    gradientConfig: {
      initial: { x1: "-40%", x2: "-10%", y1: "0%", y2: "20%" },
      animate: {
        x1: ["40%", "0%", "0%"],
        x2: ["10%", "0%", "0%"],
        y1: ["0%", "0%", "180%"],
        y2: ["20%", "20%", "200%"],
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
      { cx: 420.5, cy: 6.5, r: 6 },
      { cx: 380, cy: 168, r: 6 },
    ],
  },
];

const gradientColors = {
  start: "#273BE2",
  middle: "#5C6EF0",
  end: "#1A2899",
};

export default function PortfolioPage() {
  const projects = [
    {
      title: "Metro Urban District",
      category: "Urban Planning",
      location: "New Delhi",
      year: "2023",
      description: "A comprehensive urban redevelopment project transforming 50 acres into a vibrant mixed-use community.",
      awards: "Best Urban Planning Project 2023",
    },
    {
      title: "Green Valley Residences",
      category: "Residential",
      location: "Bangalore",
      year: "2022",
      description: "Sustainable luxury housing development featuring 200 eco-friendly homes with integrated green spaces.",
      awards: "Sustainable Design Award 2022",
    },
    {
      title: "Heritage Cultural Center",
      category: "Institutional",
      location: "Jaipur",
      year: "2023",
      description: "Modern cultural complex blending traditional architecture with contemporary design elements.",
      awards: "Architecture Excellence Award",
    },
    {
      title: "Innovation Tech Park",
      category: "Commercial",
      location: "Hyderabad",
      year: "2022",
      description: "State-of-the-art technology campus designed to foster innovation and collaboration.",
      awards: "Commercial Design of the Year",
    },
    {
      title: "Riverside Plaza",
      category: "Mixed-Use",
      location: "Mumbai",
      year: "2021",
      description: "Dynamic waterfront development combining retail, office, and residential spaces.",
      awards: "Urban Development Excellence",
    },
    {
      title: "Eco-Community Village",
      category: "Residential",
      location: "Pune",
      year: "2023",
      description: "Net-zero energy community showcasing the future of sustainable living.",
      awards: "Green Building Award 2023",
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section with Pulse Beams */}
      <PulseBeams
        beams={beams}
        gradientColors={gradientColors}
        className="bg-palatinate-950 min-h-[60vh]"
        background={
          <div className="absolute inset-0 bg-gradient-to-br from-palatinate-900 to-palatinate-950" />
        }
      >
        <div className="text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-philosopher font-bold text-white mb-6"
          >
            Our Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-palatinate-100 font-exo max-w-2xl mx-auto"
          >
            Transforming visions into award-winning urban spaces
          </motion.p>
        </div>
      </PulseBeams>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-lg mb-4 bg-palatinate-100 aspect-[4/3]">
                  <div className="absolute inset-0 bg-gradient-to-br from-palatinate to-palatinate-dark opacity-80 group-hover:opacity-60 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-white text-center p-6">
                      <div className="text-6xl font-philosopher font-bold mb-2">
                        {index + 1}
                      </div>
                      <div className="text-sm font-exo uppercase tracking-wider">
                        {project.category}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-philosopher font-bold text-palatinate group-hover:text-palatinate-dark transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-500 font-exo">
                    <div className="flex items-center gap-1">
                      <MapPin size={16} className="text-palatinate" />
                      {project.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={16} className="text-palatinate" />
                      {project.year}
                    </div>
                  </div>
                  <p className="text-gray-600 font-exo">
                    {project.description}
                  </p>
                  <div className="flex items-start gap-2 text-sm">
                    <Award size={16} className="text-palatinate-light mt-0.5 flex-shrink-0" />
                    <span className="text-palatinate font-exo font-medium">
                      {project.awards}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-palatinate to-palatinate-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-philosopher font-bold mb-4">
              Our Impact
            </h2>
            <p className="text-palatinate-100 font-exo text-lg">
              Numbers that speak to our commitment and success
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "250+", label: "Projects Completed" },
              { number: "50+", label: "Awards Won" },
              { number: "15+", label: "Cities" },
              { number: "1M+", label: "Sq. Ft. Designed" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-philosopher font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-palatinate-100 font-exo">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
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
              Client Testimonials
            </h2>
            <p className="text-gray-600 font-exo text-lg">
              What our clients say about working with us
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "Sanjay Malhotra Urban Designers transformed our vision into reality. Their attention to detail and innovative approach exceeded all expectations.",
                author: "Rajesh Kumar",
                role: "CEO, Metro Development Corp",
              },
              {
                quote: "Working with this team was a pleasure. They balanced creativity with practicality, delivering a project that truly stands out.",
                author: "Priya Sharma",
                role: "Director, Green Valley Group",
              },
              {
                quote: "Their expertise in sustainable urban design is unmatched. The eco-community project showcases their commitment to excellence.",
                author: "Amit Patel",
                role: "Managing Director, Eco Homes",
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-palatinate-50 to-white p-8 rounded-lg border border-palatinate-100"
              >
                <p className="text-gray-600 font-exo italic mb-6">
                  "{testimonial.quote}"
                </p>
                <div className="border-t border-palatinate-200 pt-4">
                  <div className="font-philosopher font-bold text-palatinate">
                    {testimonial.author}
                  </div>
                  <div className="text-gray-500 font-exo text-sm">
                    {testimonial.role}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
