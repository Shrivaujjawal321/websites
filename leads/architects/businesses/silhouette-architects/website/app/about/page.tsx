"use client";

import { motion } from "framer-motion";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Target, Eye, Award, Users, CheckCircle2, TrendingUp } from "lucide-react";
import Link from "next/link";

const teamMembers = [
  {
    id: 1,
    name: "Rajesh Kumar",
    designation: "Principal Architect",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Priya Sharma",
    designation: "Senior Architect",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Amit Verma",
    designation: "Design Architect",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Neha Gupta",
    designation: "Project Manager",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
];

const philosophy = [
  {
    icon: CheckCircle2,
    title: "Contextually Responsive",
    description: "Designed to harmonize with its surroundings",
  },
  {
    icon: TrendingUp,
    title: "Functionally Excellent",
    description: "Optimized for how spaces are actually used",
  },
  {
    icon: Award,
    title: "Aesthetically Refined",
    description: "Beautiful in its simplicity and detail",
  },
  {
    icon: Users,
    title: "Sustainably Conscious",
    description: "Mindful of environmental impact",
  },
];

const milestones = [
  { year: "2002", event: "Firm established in Nehru Place" },
  { year: "2007", event: "Completed 25th project milestone" },
  { year: "2012", event: "Expanded team to 4 professionals" },
  { year: "Present", event: "41+ projects completed across 360,780 sq.ft" },
];

const affiliations = [
  {
    name: "IGBC",
    full: "Indian Green Building Council",
    status: "Certified Professional Member since 2016",
  },
  {
    name: "IIID",
    full: "Institute of Indian Interior Designers",
    status: "Member since 2014",
  },
  {
    name: "IIA",
    full: "Indian Institute of Architects",
    status: "Associate Member since 2010",
  },
];

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-primary-dark to-primary text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(30deg,transparent_25%,rgba(255,255,255,.1)_25%,rgba(255,255,255,.1)_50%,transparent_50%,transparent_75%,rgba(255,255,255,.1)_75%,rgba(255,255,255,.1))] bg-[length:60px_60px]"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-heading text-5xl md:text-7xl font-bold mb-6">
              Our Story
            </h1>
            <p className="font-body text-xl md:text-2xl text-white/90">
              22 years of architectural excellence in Nehru Place
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="font-body text-lg text-primary/80 leading-relaxed mb-6">
                Silhouette Architects was founded with a singular vision: to create architecture
                that transcends the ordinary and enriches lives. Based in Nehru Place, we have
                spent 22 years transforming this vision into reality through thoughtful design
                and meticulous execution.
              </p>
              <p className="font-body text-lg text-primary/80 leading-relaxed mb-6">
                What began as a passion for creating meaningful spaces has evolved into a
                comprehensive architectural practice serving clients across Delhi NCR and beyond.
                Today, with 41+ completed projects spanning 360,780 sq.ft, we continue to push
                boundaries while honoring the fundamental principles of good design.
              </p>
              <p className="font-body text-lg text-primary/80 leading-relaxed">
                Our journey has been marked by continuous learning, innovation, and an unwavering
                commitment to excellence. Each project we undertake is an opportunity to create
                something unique—a space that tells a story, serves a purpose, and stands the test of time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gradient-to-b from-primary/5 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 bg-white rounded-2xl shadow-lg"
            >
              <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center mb-6">
                <Target className="text-white" size={28} />
              </div>
              <h2 className="font-heading text-3xl font-bold text-primary mb-4">
                Our Mission
              </h2>
              <p className="font-body text-primary/80 leading-relaxed">
                To deliver architectural solutions that exceed expectations, enhance lives, and
                contribute positively to the built environment through innovative design, technical
                expertise, and unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 bg-white rounded-2xl shadow-lg"
            >
              <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center mb-6">
                <Eye className="text-white" size={28} />
              </div>
              <h2 className="font-heading text-3xl font-bold text-primary mb-4">
                Our Vision
              </h2>
              <p className="font-body text-primary/80 leading-relaxed">
                To be the most trusted architecture firm in Nehru Place, known for design excellence,
                client satisfaction, and meaningful contribution to urban development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
              Design Philosophy
            </h2>
            <p className="font-body text-lg text-primary/70 max-w-3xl mx-auto">
              Innovative solutions for modern living challenges
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto mb-12">
            {philosophy.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-white" size={24} />
                </div>
                <h3 className="font-heading text-lg font-bold text-primary mb-2">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-primary/70">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-4xl mx-auto"
          >
            <p className="font-body text-lg text-primary/80 leading-relaxed text-center">
              At Silhouette Architects, we believe that great architecture emerges from a deep
              understanding of context, client needs, and the interplay between form and function.
              Our Modern Contemporary approach ensures that every project we deliver is
              contextually responsive, functionally excellent, and aesthetically refined.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gradient-to-b from-primary/5 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Team
            </h2>
            <p className="font-body text-lg text-primary/70 max-w-2xl mx-auto mb-12">
              Meet the dedicated professionals behind Silhouette Architects
            </p>
            <div className="flex justify-center">
              <AnimatedTooltip items={teamMembers} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Journey
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-start gap-6 mb-8 last:mb-0"
              >
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="font-heading text-xl font-bold text-primary">
                    {milestone.year}
                  </span>
                </div>
                <div className="flex-shrink-0 w-4 h-4 bg-primary rounded-full mt-1.5"></div>
                <div className="flex-1 pb-8 border-l-2 border-primary/20 -ml-2 pl-8">
                  <p className="font-body text-lg text-primary/80">
                    {milestone.event}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials & Affiliations */}
      <section className="py-24 bg-gradient-to-b from-primary/5 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-4">
              Credentials & Affiliations
            </h2>
            <p className="font-body text-lg text-primary/70">
              Council of Architecture Registration: CA/2534/2001
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {affiliations.map((affiliation, index) => (
              <motion.div
                key={affiliation.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6 bg-white rounded-xl shadow-lg text-center"
              >
                <div className="font-heading text-3xl font-bold text-primary mb-2">
                  {affiliation.name}
                </div>
                <div className="font-body text-sm text-primary/70 mb-3">
                  {affiliation.full}
                </div>
                <div className="font-body text-xs text-primary/60">
                  {affiliation.status}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary-dark to-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="font-body text-xl text-white/90 mb-10">
              Ready to transform your vision into reality? We'd love to hear about your project.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-lg font-body text-lg font-semibold hover:bg-white/90 transition-colors"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
