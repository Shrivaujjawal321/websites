"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building, Users, Lightbulb, CheckCircle, ArrowRight } from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      title: 'Heritage Conservation',
      description: 'Preserve architectural heritage while adapting historic structures for contemporary use and relevance.',
      icon: Building,
      deliverables: [
        'Comprehensive design documentation',
        '3D visualizations and renderings',
        'Technical drawings and specifications',
        'Project coordination and supervision',
        'Post-completion support',
      ],
      process: [
        'Consultation: Understand your requirements, budget, and timeline',
        'Concept Development: Create initial designs and options',
        'Design Development: Refine selected concept with details',
        'Documentation: Prepare construction drawings and specs',
        'Execution Support: Coordinate with contractors and supervise',
      ],
      idealFor: 'Property owners of historic buildings and conservation bodies',
    },
    {
      title: 'Educational Spaces',
      description: 'Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Deepa Agarwal Construction Consultants.',
      icon: Users,
      deliverables: [
        'Comprehensive design documentation',
        '3D visualizations and renderings',
        'Technical drawings and specifications',
        'Project coordination and supervision',
        'Post-completion support',
      ],
      process: [
        'Consultation: Understand your requirements, budget, and timeline',
        'Concept Development: Create initial designs and options',
        'Design Development: Refine selected concept with details',
        'Documentation: Prepare construction drawings and specs',
        'Execution Support: Coordinate with contractors and supervise',
      ],
      idealFor: 'Clients seeking professional educational spaces solutions',
    },
    {
      title: 'Interior Architecture',
      description: 'Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Deepa Agarwal Construction Consultants.',
      icon: Lightbulb,
      deliverables: [
        'Comprehensive design documentation',
        '3D visualizations and renderings',
        'Technical drawings and specifications',
        'Project coordination and supervision',
        'Post-completion support',
      ],
      process: [
        'Consultation: Understand your requirements, budget, and timeline',
        'Concept Development: Create initial designs and options',
        'Design Development: Refine selected concept with details',
        'Documentation: Prepare construction drawings and specs',
        'Execution Support: Coordinate with contractors and supervise',
      ],
      idealFor: 'Clients wanting cohesive interior solutions for any space type',
    },
  ];

  const approaches = [
    {
      title: 'Client-Centric Design',
      description: 'Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.',
    },
    {
      title: 'Technical Excellence',
      description: 'Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.',
    },
    {
      title: 'Collaborative Process',
      description: 'We believe in transparent communication and collaborative decision-making throughout the project lifecycle.',
    },
    {
      title: 'Quality Assurance',
      description: 'Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.',
    },
  ];

  const stats = [
    { value: '62+', label: 'Total Projects' },
    { value: '24', label: 'Residential' },
    { value: '18', label: 'Commercial' },
    { value: '12', label: 'Institutional' },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-aubergine-900 to-aubergine-800 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-heading text-h1 font-bold mb-6">
              Comprehensive Architectural Services
            </h1>
            <p className="font-body text-h3 text-mauve-light">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-body text-body text-aubergine-800">
              At Deepa Agarwal Construction Consultants, we offer a complete range of architectural services tailored to meet diverse project requirements. With 12 years of experience and 62+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 bg-aubergine-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  {/* Service Info */}
                  <div className="p-8 lg:p-12">
                    <div className="bg-aubergine-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                      <service.icon size={32} className="text-aubergine-600" />
                    </div>
                    <h2 className="font-heading text-h2 font-bold text-aubergine-900 mb-4">
                      {service.title}
                    </h2>
                    <p className="font-body text-body text-aubergine-700 mb-6">
                      {service.description}
                    </p>

                    <h3 className="font-heading text-xl font-bold text-aubergine-900 mb-3">
                      What We Deliver
                    </h3>
                    <ul className="space-y-2 mb-6">
                      {service.deliverables.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 font-body text-aubergine-700">
                          <CheckCircle size={20} className="text-aubergine-600 flex-shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="font-body text-sm text-aubergine-600 italic mb-4">
                      <strong>Ideal For:</strong> {service.idealFor}
                    </p>

                    <Link href="/contact/">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-aubergine-600 hover:bg-aubergine-700 text-white px-6 py-3 rounded-full font-body font-medium inline-flex items-center gap-2 transition-colors"
                      >
                        Discuss Your {service.title} Project
                        <ArrowRight size={18} />
                      </motion.button>
                    </Link>
                  </div>

                  {/* Process */}
                  <div className="bg-aubergine-900 text-white p-8 lg:p-12">
                    <h3 className="font-heading text-2xl font-bold mb-6">Our Process</h3>
                    <div className="space-y-4">
                      {service.process.map((step, i) => (
                        <div key={i} className="flex gap-4">
                          <div className="bg-aubergine-600 text-white font-heading font-bold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
                            {i + 1}
                          </div>
                          <p className="font-body text-mauve pt-1">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-h1 font-bold text-aubergine-900 mb-4">
              Our Approach
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {approaches.map((approach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-aubergine-50 p-8 rounded-lg"
              >
                <h3 className="font-heading text-xl font-bold text-aubergine-900 mb-3">
                  {approach.title}
                </h3>
                <p className="font-body text-aubergine-700">{approach.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-aubergine-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-h1 font-bold mb-4">Project Statistics</h2>
            <p className="font-body text-h3 text-mauve-light">115,474 sq.ft of completed excellence</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-heading text-h1 font-bold text-aubergine-400 mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-mauve">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-aubergine-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-h1 font-bold text-aubergine-900 mb-4">
              Ready to Begin?
            </h2>
            <p className="font-body text-h3 text-aubergine-700 mb-8">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link href="/contact/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-aubergine-600 hover:bg-aubergine-700 text-white px-10 py-4 rounded-full font-body font-bold text-lg transition-colors"
              >
                Get a Free Consultation
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default ServicesPage;
