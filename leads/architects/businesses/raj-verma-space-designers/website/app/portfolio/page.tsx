"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Home, Store, Landmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Commercial', 'Residential', 'Heritage', 'Urban'];

  const projects = [
    {
      title: "Modern Corporate Headquarters",
      category: "Commercial",
      description: "A state-of-the-art office complex featuring sustainable design and innovative workspace solutions.",
      year: "2024",
      location: "Delhi NCR"
    },
    {
      title: "Luxury Villa Residence",
      category: "Residential",
      description: "Contemporary family home blending traditional elements with modern amenities.",
      year: "2024",
      location: "Paschim Vihar"
    },
    {
      title: "Heritage Building Restoration",
      category: "Heritage",
      description: "Careful restoration of a historic structure preserving its architectural legacy.",
      year: "2023",
      location: "Old Delhi"
    },
    {
      title: "Retail Complex",
      category: "Commercial",
      description: "Multi-level shopping center with integrated entertainment facilities.",
      year: "2024",
      location: "Gurugram"
    },
    {
      title: "Urban Plaza Development",
      category: "Urban",
      description: "Public space redesign creating a vibrant community gathering area.",
      year: "2023",
      location: "Delhi"
    },
    {
      title: "Eco-Friendly Office",
      category: "Commercial",
      description: "Green building featuring renewable energy and sustainable materials.",
      year: "2024",
      location: "Noida"
    },
    {
      title: "Residential Tower",
      category: "Residential",
      description: "High-rise residential complex with luxury amenities and smart home features.",
      year: "2023",
      location: "Delhi NCR"
    },
    {
      title: "Cultural Center",
      category: "Heritage",
      description: "Adaptive reuse project transforming heritage building into cultural hub.",
      year: "2023",
      location: "Connaught Place"
    },
    {
      title: "Smart City Hub",
      category: "Urban",
      description: "Integrated urban development with smart infrastructure and technology.",
      year: "2024",
      location: "Delhi"
    },
  ];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Commercial':
        return Store;
      case 'Residential':
        return Home;
      case 'Heritage':
        return Landmark;
      case 'Urban':
        return Building2;
      default:
        return Building2;
    }
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-primary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(90,128,128,0.3),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(90,128,128,0.2),transparent_50%)]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-primary-light via-foreground to-primary-light">
              Our Portfolio
            </h1>
            <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs and transformative projects.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-background sticky top-20 z-40 border-b border-primary/10 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="transition-all duration-300"
              >
                {category}
              </Button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => {
                const Icon = getCategoryIcon(project.category);
                return (
                  <motion.div
                    key={`${project.title}-${index}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group relative bg-primary-dark/50 backdrop-blur-sm border border-primary/20 rounded-2xl overflow-hidden hover:border-primary-light transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
                  >
                    {/* Image Placeholder */}
                    <div className="aspect-[4/3] bg-gradient-to-br from-primary via-primary-dark to-background relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Icon className="text-primary-light/20 group-hover:text-primary-light/30 transition-colors" size={100} />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className="inline-block px-3 py-1 bg-primary/20 text-primary-light text-sm rounded-full">
                          {project.category}
                        </span>
                        <span className="text-foreground/60 text-sm">{project.year}</span>
                      </div>

                      <h3 className="text-2xl font-heading font-bold mb-3 text-foreground group-hover:text-primary-light transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-foreground/70 mb-4">
                        {project.description}
                      </p>

                      <div className="flex items-center text-foreground/60 text-sm">
                        <Building2 size={16} className="mr-2" />
                        {project.location}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <Building2 className="mx-auto text-primary/30 mb-4" size={64} />
              <p className="text-foreground/60 text-lg">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-primary-dark">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-primary-light">
              Project Statistics
            </h2>
            <p className="text-foreground/70 text-lg">
              Our track record speaks for itself
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: "149+", label: "Completed Projects" },
              { value: "40+", label: "Awards Won" },
              { value: "15", label: "Years Experience" },
              { value: "95%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-background/50 backdrop-blur-sm border border-primary/20 rounded-xl p-8 hover:border-primary-light transition-all duration-300"
              >
                <div className="text-5xl font-heading font-bold mb-2 text-primary-light">
                  {stat.value}
                </div>
                <div className="text-foreground/70">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-white">
              Ready to Start Your Project?
            </h2>
            <p className="text-white/90 text-lg mb-8">
              Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-foreground">
                Get in Touch
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
