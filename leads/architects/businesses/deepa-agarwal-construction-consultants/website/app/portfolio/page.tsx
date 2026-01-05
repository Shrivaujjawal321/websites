"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Maximize } from 'lucide-react';

const PortfolioPage = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Residential', 'Commercial', 'Institutional', 'Heritage'];

  const projects = [
    {
      id: 1,
      title: 'Heritage Villa Restoration',
      category: 'Heritage',
      location: 'Model Town, Delhi',
      year: '2023',
      area: '4,500 sq.ft',
      image: '/images/projects/project-1.jpg',
      description: 'Restoration of a colonial-era villa with modern amenities',
    },
    {
      id: 2,
      title: 'Modern Learning Center',
      category: 'Institutional',
      location: 'Delhi NCR',
      year: '2023',
      area: '12,000 sq.ft',
      image: '/images/projects/project-2.jpg',
      description: 'Contemporary educational facility with sustainable design',
    },
    {
      id: 3,
      title: 'Urban Residential Complex',
      category: 'Residential',
      location: 'Model Town',
      year: '2022',
      area: '8,000 sq.ft',
      image: '/images/projects/project-3.jpg',
      description: 'Luxury apartments with industrial chic interiors',
    },
    {
      id: 4,
      title: 'Corporate Office Interiors',
      category: 'Commercial',
      location: 'Connaught Place',
      year: '2022',
      area: '6,500 sq.ft',
      image: '/images/projects/project-4.jpg',
      description: 'Modern workspace design for tech startup',
    },
    {
      id: 5,
      title: 'Heritage School Building',
      category: 'Institutional',
      location: 'Old Delhi',
      year: '2021',
      area: '15,000 sq.ft',
      image: '/images/projects/project-5.jpg',
      description: 'Adaptive reuse of historic building for education',
    },
    {
      id: 6,
      title: 'Boutique Hotel Design',
      category: 'Commercial',
      location: 'Delhi NCR',
      year: '2021',
      area: '10,000 sq.ft',
      image: '/images/projects/project-6.jpg',
      description: 'Contemporary hotel with cultural influences',
    },
  ];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(project => project.category === filter);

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
            <h1 className="font-heading text-h1 font-bold mb-6">Our Portfolio</h1>
            <p className="font-body text-h3 text-mauve-light">
              62+ projects showcasing our commitment to design excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white sticky top-20 z-40 shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-full font-body font-medium transition-all ${
                  filter === category
                    ? 'bg-aubergine-600 text-white'
                    : 'bg-aubergine-100 text-aubergine-900 hover:bg-aubergine-200'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-aubergine-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 bg-aubergine-200 overflow-hidden group">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23914383" width="400" height="300"/%3E%3Ctext fill="%23fff" font-family="Arial" font-size="20" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3E' + project.title + '%3C/text%3E%3C/svg%3E';
                    }}
                  />
                  <div className="absolute inset-0 bg-aubergine-900/0 group-hover:bg-aubergine-900/70 transition-all duration-300 flex items-center justify-center">
                    <span className="text-white font-heading text-xl opacity-0 group-hover:opacity-100 transition-opacity">
                      View Details
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="inline-block bg-aubergine-100 text-aubergine-800 text-xs font-body font-medium px-3 py-1 rounded-full mb-3">
                    {project.category}
                  </div>
                  <h3 className="font-heading text-xl font-bold text-aubergine-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="font-body text-sm text-aubergine-700 mb-4">
                    {project.description}
                  </p>

                  <div className="space-y-2 text-sm font-body text-aubergine-600">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-aubergine-500" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-aubergine-500" />
                      <span>{project.year}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Maximize size={16} className="text-aubergine-500" />
                      <span>{project.area}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-aubergine-800 to-aubergine-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-h1 font-bold mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="font-body text-h3 text-mauve-light mb-8">
              Let's create something remarkable together
            </p>
            <motion.a
              href="/contact/"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-white text-aubergine-900 hover:bg-aubergine-50 px-10 py-4 rounded-full font-body font-bold text-lg transition-colors"
            >
              Get in Touch
            </motion.a>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default PortfolioPage;
