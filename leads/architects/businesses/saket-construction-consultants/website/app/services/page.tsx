"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Leaf, TreePine, LandPlot } from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-moonstone text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Comprehensive Architectural Services
            </h1>
            <p className="text-xl md:text-2xl text-moonstone-light max-w-3xl mx-auto">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-lg text-neutral-700 leading-relaxed"
          >
            At Saket Construction Consultants, we offer a complete range of architectural
            services tailored to meet diverse project requirements. With 11 years of experience
            and 126+ successful projects, our team delivers solutions that balance creativity,
            functionality, and sustainability.
          </motion.p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Sustainable Architecture */}
          <ServiceSection
            icon={<Leaf className="w-16 h-16" />}
            title="Sustainable Architecture"
            description="Build responsibly with green design principles that reduce environmental impact while maximizing efficiency."
            idealFor="Organizations committed to environmental responsibility"
            color="moonstone-primary"
          />

          {/* Landscape Architecture */}
          <ServiceSection
            icon={<TreePine className="w-16 h-16" />}
            title="Landscape Architecture"
            description="Design outdoor spaces that harmonize with architecture and enhance the natural environment."
            idealFor="Clients seeking professional landscape architecture solutions"
            color="moonstone-dark"
            reverse
          />

          {/* Heritage Conservation */}
          <ServiceSection
            icon={<LandPlot className="w-16 h-16" />}
            title="Heritage Conservation"
            description="Preserve architectural heritage while adapting historic structures for contemporary use and relevance."
            idealFor="Property owners of historic buildings and conservation bodies"
            color="moonstone-light"
          />
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
              Our Approach
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ApproachCard
              title="Client-Centric Design"
              description="Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you."
            />
            <ApproachCard
              title="Technical Excellence"
              description="Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline."
            />
            <ApproachCard
              title="Collaborative Process"
              description="We believe in transparent communication and collaborative decision-making throughout the project lifecycle."
            />
            <ApproachCard
              title="Quality Assurance"
              description="Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations."
            />
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            Project Statistics
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            <StatCard number="126+" label="Total Projects" />
            <StatCard number="50" label="Residential" />
            <StatCard number="37" label="Commercial" />
            <StatCard number="25" label="Institutional" />
            <StatCard number="334,917" label="Total Sq.ft" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-moonstone-light text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Begin?</h2>
            <p className="text-xl mb-8">
              Tell us about your project and let's explore how we can help bring your vision to
              life.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white text-moonstone-primary hover:bg-neutral-100 rounded-full font-semibold text-lg transition duration-200 inline-flex items-center gap-2"
              >
                Get a Free Consultation
                <ArrowRight size={24} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ServiceSection({
  icon,
  title,
  description,
  idealFor,
  color,
  reverse = false,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  idealFor: string;
  color: string;
  reverse?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`mb-20 ${reverse ? "bg-neutral-100" : "bg-white"} rounded-2xl p-8 md:p-12`}
    >
      <div className={`flex flex-col ${reverse ? "md:flex-row-reverse" : "md:flex-row"} gap-8 items-center`}>
        <div className={`text-${color} flex-shrink-0`}>{icon}</div>
        <div className="flex-1">
          <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">{title}</h3>
          <p className="text-lg text-neutral-700 mb-6">{description}</p>

          <div className="space-y-4 mb-6">
            <h4 className="font-bold text-xl text-neutral-900">What We Deliver</h4>
            <ul className="space-y-2">
              <ListItem text="Comprehensive design documentation" />
              <ListItem text="3D visualizations and renderings" />
              <ListItem text="Technical drawings and specifications" />
              <ListItem text="Project coordination and supervision" />
              <ListItem text="Post-completion support" />
            </ul>
          </div>

          <div className="space-y-4 mb-6">
            <h4 className="font-bold text-xl text-neutral-900">Our Process</h4>
            <ol className="space-y-2 list-decimal list-inside text-neutral-700">
              <li>
                <strong>Consultation:</strong> Understand your requirements, budget, and timeline
              </li>
              <li>
                <strong>Concept Development:</strong> Create initial designs and options
              </li>
              <li>
                <strong>Design Development:</strong> Refine selected concept with details
              </li>
              <li>
                <strong>Documentation:</strong> Prepare construction drawings and specs
              </li>
              <li>
                <strong>Execution Support:</strong> Coordinate with contractors and supervise
              </li>
            </ol>
          </div>

          <div className={`bg-${color}/10 p-4 rounded-lg`}>
            <p className="text-sm font-semibold text-neutral-900 mb-1">Ideal For</p>
            <p className="text-neutral-700">{idealFor}</p>
          </div>

          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`mt-6 px-6 py-3 bg-${color} text-white rounded-full font-semibold inline-flex items-center gap-2 hover:opacity-90 transition`}
            >
              Discuss Your {title} Project
              <ArrowRight size={20} />
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

function ApproachCard({ title, description }: { title: string; description: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="bg-neutral-100 p-6 rounded-xl"
    >
      <h3 className="text-xl font-bold text-neutral-900 mb-3">{title}</h3>
      <p className="text-neutral-700">{description}</p>
    </motion.div>
  );
}

function ListItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2">
      <CheckCircle2 className="w-5 h-5 text-moonstone-primary flex-shrink-0 mt-0.5" />
      <span className="text-neutral-700">{text}</span>
    </li>
  );
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-bold text-moonstone-light mb-2">{number}</div>
      <div className="text-neutral-300">{label}</div>
    </motion.div>
  );
}
