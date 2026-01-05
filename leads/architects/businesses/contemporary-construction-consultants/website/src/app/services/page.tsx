'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import AnimatedGrid from '@/components/ui/AnimatedGrid';
import CanvasReveal from '@/components/ui/CanvasReveal';

export default function ServicesPage() {
  const services = [
    {
      title: 'Residential Design',
      description:
        'Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.',
      icon: '🏡',
      features: [
        'Comprehensive design documentation',
        '3D visualizations and renderings',
        'Technical drawings and specifications',
        'Project coordination and supervision',
        'Post-completion support',
      ],
      idealFor: 'Homeowners, developers, and investors looking for bespoke living spaces',
    },
    {
      title: 'Educational Spaces',
      description:
        'Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Contemporary Construction Consultants.',
      icon: '🎓',
      features: [
        'Comprehensive design documentation',
        '3D visualizations and renderings',
        'Technical drawings and specifications',
        'Project coordination and supervision',
        'Post-completion support',
      ],
      idealFor: 'Clients seeking professional educational spaces solutions',
    },
    {
      title: 'Landscape Architecture',
      description:
        'Design outdoor spaces that harmonize with architecture and enhance the natural environment.',
      icon: '🌳',
      features: [
        'Comprehensive design documentation',
        '3D visualizations and renderings',
        'Technical drawings and specifications',
        'Project coordination and supervision',
        'Post-completion support',
      ],
      idealFor: 'Clients seeking professional landscape architecture solutions',
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Consultation',
      description: 'Understand your requirements, budget, and timeline',
    },
    {
      step: '02',
      title: 'Concept Development',
      description: 'Create initial designs and options',
    },
    {
      step: '03',
      title: 'Design Development',
      description: 'Refine selected concept with details',
    },
    {
      step: '04',
      title: 'Documentation',
      description: 'Prepare construction drawings and specs',
    },
    {
      step: '05',
      title: 'Execution Support',
      description: 'Coordinate with contractors and supervise',
    },
  ];

  const approach = [
    {
      title: 'Client-Centric Design',
      description:
        'Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.',
      icon: '👥',
    },
    {
      title: 'Technical Excellence',
      description:
        'Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.',
      icon: '⚙️',
    },
    {
      title: 'Collaborative Process',
      description:
        'We believe in transparent communication and collaborative decision-making throughout the project lifecycle.',
      icon: '🤝',
    },
    {
      title: 'Quality Assurance',
      description:
        'Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.',
      icon: '✓',
    },
  ];

  const stats = [
    { label: 'Total Projects', value: '39+' },
    { label: 'Residential', value: '15' },
    { label: 'Commercial', value: '11' },
    { label: 'Institutional', value: '7' },
  ];

  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <AnimatedGrid className="opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-900 to-primary/10" />
        <div className="absolute inset-0 noise-texture" />

        <div className="relative z-10 container mx-auto px-6 lg:px-12 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block mb-6 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary font-body text-sm tracking-wider uppercase"
            >
              Our Services
            </motion.span>

            <h1 className="font-heading text-6xl md:text-7xl lg:text-8xl mb-6">
              Comprehensive
              <span className="block gradient-text">Architectural Services</span>
            </h1>

            <p className="text-xl md:text-2xl text-white/70 font-body">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section relative">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <p className="text-lg text-white/70 font-body leading-relaxed">
              At Contemporary Construction Consultants, we offer a complete range of architectural
              services tailored to meet diverse project requirements. With 13 years of experience
              and 39+ successful projects, our team delivers solutions that balance creativity,
              functionality, and sustainability.
            </p>
          </motion.div>

          <div className="space-y-16">
            {services.map((service, index) => (
              <CanvasReveal
                key={service.title}
                revealFrom={index % 2 === 0 ? 'left' : 'right'}
              >
                <Card gradient className="overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="p-10">
                      <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary to-electric-cyan flex items-center justify-center text-5xl mb-6">
                        {service.icon}
                      </div>
                      <h2 className="font-heading text-4xl mb-4">{service.title}</h2>
                      <p className="text-white/70 font-body leading-relaxed mb-8">
                        {service.description}
                      </p>

                      <div className="mb-6">
                        <h3 className="font-heading text-2xl mb-4">What We Deliver</h3>
                        <ul className="space-y-3">
                          {service.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start text-white/70 font-body"
                            >
                              <span className="text-primary mr-3 mt-1">✓</span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 bg-dark-900/50 border border-primary/20 rounded-lg mb-6">
                        <p className="text-sm text-white/60 font-body mb-1">Ideal For</p>
                        <p className="text-white/80 font-body">{service.idealFor}</p>
                      </div>

                      <Button href="/contact/">Discuss Your {service.title} Project</Button>
                    </div>

                    <div className="relative h-[500px] lg:h-auto">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-electric-cyan/20" />
                      <img
                        src={`/images/service-${index + 1}.jpg`}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </Card>
              </CanvasReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section relative overflow-hidden">
        <AnimatedGrid className="opacity-20" gridSize={60} />

        <div className="container relative z-10">
          <div className="section-header">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-heading text-5xl md:text-6xl mb-4"
            >
              Our Process
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-white/70 font-body"
            >
              A proven methodology for exceptional results
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card gradient className="h-full p-6 text-center">
                  <div className="text-6xl font-heading gradient-text mb-4">{step.step}</div>
                  <h3 className="font-heading text-xl mb-3">{step.title}</h3>
                  <p className="text-white/60 font-body text-sm">{step.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="section relative">
        <div className="container">
          <div className="section-header">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-heading text-5xl md:text-6xl mb-4"
            >
              Our Approach
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {approach.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card gradient className="h-full p-8">
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="font-heading text-3xl mb-4">{item.title}</h3>
                  <p className="text-white/70 font-body leading-relaxed">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5" />

        <div className="container relative z-10">
          <div className="section-header">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-heading text-5xl md:text-6xl mb-4"
            >
              Project Statistics
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-white/70 font-body"
            >
              Total area: 50,847 sq.ft
            </motion.p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card gradient className="text-center p-8">
                  <div className="text-5xl font-heading gradient-text mb-2">{stat.value}</div>
                  <div className="text-white/60 font-body">{stat.label}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section relative overflow-hidden">
        <AnimatedGrid className="opacity-30" />

        <div className="container relative z-10">
          <CanvasReveal revealFrom="bottom">
            <Card
              gradient
              hover={false}
              className="max-w-4xl mx-auto text-center p-12 md:p-16"
            >
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-heading text-4xl md:text-5xl mb-6"
              >
                Ready to Begin?
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-lg text-white/70 font-body mb-8 max-w-2xl mx-auto"
              >
                Tell us about your project and let's explore how we can help bring your vision to
                life.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Button href="/contact/" size="lg">
                  Get a Free Consultation
                </Button>
              </motion.div>
            </Card>
          </CanvasReveal>
        </div>
      </section>
    </div>
  );
}
