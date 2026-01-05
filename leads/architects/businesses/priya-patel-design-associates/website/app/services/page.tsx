"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CanvasRevealEffect } from '@/components/ui/canvas-reveal-effect';
import { Building2, Home, Hotel, Landmark, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const ServicesPage = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-frenchrose-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-gray-900 mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-body">
              Comprehensive Architectural Services from Concept to Completion
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services with Canvas Reveal */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
            <ServiceDetailCard
              icon={<Building2 className="w-16 h-16" />}
              title="Urban Planning"
              description="Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth."
              colors={[[246, 74, 138], [250, 138, 180]]}
              deliverables={[
                'Comprehensive design documentation',
                '3D visualizations and renderings',
                'Technical drawings and specifications',
                'Project coordination and supervision',
                'Post-completion support'
              ]}
              process={[
                'Consultation: Understand your requirements, budget, and timeline',
                'Concept Development: Create initial designs and options',
                'Design Development: Refine selected concept with details',
                'Documentation: Prepare construction drawings and specs',
                'Execution Support: Coordinate with contractors and supervise'
              ]}
              idealFor="Government bodies, developers, and communities"
            />

            <ServiceDetailCard
              icon={<Home className="w-16 h-16" />}
              title="Residential Design"
              description="Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs."
              colors={[[196, 48, 106], [246, 74, 138]]}
              deliverables={[
                'Comprehensive design documentation',
                '3D visualizations and renderings',
                'Technical drawings and specifications',
                'Project coordination and supervision',
                'Post-completion support'
              ]}
              process={[
                'Consultation: Understand your requirements, budget, and timeline',
                'Concept Development: Create initial designs and options',
                'Design Development: Refine selected concept with details',
                'Documentation: Prepare construction drawings and specs',
                'Execution Support: Coordinate with contractors and supervise'
              ]}
              idealFor="Homeowners, developers, and investors looking for bespoke living spaces"
            />

            <ServiceDetailCard
              icon={<Hotel className="w-16 h-16" />}
              title="Hospitality Design"
              description="Create memorable hospitality experiences through architecture that delights guests and drives business."
              colors={[[250, 138, 180], [253, 227, 235]]}
              deliverables={[
                'Comprehensive design documentation',
                '3D visualizations and renderings',
                'Technical drawings and specifications',
                'Project coordination and supervision',
                'Post-completion support'
              ]}
              process={[
                'Consultation: Understand your requirements, budget, and timeline',
                'Concept Development: Create initial designs and options',
                'Design Development: Refine selected concept with details',
                'Documentation: Prepare construction drawings and specs',
                'Execution Support: Coordinate with contractors and supervise'
              ]}
              idealFor="Clients seeking professional hospitality design solutions"
            />

            <ServiceDetailCard
              icon={<Landmark className="w-16 h-16" />}
              title="Heritage Conservation"
              description="Preserve architectural heritage while adapting historic structures for contemporary use and relevance."
              colors={[[246, 74, 138], [196, 48, 106]]}
              deliverables={[
                'Comprehensive design documentation',
                '3D visualizations and renderings',
                'Technical drawings and specifications',
                'Project coordination and supervision',
                'Post-completion support'
              ]}
              process={[
                'Consultation: Understand your requirements, budget, and timeline',
                'Concept Development: Create initial designs and options',
                'Design Development: Refine selected concept with details',
                'Documentation: Prepare construction drawings and specs',
                'Execution Support: Coordinate with contractors and supervise'
              ]}
              idealFor="Property owners of historic buildings and conservation bodies"
            />
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">
              Our Approach
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-body">
              How we deliver exceptional architectural solutions
            </p>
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
      <section className="py-20 bg-frenchrose-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Project Portfolio
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            <StatCard number="45+" label="Total Projects" />
            <StatCard number="18" label="Residential" />
            <StatCard number="13" label="Commercial" />
            <StatCard number="9" label="Institutional" />
            <StatCard number="245,325" label="Total Sq.Ft" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl font-heading font-bold text-gray-900 mb-6">
              Ready to Begin?
            </h2>
            <p className="text-xl text-gray-600 font-body mb-8">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-frenchrose-600 hover:bg-frenchrose-700 text-white rounded-full font-body font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Get a Free Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

const ServiceDetailCard = ({ icon, title, description, colors, deliverables, process, idealFor }: any) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden"
    >
      {/* Header with Canvas Reveal */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative h-64 overflow-hidden cursor-pointer"
      >
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0"
            >
              <CanvasRevealEffect
                animationSpeed={3}
                containerClassName="bg-transparent"
                colors={colors}
                dotSize={2}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative z-10 h-full flex flex-col items-center justify-center p-8 text-center">
          <div className="mb-4 text-frenchrose-600 group-hover:text-white transition-colors">
            {icon}
          </div>
          <h3 className="text-3xl font-heading font-bold text-gray-900 group-hover:text-white mb-3 transition-colors">
            {title}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        <p className="text-gray-600 font-body mb-6 text-lg">{description}</p>

        <div className="mb-6">
          <h4 className="text-xl font-heading font-bold text-gray-900 mb-3">What We Deliver</h4>
          <ul className="space-y-2">
            {deliverables.map((item: string, idx: number) => (
              <li key={idx} className="flex items-start">
                <CheckCircle className="w-5 h-5 text-frenchrose-600 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-600 font-body">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="text-xl font-heading font-bold text-gray-900 mb-3">Our Process</h4>
          <ol className="space-y-2">
            {process.map((item: string, idx: number) => (
              <li key={idx} className="flex items-start">
                <span className="text-frenchrose-600 font-bold mr-2">{idx + 1}.</span>
                <span className="text-gray-600 font-body">{item}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="bg-frenchrose-50 p-4 rounded-lg">
          <h4 className="text-lg font-heading font-bold text-gray-900 mb-2">Ideal For</h4>
          <p className="text-gray-700 font-body">{idealFor}</p>
        </div>
      </div>
    </motion.div>
  );
};

const ApproachCard = ({ title, description }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="p-8 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
  >
    <h3 className="text-2xl font-heading font-bold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 font-body">{description}</p>
  </motion.div>
);

const StatCard = ({ number, label }: any) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="text-center"
  >
    <div className="text-4xl md:text-5xl font-heading font-bold mb-2">{number}</div>
    <div className="text-lg font-body opacity-90">{label}</div>
  </motion.div>
);

export default ServicesPage;
