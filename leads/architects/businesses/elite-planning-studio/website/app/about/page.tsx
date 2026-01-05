"use client";

import { BackgroundPaths } from "@/components/ui/background-paths";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { motion } from "framer-motion";
import Link from "next/link";
import { Award, Target, Eye, TrendingUp, ArrowRight } from "lucide-react";

export default function About() {
  const teamMembers = [
    {
      id: 1,
      name: "Rajesh Kumar",
      designation: "Principal Architect",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    },
    {
      id: 2,
      name: "Priya Sharma",
      designation: "Senior Architect",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    },
    {
      id: 3,
      name: "Amit Patel",
      designation: "Design Lead",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    },
    {
      id: 4,
      name: "Neha Singh",
      designation: "Project Manager",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    },
    {
      id: 5,
      name: "Vikram Mehta",
      designation: "Sustainability Expert",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    },
    {
      id: 6,
      name: "Anita Desai",
      designation: "Interior Architect",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
    },
  ];

  const milestones = [
    { year: "2003", event: "Firm established in Connaught Place" },
    { year: "2008", event: "Completed 25th project milestone" },
    { year: "2013", event: "Expanded team to 14 professionals" },
    { year: "2021", event: "Won IIA Award for Excellence in Architecture" },
    { year: "Present", event: "68+ projects completed across 336,290 sq.ft" },
  ];

  const awards = [
    {
      title: "IIA Award for Excellence in Architecture",
      year: "2020",
      icon: Award,
    },
    {
      title: "JK AYA Designer of the Year",
      year: "2023",
      icon: Award,
    },
    {
      title: "A+D Spectrum Foundation Architecture Award",
      year: "2022",
      icon: Award,
    },
  ];

  const principles = [
    {
      icon: Target,
      title: "Contextually Responsive",
      description: "Designed to harmonize with its surroundings",
    },
    {
      icon: TrendingUp,
      title: "Functionally Excellent",
      description: "Optimized for how spaces are actually used",
    },
    {
      icon: Eye,
      title: "Aesthetically Refined",
      description: "Beautiful in its simplicity and detail",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section with Background Paths */}
      <section className="pt-20">
        <div className="relative min-h-[60vh] w-full flex items-center justify-center overflow-hidden bg-white">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-white/80 z-10" />
            {/* Simplified background effect */}
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: "#e8b4bc", stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: "#c9a0a6", stopOpacity: 1 }} />
                  </linearGradient>
                </defs>
                <path d="M0,0 Q50,80 100,0 L100,100 L0,100 Z" fill="url(#grad1)" />
              </svg>
            </div>
          </div>

          <div className="relative z-20 container mx-auto px-4 md:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 tracking-tight font-heading text-primary-foreground">
                Our Story
              </h1>
              <p className="text-xl sm:text-2xl text-gray-600 font-body max-w-2xl mx-auto">
                21 years of architectural excellence in Connaught Place
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6 text-lg font-body text-gray-700 leading-relaxed"
            >
              <p>
                Elite Planning Studio was founded with a singular vision: to create architecture that transcends the
                ordinary and enriches lives. Based in Connaught Place, we have spent 21 years transforming this vision
                into reality through thoughtful design and meticulous execution.
              </p>
              <p>
                What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural
                practice serving clients across Delhi NCR and beyond. Today, with 68+ completed projects spanning
                336,290 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
              </p>
              <p>
                Our journey has been marked by continuous learning, innovation, and an unwavering commitment to
                excellence. Each project we undertake is an opportunity to create something unique—a space that tells a
                story, serves a purpose, and stands the test of time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Philosophy Section */}
      <section className="py-20 bg-gradient-to-b from-white to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-primary-foreground">
              Design Philosophy
            </h2>
            <p className="text-xl text-primary font-body">
              Human-centric design focused on user experience
            </p>
          </div>

          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-lg font-body text-gray-700 text-center leading-relaxed">
              At Elite Planning Studio, we believe that great architecture emerges from a deep understanding of
              context, client needs, and the interplay between form and function. Our Neo-Classical approach ensures
              that every project we deliver is exceptional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {principles.map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <principle.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold font-heading mb-3 text-primary-foreground">
                  {principle.title}
                </h3>
                <p className="text-gray-600 font-body">{principle.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-primary/5 p-8 rounded-lg"
            >
              <h3 className="text-3xl font-bold font-heading mb-4 text-primary">Our Mission</h3>
              <p className="text-lg font-body text-gray-700 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively
                to the built environment through innovative design, technical expertise, and unwavering commitment to
                quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-primary/5 p-8 rounded-lg"
            >
              <h3 className="text-3xl font-bold font-heading mb-4 text-primary">Our Vision</h3>
              <p className="text-lg font-body text-gray-700 leading-relaxed">
                To be the most trusted architecture firm in Connaught Place, known for design excellence, client
                satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className="py-20 bg-gradient-to-b from-white to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-primary-foreground">Milestones</h2>
          </div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start mb-8 last:mb-0"
              >
                <div className="flex-shrink-0 w-24 text-right mr-8">
                  <span className="text-2xl font-bold font-heading text-primary">{milestone.year}</span>
                </div>
                <div className="flex-grow border-l-2 border-primary pl-8 pb-8">
                  <p className="text-lg font-body text-gray-700">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-primary-foreground">
              Awards & Recognition
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-primary/5 p-6 rounded-lg text-center"
              >
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <award.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold font-heading mb-2 text-primary-foreground">{award.title}</h3>
                <p className="text-primary font-body font-semibold">{award.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section with Animated Tooltip */}
      <section className="py-20 bg-gradient-to-b from-white to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-primary-foreground">Our Team</h2>
            <p className="text-xl text-gray-600 font-body">
              14 dedicated professionals committed to excellence
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center items-center"
          >
            <AnimatedTooltip items={teamMembers} />
          </motion.div>

          <p className="text-center text-gray-600 font-body mt-8">
            Hover over team members to learn more
          </p>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-primary-foreground">
              Credentials & Affiliations
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-primary/5 p-6 rounded-lg">
              <h3 className="text-xl font-bold font-heading mb-2 text-primary-foreground">
                Council of Architecture
              </h3>
              <p className="text-gray-700 font-body">Registration Number: CA/81195/2010</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-primary/5 p-6 rounded-lg">
                <h3 className="text-xl font-bold font-heading mb-2 text-primary-foreground">IIA</h3>
                <p className="text-gray-700 font-body">Associate Member since 2016</p>
              </div>

              <div className="bg-primary/5 p-6 rounded-lg">
                <h3 className="text-xl font-bold font-heading mb-2 text-primary-foreground">IGBC</h3>
                <p className="text-gray-700 font-body">Certified Professional Member since 2021</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#1a1a1a] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="text-xl font-body mb-8 text-gray-300">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-md font-body font-semibold hover:bg-primary-dusty transition-colors inline-flex items-center"
            >
              Contact Us
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
