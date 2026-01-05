"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Maximize2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { AnimatedGrid } from '@/components/ui/animated-grid';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const projects = [
  {
    id: 1,
    title: 'Modern Educational Campus',
    category: 'Educational',
    location: 'Preet Vihar, Delhi',
    year: '2023',
    area: '25,000 sq.ft',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
    description: 'A state-of-the-art educational facility designed to foster learning and collaboration.',
  },
  {
    id: 2,
    title: 'Corporate Headquarters',
    category: 'Commercial',
    location: 'Delhi NCR',
    year: '2023',
    area: '45,000 sq.ft',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
    description: 'Contemporary office space balancing functionality with aesthetic excellence.',
  },
  {
    id: 3,
    title: 'Learning Center',
    category: 'Educational',
    location: 'East Delhi',
    year: '2022',
    area: '18,000 sq.ft',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=600&fit=crop',
    description: 'Innovative educational space promoting interactive learning experiences.',
  },
  {
    id: 4,
    title: 'Retail Complex',
    category: 'Commercial',
    location: 'Preet Vihar',
    year: '2022',
    area: '32,000 sq.ft',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
    description: 'Modern retail development with emphasis on customer experience.',
  },
  {
    id: 5,
    title: 'International School',
    category: 'Educational',
    location: 'Noida',
    year: '2021',
    area: '55,000 sq.ft',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop',
    description: 'World-class educational infrastructure with sustainable design principles.',
  },
  {
    id: 6,
    title: 'Business Park',
    category: 'Commercial',
    location: 'Gurgaon',
    year: '2021',
    area: '65,000 sq.ft',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
    description: 'Premium commercial development catering to modern businesses.',
  },
  {
    id: 7,
    title: 'Training Institute',
    category: 'Educational',
    location: 'Delhi',
    year: '2020',
    area: '22,000 sq.ft',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop',
    description: 'Professional training facility with advanced technological integration.',
  },
  {
    id: 8,
    title: 'Mixed-Use Development',
    category: 'Commercial',
    location: 'Delhi NCR',
    year: '2020',
    area: '85,000 sq.ft',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
    description: 'Integrated commercial and retail space with contemporary design.',
  },
];

const categories = ['All', 'Educational', 'Commercial'];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-zomp-900 via-zomp-700 to-zomp-600">
        <div className="absolute inset-0 opacity-20">
          <AnimatedGrid gridSize={50} dotColor="rgba(255,255,255,0.3)" lineColor="rgba(255,255,255,0.1)" />
        </div>
        <div className="container-custom relative z-10 text-center pt-32 pb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="heading-xl text-white mb-6"
          >
            Our Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-white/90 max-w-2xl mx-auto"
          >
            Explore our recent projects showcasing innovation and excellence
          </motion.p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-zomp-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  {/* Project Image */}
                  <div className="relative h-64 overflow-hidden bg-gray-200">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center justify-between text-white">
                          <span className="flex items-center gap-2">
                            <Maximize2 size={16} />
                            <span className="text-sm">{project.area}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="bg-zomp-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="p-6">
                    <h3 className="heading-sm text-gray-900 mb-3 group-hover:text-zomp-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="space-y-2 text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-zomp-600" />
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-zomp-600" />
                        <span>{project.year}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-gradient-to-br from-zomp-700 to-zomp-900 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="heading-lg mb-4">Our Impact in Numbers</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '122+', label: 'Projects Completed' },
              { value: '265K+', label: 'Square Feet' },
              { value: '16+', label: 'Years Experience' },
              { value: '100%', label: 'Client Satisfaction' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center bg-white/10 backdrop-blur-sm p-8 rounded-xl"
              >
                <div className="heading-md mb-2">{stat.value}</div>
                <p className="text-white/80">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-zomp-600 to-zomp-800 rounded-2xl p-12 text-center text-white"
          >
            <h2 className="heading-lg mb-4">Start Your Project Today</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Ready to create something extraordinary? Let&apos;s discuss your vision and bring it to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary bg-white text-zomp-700 hover:bg-zomp-50">
                Contact Us
              </a>
              <a href="/services" className="btn-secondary border-white text-white hover:bg-white/10">
                Our Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
