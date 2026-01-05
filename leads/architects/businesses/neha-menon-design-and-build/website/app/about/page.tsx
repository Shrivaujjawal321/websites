"use client";
import { motion } from "framer-motion";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Award, Target, Eye, TrendingUp } from "lucide-react";
import Link from "next/link";

const teamMembers = [
  {
    id: 1,
    name: "Neha Menon",
    designation: "Principal Architect",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Rahul Sharma",
    designation: "Senior Architect",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Priya Kapoor",
    designation: "Lead Designer",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Amit Patel",
    designation: "Project Manager",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
  },
  {
    id: 5,
    name: "Sneha Reddy",
    designation: "Interior Architect",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
  {
    id: 6,
    name: "Vikram Singh",
    designation: "Structural Engineer",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-6">
              Our <span className="text-crimson">Story</span>
            </h1>
            <p className="font-body text-xl text-gray-400 max-w-3xl mx-auto">
              9 years of architectural excellence in Pitampura
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-body text-lg text-gray-300 mb-6 leading-relaxed">
              Neha Menon Design & Build was founded with a singular vision: to create architecture that transcends
              the ordinary and enriches lives. Based in Pitampura, we have spent 9 years transforming this vision
              into reality through thoughtful design and meticulous execution.
            </p>
            <p className="font-body text-lg text-gray-300 mb-6 leading-relaxed">
              What began as a passion for creating meaningful spaces has evolved into a comprehensive architectural
              practice serving clients across Delhi NCR and beyond. Today, with 38+ completed projects spanning
              436,342 sq.ft, we continue to push boundaries while honoring the fundamental principles of good design.
            </p>
            <p className="font-body text-lg text-gray-300 leading-relaxed">
              Our journey has been marked by continuous learning, innovation, and an unwavering commitment to
              excellence. Each project we undertake is an opportunity to create something unique—a space that tells
              a story, serves a purpose, and stands the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
              Design <span className="text-crimson">Philosophy</span>
            </h2>
            <p className="font-heading text-2xl text-gray-400 italic">
              Timeless architecture rooted in contextual sensitivity
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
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
                title: "Client-Centered",
                description: "Every design serves your unique needs",
              },
            ].map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-dark-900 border border-crimson/20 rounded-lg p-6 hover:border-crimson/50 transition-colors duration-300"
              >
                <h3 className="font-heading text-xl font-semibold text-white mb-3">
                  {principle.title}
                </h3>
                <p className="font-body text-gray-400">{principle.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-dark-950 border border-crimson/20 rounded-lg p-8"
            >
              <Target className="text-crimson mb-4" size={48} />
              <h3 className="font-heading text-3xl font-bold text-white mb-4">Our Mission</h3>
              <p className="font-body text-gray-300 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and contribute
                positively to the built environment through innovative design, technical expertise, and unwavering
                commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-dark-950 border border-crimson/20 rounded-lg p-8"
            >
              <Eye className="text-crimson mb-4" size={48} />
              <h3 className="font-heading text-3xl font-bold text-white mb-4">Our Vision</h3>
              <p className="font-body text-gray-300 leading-relaxed">
                To be the most trusted architecture firm in Pitampura, known for design excellence, client
                satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-dark-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
              Our <span className="text-crimson">Journey</span>
            </h2>
          </motion.div>

          <div className="space-y-8">
            {[
              { year: "2015", event: "Firm established in Pitampura" },
              { year: "2020", event: "Completed 25th project milestone" },
              { year: "2021", event: "Won World Architecture Festival Award Nominee" },
              { year: "2025", event: "Expanded team to 13 professionals" },
              { year: "Present", event: "38+ projects completed across 436,342 sq.ft" },
            ].map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-start gap-6 bg-dark-900 border border-crimson/20 rounded-lg p-6"
              >
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-crimson/20 rounded-full flex items-center justify-center border-2 border-crimson">
                    <span className="font-heading text-lg font-bold text-crimson">{milestone.year}</span>
                  </div>
                </div>
                <div className="pt-4">
                  <p className="font-body text-lg text-gray-300">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
              Awards & <span className="text-crimson">Recognition</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "World Architecture Festival Award Nominee",
                year: "2023",
              },
              {
                title: "Archidesign Award for Sustainable Design",
                year: "2024",
              },
              {
                title: "HUDCO Design Award",
                year: "2020",
              },
            ].map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-dark-950 border border-crimson/20 rounded-lg p-8 text-center hover:border-crimson/50 transition-colors duration-300"
              >
                <Award className="text-crimson mx-auto mb-4" size={48} />
                <h3 className="font-heading text-xl font-semibold text-white mb-2">{award.title}</h3>
                <p className="font-body text-gray-400">{award.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section with Animated Tooltip */}
      <section className="py-20 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
              Meet Our <span className="text-crimson">Team</span>
            </h2>
            <p className="font-body text-xl text-gray-400 max-w-3xl mx-auto mb-12">
              13 dedicated professionals including 7 licensed architects working on your project
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center items-center"
          >
            <AnimatedTooltip items={teamMembers} />
          </motion.div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-dark-950 border border-crimson/20 rounded-lg p-8 text-center"
          >
            <h3 className="font-heading text-3xl font-bold text-white mb-6">
              Credentials & Affiliations
            </h3>
            <div className="space-y-4">
              <div>
                <p className="font-body text-gray-400 mb-1">Council of Architecture</p>
                <p className="font-heading text-xl text-crimson">Registration Number: CA/31950/1999</p>
              </div>
              <div className="pt-4 border-t border-crimson/20">
                <p className="font-body text-gray-400 mb-2">Professional Memberships</p>
                <p className="font-body text-white">IIID - Member since 2021</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-crimson via-crimson-700 to-scarlet">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="font-body text-xl text-white/90 mb-8">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="inline-block font-body px-8 py-4 bg-white text-crimson hover:bg-gray-100 rounded-md transition-all duration-200 font-semibold"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
