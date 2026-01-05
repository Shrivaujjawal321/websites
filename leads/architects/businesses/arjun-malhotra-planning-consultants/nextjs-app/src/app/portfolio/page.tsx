"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Portfolio() {
  const projects = [
    {
      title: 'Modern Family Residence',
      category: 'Residential',
      location: 'Civil Lines',
      image: '/images/project-1.png',
    },
    {
      title: 'Corporate Headquarters',
      category: 'Commercial',
      location: 'Delhi',
      image: '/images/project-2.png',
    },
    {
      title: 'Boutique Office',
      category: 'Commercial',
      location: 'Gurgaon',
      image: '/images/project-3.png',
    },
    {
      title: 'Luxury Apartment',
      category: 'Residential',
      location: 'Noida',
      image: '/images/project-4.png',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-fuchsia-50 to-magenta-50">
      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 bg-gradient-to-r from-fuchsia-600 to-magenta-600 bg-clip-text text-transparent">
              Our Portfolio
            </h1>
            <p className="text-xl text-gray-700">
              Explore our collection of 43+ projects spanning residential, commercial, and institutional architecture.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-fuchsia-100"
              >
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-display font-bold mb-2 text-gray-900 group-hover:text-fuchsia-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-3">
                    {project.category} • {project.location}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-fuchsia-600 via-magenta-600 to-fuchsia-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-display font-bold mb-6">
              Excellence in Every Project
            </h2>
            <p className="text-xl opacity-90">
              From concept to completion, we deliver architectural solutions that exceed expectations and stand the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-display font-bold text-center mb-12 text-gray-900">
              Project Categories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {['Residential', 'Commercial', 'Healthcare'].map((category, index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-6 bg-white rounded-2xl shadow-lg text-center border border-fuchsia-100 hover:border-fuchsia-300 transition-colors"
                >
                  <h3 className="text-2xl font-display font-bold text-fuchsia-600">
                    {category}
                  </h3>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
