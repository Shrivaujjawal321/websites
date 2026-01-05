'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import AnimatedGrid from '@/components/ui/AnimatedGrid';
import CanvasReveal from '@/components/ui/CanvasReveal';

export default function HomePage() {
  const stats = [
    { value: '13+', label: 'Years Experience' },
    { value: '39+', label: 'Projects Completed' },
    { value: '2', label: 'Awards Won' },
    { value: '6', label: 'Team Members' },
  ];

  const services = [
    {
      title: 'Residential Design',
      description:
        'Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.',
    },
    {
      title: 'Educational Spaces',
      description:
        'Professional educational spaces services delivered with expertise and attention to detail.',
    },
    {
      title: 'Landscape Architecture',
      description:
        'Design outdoor spaces that harmonize with architecture and enhance the natural environment.',
    },
  ];

  const projects = [
    {
      title: 'Modern Villa',
      category: 'Residential',
      location: 'Chanakyapuri',
      image: '/images/project-1.jpg',
    },
    {
      title: 'Educational Campus',
      category: 'Institutional',
      location: 'Delhi NCR',
      image: '/images/project-2.jpg',
    },
    {
      title: 'Garden Residence',
      category: 'Landscape',
      location: 'Chanakyapuri',
      image: '/images/project-3.jpg',
    },
    {
      title: 'Urban Living',
      category: 'Residential',
      location: 'Delhi NCR',
      image: '/images/project-4.jpg',
    },
  ];

  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Grid Background */}
        <AnimatedGrid className="opacity-40" />

        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-900 to-primary/10" />

        {/* Noise Texture */}
        <div className="absolute inset-0 noise-texture" />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 lg:px-12 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-5xl mx-auto text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block mb-6 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full"
            >
              <span className="text-primary font-body text-sm tracking-wider uppercase">
                13+ Years of Excellence
              </span>
            </motion.div>

            <h1 className="font-heading text-6xl md:text-7xl lg:text-8xl mb-6 leading-tight">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="block"
              >
                Contemporary
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="block gradient-text"
              >
                Construction
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="block"
              >
                Consultants
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-xl md:text-2xl text-white/70 mb-8 max-w-3xl mx-auto font-body"
            >
              Spaces That Tell Stories
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-base md:text-lg text-white/60 mb-12 max-w-2xl mx-auto font-body leading-relaxed"
            >
              With 13 years of architectural excellence in Chanakyapuri, we transform visions into
              iconic structures. Specializing in Residential Design, Educational Spaces, and
              Landscape Architecture.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button href="/contact/" size="lg">
                Start Your Project
              </Button>
              <Button href="/portfolio/" variant="outline" size="lg">
                View Portfolio
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-20"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                className="text-center p-6 rounded-xl bg-dark-800/50 border border-primary/20 backdrop-blur-sm"
              >
                <div className="text-4xl md:text-5xl font-heading gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-white/60 font-body">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 bg-primary rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Featured Projects Section */}
      <section className="section relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

        <div className="container relative z-10">
          <div className="section-header">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-heading text-5xl md:text-6xl mb-4"
            >
              Our Latest Work
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-white/70 font-body"
            >
              Explore our recent projects showcasing innovation and excellence
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <CanvasReveal
                key={project.title}
                revealFrom={index % 2 === 0 ? 'left' : 'right'}
              >
                <Card className="group cursor-pointer">
                  <div className="relative h-80 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-electric-cyan/20" />
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <span className="inline-block px-3 py-1 bg-primary/80 rounded-full text-xs font-body mb-3">
                        {project.category}
                      </span>
                      <h3 className="font-heading text-3xl mb-2">{project.title}</h3>
                      <p className="text-white/60 font-body flex items-center">
                        <span className="mr-2">📍</span>
                        {project.location}
                      </p>
                    </div>
                  </div>
                </Card>
              </CanvasReveal>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-12"
          >
            <Button href="/portfolio/" variant="outline" size="lg">
              View All Projects
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section relative overflow-hidden">
        <AnimatedGrid className="opacity-20" gridSize={60} pulseSpeed={2} />

        <div className="container relative z-10">
          <div className="section-header">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-heading text-5xl md:text-6xl mb-4"
            >
              What We Do
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-white/70 font-body"
            >
              Comprehensive architectural services tailored to your needs
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card gradient className="h-full p-8">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-electric-cyan flex items-center justify-center mb-6">
                    <span className="text-3xl">✨</span>
                  </div>
                  <h3 className="font-heading text-3xl mb-4">{service.title}</h3>
                  <p className="text-white/70 font-body leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <a
                    href="/services/"
                    className="inline-flex items-center text-primary hover:text-electric-cyan font-body font-semibold transition-colors group"
                  >
                    Learn More
                    <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                  </a>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Button href="/services/" variant="primary" size="lg">
              Explore All Services
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section relative">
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
              Why Choose Us?
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: '13+ Years Experience',
                description:
                  'Proven track record with 39+ successful projects across Chanakyapuri and beyond.',
              },
              {
                title: 'Award-Winning Design',
                description:
                  'Recognized with 2 industry awards for design excellence and innovation.',
              },
              {
                title: 'Expert Team',
                description:
                  '6 dedicated professionals including 5 licensed architects working on your project.',
              },
              {
                title: 'Client-Centric Approach',
                description: 'Human-centric design focused on user experience.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-electric-cyan mx-auto mb-6 flex items-center justify-center">
                  <span className="text-4xl">✓</span>
                </div>
                <h3 className="font-heading text-2xl mb-3">{item.title}</h3>
                <p className="text-white/70 font-body">{item.description}</p>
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
                className="font-heading text-4xl md:text-5xl lg:text-6xl mb-6"
              >
                Ready to Start Your Project?
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-lg md:text-xl text-white/70 font-body mb-8 max-w-2xl mx-auto"
              >
                Let's discuss your vision and bring it to life with exceptional architecture.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Button href="/contact/" size="lg">
                  Schedule a Consultation
                </Button>
              </motion.div>
            </Card>
          </CanvasReveal>
        </div>
      </section>
    </div>
  );
}
