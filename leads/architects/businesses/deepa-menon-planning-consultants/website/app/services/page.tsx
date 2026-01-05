"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { IconCloud } from "@/components/ui/icon-cloud";
import {
  ArrowRight,
  Building2,
  Leaf,
  Ruler,
  PenTool,
  FileText,
  Users,
  CheckCircle2,
} from "lucide-react";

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
  start: "#c9a959",
  middle: "#d4b66d",
  end: "#f5f0e6",
};

const serviceIcons = [
  { icon: <Building2 size={48} />, label: "Architecture" },
  { icon: <Leaf size={48} />, label: "Sustainability" },
  { icon: <Ruler size={48} />, label: "Planning" },
  { icon: <PenTool size={48} />, label: "Design" },
  { icon: <FileText size={48} />, label: "Documentation" },
  { icon: <Users size={48} />, label: "Consultation" },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section with Pulse Beams */}
      <section className="relative pt-20">
        <PulseBeams
          beams={beams}
          gradientColors={gradientColors}
          className="bg-dark min-h-[60vh]"
          baseColor="#2a2520"
          accentColor="#c9a959"
        >
          <div className="text-center z-40 px-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-gold mb-6"
            >
              Comprehensive Architectural Services
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans text-xl text-cream/90 max-w-3xl mx-auto"
            >
              From concept to completion, we deliver excellence at every stage
            </motion.p>
          </div>
        </PulseBeams>
      </section>

      {/* Services Overview */}
      <section className="py-20 md:py-32 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="font-sans text-lg text-dark/80 leading-relaxed text-center mb-16"
          >
            At Deepa Menon Planning Consultants, we offer a complete range of architectural services tailored to meet
            diverse project requirements. With 20 years of experience and 61+ successful projects, our team delivers
            solutions that balance creativity, functionality, and sustainability.
          </motion.p>

          {/* Interactive Icon Cloud */}
          <div className="mb-20">
            <h3 className="font-serif text-3xl font-bold text-center text-dark mb-8">
              Our Expertise
            </h3>
            <IconCloud icons={serviceIcons} />
          </div>
        </div>
      </section>

      {/* Healthcare Architecture */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-6">
              <Building2 className="text-gold" size={48} />
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-dark">
                Healthcare Architecture
              </h2>
            </div>

            <p className="font-sans text-lg text-dark/80 mb-8 leading-relaxed">
              Professional healthcare architecture services delivered with expertise, innovation, and attention to
              detail that defines Deepa Menon Planning Consultants.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-gold mb-4">
                  What We Deliver
                </h3>
                <ul className="space-y-3">
                  {[
                    "Comprehensive design documentation",
                    "3D visualizations and renderings",
                    "Technical drawings and specifications",
                    "Project coordination and supervision",
                    "Post-completion support",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="text-gold flex-shrink-0 mt-1" size={20} />
                      <span className="font-sans text-dark/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-semibold text-gold mb-4">Our Process</h3>
                <ol className="space-y-4">
                  {[
                    { title: "Consultation", desc: "Understand your requirements, budget, and timeline" },
                    { title: "Concept Development", desc: "Create initial designs and options" },
                    { title: "Design Development", desc: "Refine selected concept with details" },
                    { title: "Documentation", desc: "Prepare construction drawings and specs" },
                    { title: "Execution Support", desc: "Coordinate with contractors and supervise" },
                  ].map((step, index) => (
                    <li key={index} className="flex gap-4">
                      <span className="font-serif text-2xl font-bold text-gold">{index + 1}</span>
                      <div>
                        <h4 className="font-sans font-semibold text-dark">{step.title}</h4>
                        <p className="font-sans text-sm text-dark/70">{step.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="bg-cream p-8 rounded-sm">
              <h4 className="font-serif text-xl font-semibold text-dark mb-3">Ideal For</h4>
              <p className="font-sans text-dark/80">
                Clients seeking professional healthcare architecture solutions
              </p>
            </div>

            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-dark font-sans font-semibold rounded-sm hover:bg-gold/90 transition-all duration-300"
              >
                Discuss Your Healthcare Architecture Project
                <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sustainable Architecture */}
      <section className="py-20 md:py-32 bg-dark text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-6">
              <Leaf className="text-gold" size={48} />
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-gold">
                Sustainable Architecture
              </h2>
            </div>

            <p className="font-sans text-lg text-cream/90 mb-8 leading-relaxed">
              Build responsibly with green design principles that reduce environmental impact while maximizing
              efficiency.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-gold mb-4">
                  What We Deliver
                </h3>
                <ul className="space-y-3">
                  {[
                    "Comprehensive design documentation",
                    "3D visualizations and renderings",
                    "Technical drawings and specifications",
                    "Project coordination and supervision",
                    "Post-completion support",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="text-gold flex-shrink-0 mt-1" size={20} />
                      <span className="font-sans text-cream/90">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-semibold text-gold mb-4">Our Process</h3>
                <ol className="space-y-4">
                  {[
                    { title: "Consultation", desc: "Understand your requirements, budget, and timeline" },
                    { title: "Concept Development", desc: "Create initial designs and options" },
                    { title: "Design Development", desc: "Refine selected concept with details" },
                    { title: "Documentation", desc: "Prepare construction drawings and specs" },
                    { title: "Execution Support", desc: "Coordinate with contractors and supervise" },
                  ].map((step, index) => (
                    <li key={index} className="flex gap-4">
                      <span className="font-serif text-2xl font-bold text-gold">{index + 1}</span>
                      <div>
                        <h4 className="font-sans font-semibold text-cream">{step.title}</h4>
                        <p className="font-sans text-sm text-cream/70">{step.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="bg-dark-light p-8 rounded-sm border border-gold/20">
              <h4 className="font-serif text-xl font-semibold text-gold mb-3">Ideal For</h4>
              <p className="font-sans text-cream/90">
                Organizations committed to environmental responsibility
              </p>
            </div>

            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-dark font-sans font-semibold rounded-sm hover:bg-gold/90 transition-all duration-300"
              >
                Discuss Your Sustainable Architecture Project
                <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 md:py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-dark text-center mb-16">
            Our Approach
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Client-Centric Design",
                description:
                  "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
              },
              {
                title: "Technical Excellence",
                description:
                  "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
              },
              {
                title: "Collaborative Process",
                description:
                  "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
              },
              {
                title: "Quality Assurance",
                description:
                  "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
              },
            ].map((approach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-sm shadow-sm"
              >
                <h3 className="font-serif text-2xl font-semibold text-gold mb-4">{approach.title}</h3>
                <p className="font-sans text-dark/80 leading-relaxed">{approach.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 md:py-32 bg-dark text-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gold text-center mb-16">
            Project Statistics
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Total Projects", value: "61+" },
              { label: "Residential", value: "24" },
              { label: "Commercial", value: "18" },
              { label: "Institutional", value: "12" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-serif text-5xl md:text-6xl font-bold text-gold mb-2">
                  {stat.value}
                </div>
                <div className="font-sans text-cream/80">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="font-sans text-xl text-cream/90">
              Total Area: <span className="font-serif font-bold text-gold">87,426 sq.ft</span>
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gold text-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Ready to Begin?</h2>
          <p className="font-sans text-lg mb-8 opacity-90">
            Tell us about your project and let's explore how we can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-dark text-cream font-sans font-semibold rounded-sm hover:bg-dark-light transition-all duration-300"
          >
            Get a Free Consultation
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </>
  );
}
