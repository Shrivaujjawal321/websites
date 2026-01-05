"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Users, Award, Target, Lightbulb } from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="bg-dark min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-cyan/10 to-aquamarine/10">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-cyan mb-6">
              Comprehensive Architectural Services
            </h1>
            <p className="text-xl text-white/80">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-dark">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto mb-16"
          >
            <p className="text-lg text-white/80 leading-relaxed text-center">
              At Meera Kapoor Design & Build, we offer a complete range of architectural services tailored to meet
              diverse project requirements. With 15 years of experience and 144+ successful projects, our team delivers
              solutions that balance creativity, functionality, and sustainability.
            </p>
          </motion.div>

          {/* Main Services */}
          <div className="space-y-20">
            {/* Hospitality Design */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
            >
              <div>
                <h2 className="text-4xl font-heading font-bold text-cyan mb-6">Hospitality Design</h2>
                <p className="text-white/80 leading-relaxed mb-6">
                  Create memorable hospitality experiences through architecture that delights guests and drives
                  business.
                </p>

                <h3 className="text-2xl font-heading font-bold text-aquamarine mb-4">What We Deliver</h3>
                <ul className="space-y-3 mb-6">
                  {[
                    "Comprehensive design documentation",
                    "3D visualizations and renderings",
                    "Technical drawings and specifications",
                    "Project coordination and supervision",
                    "Post-completion support",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-white/80">
                      <CheckCircle className="text-cyan flex-shrink-0 mt-1" size={20} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-cyan text-dark font-semibold rounded-lg hover:bg-aquamarine transition-all duration-300"
                >
                  Discuss Your Hospitality Design Project <ArrowRight size={20} />
                </Link>
              </div>

              <div className="bg-dark-700 border border-cyan/20 rounded-lg p-8">
                <h3 className="text-xl font-heading font-bold text-cyan mb-4">Our Process</h3>
                <div className="space-y-4">
                  {[
                    {
                      step: "1",
                      title: "Consultation",
                      description: "Understand your requirements, budget, and timeline",
                    },
                    {
                      step: "2",
                      title: "Concept Development",
                      description: "Create initial designs and options",
                    },
                    {
                      step: "3",
                      title: "Design Development",
                      description: "Refine selected concept with details",
                    },
                    {
                      step: "4",
                      title: "Documentation",
                      description: "Prepare construction drawings and specs",
                    },
                    {
                      step: "5",
                      title: "Execution Support",
                      description: "Coordinate with contractors and supervise",
                    },
                  ].map((item, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-cyan/20 text-cyan flex items-center justify-center font-bold flex-shrink-0">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                        <p className="text-white/70 text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Educational Spaces */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
            >
              <div className="order-2 lg:order-1 bg-dark-700 border border-aquamarine/20 rounded-lg p-8">
                <h3 className="text-xl font-heading font-bold text-aquamarine mb-4">Our Process</h3>
                <div className="space-y-4">
                  {[
                    {
                      step: "1",
                      title: "Consultation",
                      description: "Understand your requirements, budget, and timeline",
                    },
                    {
                      step: "2",
                      title: "Concept Development",
                      description: "Create initial designs and options",
                    },
                    {
                      step: "3",
                      title: "Design Development",
                      description: "Refine selected concept with details",
                    },
                    {
                      step: "4",
                      title: "Documentation",
                      description: "Prepare construction drawings and specs",
                    },
                    {
                      step: "5",
                      title: "Execution Support",
                      description: "Coordinate with contractors and supervise",
                    },
                  ].map((item, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-aquamarine/20 text-aquamarine flex items-center justify-center font-bold flex-shrink-0">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                        <p className="text-white/70 text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <h2 className="text-4xl font-heading font-bold text-aquamarine mb-6">Educational Spaces</h2>
                <p className="text-white/80 leading-relaxed mb-6">
                  Professional educational spaces services delivered with expertise, innovation, and attention to
                  detail that defines Meera Kapoor Design & Build.
                </p>

                <h3 className="text-2xl font-heading font-bold text-cyan mb-4">What We Deliver</h3>
                <ul className="space-y-3 mb-6">
                  {[
                    "Comprehensive design documentation",
                    "3D visualizations and renderings",
                    "Technical drawings and specifications",
                    "Project coordination and supervision",
                    "Post-completion support",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-white/80">
                      <CheckCircle className="text-aquamarine flex-shrink-0 mt-1" size={20} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-aquamarine text-dark font-semibold rounded-lg hover:bg-cyan transition-all duration-300"
                >
                  Discuss Your Educational Spaces Project <ArrowRight size={20} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-dark-800">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-cyan mb-4">Our Approach</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Users size={40} />,
                title: "Client-Centric Design",
                description:
                  "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
              },
              {
                icon: <Award size={40} />,
                title: "Technical Excellence",
                description:
                  "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
              },
              {
                icon: <Target size={40} />,
                title: "Collaborative Process",
                description:
                  "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
              },
              {
                icon: <Lightbulb size={40} />,
                title: "Quality Assurance",
                description:
                  "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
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
                <div className="text-cyan mb-4">{item.icon}</div>
                <h3 className="text-xl font-heading font-bold text-white mb-3">{item.title}</h3>
                <p className="text-white/70 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-dark">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-aquamarine mb-4">
              Project Statistics
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-5xl mx-auto">
            {[
              { number: "144+", label: "Total Projects" },
              { number: "57", label: "Residential" },
              { number: "43", label: "Commercial" },
              { number: "28", label: "Institutional" },
              { number: "306K+", label: "Total Area (sq.ft)" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-dark-700 border border-aquamarine/20 rounded-lg p-6"
              >
                <div className="text-3xl md:text-4xl font-heading font-bold text-cyan mb-2">{stat.number}</div>
                <div className="text-white/70 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-cyan/10 to-aquamarine/10">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Ready to Begin?</h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            Tell us about your project and let's explore how we can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 bg-cyan text-dark font-bold text-lg rounded-lg hover:bg-aquamarine transition-all duration-300 hover:scale-105 shadow-2xl shadow-cyan/30"
          >
            Get a Free Consultation <ArrowRight size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
}
