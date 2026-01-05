"use client";

import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import { ArrowRight, Building2, Leaf, Home, Landmark } from "lucide-react";
import Link from "next/link";

export default function Services() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section with Vortex */}
      <section className="relative h-[600px] overflow-hidden">
        <Vortex
          backgroundColor="rgb(0, 128, 128)"
          baseHue={180}
          particleCount={500}
          rangeY={800}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Comprehensive Architectural Services
            </h1>
            <p className="text-xl md:text-2xl text-light-teal max-w-3xl mx-auto">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </Vortex>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              At Hauz Khas Design & Build, we offer a complete range of architectural services tailored to meet diverse project requirements. With 15 years of experience and 115+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Individual Services */}
      <ServiceSection
        icon={Building2}
        title="Urban Planning"
        description="Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth."
        idealFor="Government bodies, developers, and communities"
        bg="bg-light-teal"
      />

      <ServiceSection
        icon={Leaf}
        title="Sustainable Architecture"
        description="Build responsibly with green design principles that reduce environmental impact while maximizing efficiency."
        idealFor="Organizations committed to environmental responsibility"
        bg="bg-white"
      />

      <ServiceSection
        icon={Home}
        title="Residential Design"
        description="Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs."
        idealFor="Homeowners, developers, and investors looking for bespoke living spaces"
        bg="bg-light-teal"
      />

      <ServiceSection
        icon={Landmark}
        title="Heritage Conservation"
        description="Preserve architectural heritage while adapting historic structures for contemporary use and relevance."
        idealFor="Property owners of historic buildings and conservation bodies"
        bg="bg-white"
      />

      {/* Our Approach */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Approach</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Client-Centric Design",
                description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
              },
              {
                title: "Technical Excellence",
                description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
              },
              {
                title: "Collaborative Process",
                description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
              },
              {
                title: "Quality Assurance",
                description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
              },
            ].map((approach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-8 bg-white/10 backdrop-blur-sm rounded-lg"
              >
                <h3 className="text-2xl font-bold mb-4">{approach.title}</h3>
                <p className="text-light-teal">{approach.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-dark-cyan text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Project Statistics
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {[
              { label: "Total Projects", value: "115+" },
              { label: "Residential", value: "46" },
              { label: "Commercial", value: "34" },
              { label: "Institutional", value: "23" },
              { label: "Total Area", value: "124,744 sq.ft" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg"
              >
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-light-teal">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-light-teal">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Ready to Begin?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Tell us about your project and let&apos;s explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-dark-cyan transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Get a Free Consultation <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ServiceSection({
  icon: Icon,
  title,
  description,
  idealFor,
  bg,
}: {
  icon: any;
  title: string;
  description: string;
  idealFor: string;
  bg: string;
}) {
  return (
    <section className={`py-20 ${bg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Icon className="w-16 h-16 text-primary mb-6" />
            <h2 className="text-4xl font-bold text-gray-900 mb-6">{title}</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              {description}
            </p>
            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                What We Deliver
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Comprehensive design documentation
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  3D visualizations and renderings
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Technical drawings and specifications
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Project coordination and supervision
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Post-completion support
                </li>
              </ul>
            </div>
            <div className="p-6 bg-primary/10 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-2">Ideal For:</h4>
              <p className="text-gray-700">{idealFor}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Our Process
              </h3>
              <div className="space-y-6">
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
                ].map((process, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                      {process.step}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">
                        {process.title}
                      </h4>
                      <p className="text-gray-600 text-sm">{process.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all duration-300"
                >
                  Discuss Your {title} Project <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
