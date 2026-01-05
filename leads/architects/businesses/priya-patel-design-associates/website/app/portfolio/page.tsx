"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Tag } from 'lucide-react';

const PortfolioPage = () => {
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filters = ['All', 'Residential', 'Commercial', 'Institutional', 'Mixed Use'];

  const projects = [
    {
      id: 1,
      title: 'Modern Villa Residence',
      category: 'Residential',
      location: 'Defence Colony, Delhi',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
      description: 'A contemporary family home featuring sustainable design and smart home integration.'
    },
    {
      id: 2,
      title: 'Corporate Office Tower',
      category: 'Commercial',
      location: 'Connaught Place, Delhi',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
      description: 'State-of-the-art office space with green building certification and modern amenities.'
    },
    {
      id: 3,
      title: 'Heritage Hotel Restoration',
      category: 'Commercial',
      location: 'Old Delhi',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
      description: 'Careful restoration of a historic building converted into a boutique hotel.'
    },
    {
      id: 4,
      title: 'Community Learning Center',
      category: 'Institutional',
      location: 'South Delhi',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
      description: 'An innovative educational facility designed to inspire learning and collaboration.'
    },
    {
      id: 5,
      title: 'Luxury Apartment Complex',
      category: 'Residential',
      location: 'Greater Kailash, Delhi',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
      description: 'Premium residential towers with world-class amenities and landscaped gardens.'
    },
    {
      id: 6,
      title: 'Mixed-Use Development',
      category: 'Mixed Use',
      location: 'Nehru Place, Delhi',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=600&fit=crop',
      description: 'Integrated development combining retail, office, and residential spaces.'
    },
    {
      id: 7,
      title: 'Private Villa Estate',
      category: 'Residential',
      location: 'Golf Links, Delhi',
      year: '2022',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
      description: 'Exclusive estate featuring contemporary design with traditional elements.'
    },
    {
      id: 8,
      title: 'Public Library',
      category: 'Institutional',
      location: 'Central Delhi',
      year: '2022',
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&h=600&fit=crop',
      description: 'Modern library design promoting accessibility and knowledge sharing.'
    },
    {
      id: 9,
      title: 'Boutique Shopping Center',
      category: 'Commercial',
      location: 'Khan Market, Delhi',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
      description: 'Contemporary retail space with focus on customer experience and sustainability.'
    }
  ];

  const filteredProjects = selectedFilter === 'All'
    ? projects
    : projects.filter(project => project.category === selectedFilter);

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
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-body">
              Explore our collection of award-winning architectural projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white sticky top-20 z-40 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-6 py-2 rounded-full font-body font-semibold transition-all duration-200 ${
                  selectedFilter === filter
                    ? 'bg-frenchrose-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-gray-500 font-body">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-frenchrose-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard number="45+" label="Projects Completed" />
            <StatCard number="245,325" label="Square Feet Designed" />
            <StatCard number="5" label="Industry Awards" />
            <StatCard number="95%" label="Client Satisfaction" />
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
              Ready to Create Your Project?
            </h2>
            <p className="text-xl text-gray-600 font-body mb-8">
              Let's discuss how we can bring your architectural vision to life
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-frenchrose-600 hover:bg-frenchrose-700 text-white rounded-full font-body font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

const ProjectCard = ({ project }: any) => (
  <motion.div
    layout
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    transition={{ duration: 0.3 }}
    className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
  >
    <div className="relative h-64 overflow-hidden">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-white font-body text-sm line-clamp-2">{project.description}</p>
        </div>
      </div>
    </div>

    <div className="p-6">
      <h3 className="text-2xl font-heading font-bold text-gray-900 mb-3 group-hover:text-frenchrose-600 transition-colors">
        {project.title}
      </h3>

      <div className="space-y-2 text-sm text-gray-600 font-body">
        <div className="flex items-center">
          <Tag className="w-4 h-4 mr-2 text-frenchrose-600" />
          <span>{project.category}</span>
        </div>
        <div className="flex items-center">
          <MapPin className="w-4 h-4 mr-2 text-frenchrose-600" />
          <span>{project.location}</span>
        </div>
        <div className="flex items-center">
          <Calendar className="w-4 h-4 mr-2 text-frenchrose-600" />
          <span>{project.year}</span>
        </div>
      </div>

      <button className="mt-4 w-full px-4 py-2 border-2 border-frenchrose-600 text-frenchrose-600 rounded-lg font-body font-semibold hover:bg-frenchrose-600 hover:text-white transition-all duration-200">
        View Details
      </button>
    </div>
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

export default PortfolioPage;
