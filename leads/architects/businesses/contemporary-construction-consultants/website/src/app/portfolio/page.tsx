'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';
import AnimatedGrid from '@/components/ui/AnimatedGrid';
import CanvasReveal from '@/components/ui/CanvasReveal';
import Button from '@/components/ui/Button';

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = ['All', 'Residential', 'Commercial', 'Institutional', 'Landscape'];

  const projects = [
    {
      title: 'Modern Villa Residence',
      category: 'Residential',
      location: 'Chanakyapuri, Delhi NCR',
      year: '2023',
      area: '4,500 sq.ft',
      image: '/images/project-1.jpg',
      description: 'Contemporary living space with sustainable design elements',
    },
    {
      title: 'Educational Campus',
      category: 'Institutional',
      location: 'Delhi NCR',
      year: '2022',
      area: '12,000 sq.ft',
      image: '/images/project-2.jpg',
      description: 'Modern educational facility designed for optimal learning',
    },
    {
      title: 'Garden Residence',
      category: 'Landscape',
      location: 'Chanakyapuri',
      year: '2023',
      area: '6,000 sq.ft',
      image: '/images/project-3.jpg',
      description: 'Harmonious integration of architecture and nature',
    },
    {
      title: 'Urban Living Complex',
      category: 'Residential',
      location: 'Delhi NCR',
      year: '2022',
      area: '8,500 sq.ft',
      image: '/images/project-4.jpg',
      description: 'Multi-family residential complex with modern amenities',
    },
    {
      title: 'Corporate Office',
      category: 'Commercial',
      location: 'Chanakyapuri',
      year: '2021',
      area: '5,200 sq.ft',
      image: '/images/project-5.jpg',
      description: 'Functional workspace with innovative design solutions',
    },
    {
      title: 'Heritage Restoration',
      category: 'Residential',
      location: 'Delhi NCR',
      year: '2021',
      area: '3,800 sq.ft',
      image: '/images/project-6.jpg',
      description: 'Sensitive restoration preserving historical character',
    },
    {
      title: 'Retail Complex',
      category: 'Commercial',
      location: 'Chanakyapuri',
      year: '2022',
      area: '7,500 sq.ft',
      image: '/images/project-7.jpg',
      description: 'Contemporary retail space with efficient circulation',
    },
    {
      title: 'School Extension',
      category: 'Institutional',
      location: 'Delhi NCR',
      year: '2023',
      area: '10,000 sq.ft',
      image: '/images/project-8.jpg',
      description: 'Expansion project enhancing educational facilities',
    },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter(
          (project) => project.category.toLowerCase() === activeFilter.toLowerCase()
        );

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
              Our Portfolio
            </motion.span>

            <h1 className="font-heading text-6xl md:text-7xl lg:text-8xl mb-6">
              Featured
              <span className="block gradient-text">Projects</span>
            </h1>

            <p className="text-xl md:text-2xl text-white/70 font-body">
              Showcasing 13 years of architectural excellence
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-3 gap-6 max-w-3xl mx-auto mt-16"
          >
            {[
              { value: '39+', label: 'Projects' },
              { value: '50,847', label: 'Sq.Ft' },
              { value: '13', label: 'Years' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="text-center p-6 rounded-xl bg-dark-800/50 border border-primary/20 backdrop-blur-sm"
              >
                <div className="text-3xl md:text-4xl font-heading gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-white/60 font-body">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 relative">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter.toLowerCase())}
                className={`px-6 py-3 rounded-lg font-body font-semibold transition-all duration-300 ${
                  activeFilter === filter.toLowerCase()
                    ? 'bg-primary text-white shadow-lg shadow-primary/30'
                    : 'bg-dark-800 text-white/60 hover:text-white hover:bg-dark-700 border border-dark-700'
                }`}
              >
                {filter}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section relative">
        <div className="container">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card className="group cursor-pointer h-full">
                  <div className="relative h-80 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-electric-cyan/20 z-10" />
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-transparent z-20" />

                    <div className="absolute top-4 right-4 z-30">
                      <span className="px-3 py-1 bg-primary/80 backdrop-blur-sm rounded-full text-xs font-body">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-heading text-2xl mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-white/60 font-body text-sm mb-4">{project.description}</p>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center text-white/50 font-body">
                        <span className="mr-2">📍</span>
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center justify-between text-white/50 font-body">
                        <div className="flex items-center">
                          <span className="mr-2">📏</span>
                          <span>{project.area}</span>
                        </div>
                        <div className="flex items-center">
                          <span className="mr-2">📅</span>
                          <span>{project.year}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-white/60 font-body text-lg">
                No projects found in this category.
              </p>
            </motion.div>
          )}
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
                Let's Create Your Next Project
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-lg text-white/70 font-body mb-8 max-w-2xl mx-auto"
              >
                Ready to bring your vision to life? Let's discuss how we can help create something
                extraordinary.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Button href="/contact/" size="lg">
                  Start Your Project
                </Button>
              </motion.div>
            </Card>
          </CanvasReveal>
        </div>
      </section>
    </div>
  );
}
