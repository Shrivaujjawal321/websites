"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Boxes } from "@/components/ui/background-boxes";
import { ArrowRight, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ServicesPage() {
  return (
    <div className="pt-16">
      {/* Hero Section with Background Boxes */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden bg-pewter-800">
        <div className="absolute inset-0 w-full h-full bg-pewter-800 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-30 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={cn("text-5xl md:text-6xl font-domine font-bold text-white mb-4")}
          >
            Comprehensive Architectural Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-pewter-100"
          >
            From concept to completion, we deliver excellence at every stage
          </motion.p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-lg text-pewter-700 leading-relaxed text-center"
          >
            At Neha Verma Architecture Studio, we offer a complete range of architectural services tailored to meet diverse project requirements. With 13 years of experience and 60+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
          </motion.p>
        </div>
      </section>

      {/* Landscape Architecture */}
      <section className="py-20 bg-pewter-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-domine font-bold text-pewter-800 mb-4">
                Landscape Architecture
              </h2>
              <p className="text-lg text-pewter-700 mb-6">
                Design outdoor spaces that harmonize with architecture and enhance the natural environment.
              </p>

              <div className="mb-8">
                <h3 className="text-xl font-domine font-semibold text-pewter-800 mb-4">
                  What We Deliver
                </h3>
                <ul className="space-y-2">
                  {[
                    "Comprehensive design documentation",
                    "3D visualizations and renderings",
                    "Technical drawings and specifications",
                    "Project coordination and supervision",
                    "Post-completion support"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-pewter-700">
                      <CheckCircle className="text-pewter-600 flex-shrink-0 mt-1" size={20} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-domine font-semibold text-pewter-800 mb-4">
                  Our Process
                </h3>
                <ol className="space-y-3">
                  {[
                    { title: "Consultation", desc: "Understand your requirements, budget, and timeline" },
                    { title: "Concept Development", desc: "Create initial designs and options" },
                    { title: "Design Development", desc: "Refine selected concept with details" },
                    { title: "Documentation", desc: "Prepare construction drawings and specs" },
                    { title: "Execution Support", desc: "Coordinate with contractors and supervise" }
                  ].map((step, index) => (
                    <li key={index} className="text-pewter-700">
                      <span className="font-semibold">{index + 1}. {step.title}:</span> {step.desc}
                    </li>
                  ))}
                </ol>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center text-pewter-700 font-semibold hover:text-pewter-900 transition-colors group"
              >
                Discuss Your Landscape Architecture Project
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-lg overflow-hidden shadow-lg"
            >
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop"
                alt="Landscape Architecture"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Educational Spaces */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-lg overflow-hidden shadow-lg order-2 lg:order-1"
            >
              <img
                src="https://images.unsplash.com/photo-1562440499-64c9a3f4efae?w=800&h=600&fit=crop"
                alt="Educational Spaces"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-4xl font-domine font-bold text-pewter-800 mb-4">
                Educational Spaces
              </h2>
              <p className="text-lg text-pewter-700 mb-6">
                Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Neha Verma Architecture Studio.
              </p>

              <div className="mb-8">
                <h3 className="text-xl font-domine font-semibold text-pewter-800 mb-4">
                  What We Deliver
                </h3>
                <ul className="space-y-2">
                  {[
                    "Comprehensive design documentation",
                    "3D visualizations and renderings",
                    "Technical drawings and specifications",
                    "Project coordination and supervision",
                    "Post-completion support"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-pewter-700">
                      <CheckCircle className="text-pewter-600 flex-shrink-0 mt-1" size={20} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-domine font-semibold text-pewter-800 mb-4">
                  Our Process
                </h3>
                <ol className="space-y-3">
                  {[
                    { title: "Consultation", desc: "Understand your requirements, budget, and timeline" },
                    { title: "Concept Development", desc: "Create initial designs and options" },
                    { title: "Design Development", desc: "Refine selected concept with details" },
                    { title: "Documentation", desc: "Prepare construction drawings and specs" },
                    { title: "Execution Support", desc: "Coordinate with contractors and supervise" }
                  ].map((step, index) => (
                    <li key={index} className="text-pewter-700">
                      <span className="font-semibold">{index + 1}. {step.title}:</span> {step.desc}
                    </li>
                  ))}
                </ol>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center text-pewter-700 font-semibold hover:text-pewter-900 transition-colors group"
              >
                Discuss Your Educational Spaces Project
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-pewter-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-domine font-bold text-pewter-800 text-center mb-12">
            Our Approach
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Client-Centric Design",
                description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you."
              },
              {
                title: "Technical Excellence",
                description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline."
              },
              {
                title: "Collaborative Process",
                description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle."
              },
              {
                title: "Quality Assurance",
                description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-sm"
              >
                <h3 className="font-domine text-xl font-bold text-pewter-800 mb-3">
                  {item.title}
                </h3>
                <p className="text-pewter-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-pewter-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-domine font-bold text-center mb-12">
            Project Statistics
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {[
              { label: "Total Projects", value: "60+" },
              { label: "Residential", value: "24" },
              { label: "Commercial", value: "18" },
              { label: "Institutional", value: "12" },
              { label: "Total Area", value: "234,870 sq.ft" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl font-domine font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-pewter-200">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-pewter-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-domine font-bold mb-4">
            Ready to Begin?
          </h2>
          <p className="text-xl text-pewter-100 mb-8">
            Tell us about your project and let's explore how we can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-white text-pewter-800 font-semibold rounded-md hover:bg-pewter-100 transition-colors group"
          >
            Get a Free Consultation
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
