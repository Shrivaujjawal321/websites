"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Users, Target, Eye } from "lucide-react";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";

const teamMembers = [
  {
    id: 1,
    name: "Meera Kapoor",
    designation: "Principal Architect",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    designation: "Senior Architect",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Priya Sharma",
    designation: "Design Lead",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Amit Verma",
    designation: "Project Manager",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    id: 5,
    name: "Sneha Patel",
    designation: "Interior Designer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
  {
    id: 6,
    name: "Vikram Singh",
    designation: "Structural Engineer",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-dark min-h-screen">
      {/* Hero Section with Background Paths */}
      <section className="pt-16">
        <BackgroundPaths title="Our Story" />
      </section>

      {/* Main Content */}
      <section className="py-20 bg-dark">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-cyan mb-6">
              15 Years of Architectural Excellence in Janakpuri
            </h2>
            <div className="space-y-6 text-white/80 leading-relaxed">
              <p>
                Meera Kapoor Design & Build was founded with a singular vision: to create architecture that transcends
                the ordinary and enriches lives. Based in Janakpuri, we have spent 15 years transforming this vision
                into reality through thoughtful design and meticulous execution.
              </p>
              <p>
                What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural
                practice serving clients across Delhi NCR and beyond. Today, with 144+ completed projects spanning
                306,912 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
              </p>
              <p>
                Our journey has been marked by continuous learning, innovation, and an unwavering commitment to
                excellence. Each project we undertake is an opportunity to create something unique—a space that tells a
                story, serves a purpose, and stands the test of time.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-dark-800">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-aquamarine mb-6">
              Design Philosophy
            </h2>
            <p className="text-2xl font-heading text-cyan mb-8">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
            <p className="text-white/80 leading-relaxed">
              At Meera Kapoor Design & Build, we believe that great architecture emerges from a deep understanding of
              context, client needs, and the interplay between form and function. Our Traditional with Modern Elements
              approach ensures that every project we deliver is exceptional.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "Contextually Responsive",
                description: "Designed to harmonize with its surroundings",
              },
              {
                title: "Functionally Excellent",
                description: "Optimized for how spaces are actually used",
              },
              {
                title: "Aesthetically Refined",
                description: "Beautiful in its simplicity and detail",
              },
              {
                title: "Sustainably Conscious",
                description: "Mindful of environmental impact",
              },
              {
                title: "Technologically Current",
                description: "Leveraging latest tools and methods",
              },
              {
                title: "Client-Focused",
                description: "Built around your unique vision",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-dark border border-cyan/20 rounded-lg p-6 hover:border-cyan/50 transition-all duration-300"
              >
                <h3 className="text-xl font-heading font-bold text-cyan mb-3">{item.title}</h3>
                <p className="text-white/70">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-dark">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-cyan/10 to-transparent border border-cyan/30 rounded-lg p-8"
            >
              <Target className="text-cyan mb-4" size={48} />
              <h3 className="text-2xl font-heading font-bold text-cyan mb-4">Our Mission</h3>
              <p className="text-white/80 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute positively
                to the built environment through innovative design, technical expertise, and unwavering commitment to
                quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-aquamarine/10 to-transparent border border-aquamarine/30 rounded-lg p-8"
            >
              <Eye className="text-aquamarine mb-4" size={48} />
              <h3 className="text-2xl font-heading font-bold text-aquamarine mb-4">Our Vision</h3>
              <p className="text-white/80 leading-relaxed">
                To be the most trusted architecture firm in Janakpuri, known for design excellence, client
                satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section with Animated Tooltip */}
      <section className="py-20 bg-dark-800">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-cyan mb-4">Meet Our Team</h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto mb-12">
              10 dedicated professionals including 4 licensed architects working together to bring your vision to life
            </p>
            <div className="flex justify-center">
              <AnimatedTooltip items={teamMembers} />
            </div>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-dark border border-aquamarine/20 rounded-lg p-8">
              <Users className="text-aquamarine mb-4 mx-auto" size={48} />
              <p className="text-white/80 text-center leading-relaxed">
                Our diverse team brings together expertise in architecture, interior design, structural engineering,
                and project management. With a combined experience of over 50 years, we approach every project with
                passion, precision, and a commitment to excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-dark">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-cyan mb-4">Our Journey</h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            {[
              { year: "2009", event: "Firm established in Janakpuri" },
              { year: "2014", event: "Completed 25th project milestone" },
              { year: "2019", event: "Expanded team to 10 professionals" },
              { year: "2021", event: "Won Trends Excellence Award for Architecture" },
              { year: "Present", event: "144+ projects completed across 306,912 sq.ft" },
            ].map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-6"
              >
                <div className="text-3xl font-heading font-bold text-cyan w-24 flex-shrink-0">{milestone.year}</div>
                <div className="h-px flex-grow bg-gradient-to-r from-cyan to-transparent" />
                <div className="text-white/80 text-lg flex-shrink-0">{milestone.event}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-dark-800">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-aquamarine mb-4">
              Awards & Recognition
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: "Trends Excellence Award for Architecture", year: "2024" },
              { name: "JK AYA Designer of the Year", year: "2024" },
              { name: "A+D Spectrum Foundation Architecture Award", year: "2024" },
            ].map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-dark border border-aquamarine/30 rounded-lg p-6 text-center hover:border-aquamarine/60 transition-all duration-300"
              >
                <Award className="text-aquamarine mb-4 mx-auto" size={48} />
                <h3 className="text-lg font-heading font-bold text-white mb-2">{award.name}</h3>
                <p className="text-aquamarine">{award.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-cyan/10 to-aquamarine/10">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Let's Create Something Remarkable
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            Ready to transform your vision into reality? We'd love to hear about your project.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 bg-cyan text-dark font-bold text-lg rounded-lg hover:bg-aquamarine transition-all duration-300 hover:scale-105 shadow-2xl shadow-cyan/30"
          >
            Contact Us <ArrowRight size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
}
