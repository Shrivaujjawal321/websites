"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Users, Building, CheckCircle } from 'lucide-react';
import { BackgroundBoxes } from '@/components/ui/background-boxes';
import { AnimatedTooltip } from '@/components/ui/animated-tooltip';

const HomePage = () => {
  const services = [
    {
      title: 'Heritage Conservation',
      description: 'Preserve architectural heritage while adapting historic structures for contemporary use and relevance.',
      icon: Building,
    },
    {
      title: 'Educational Spaces',
      description: 'Professional educational spaces services delivered with expertise and attention to detail.',
      icon: Building,
    },
    {
      title: 'Interior Architecture',
      description: 'Professional interior architecture services delivered with expertise and attention to detail.',
      icon: Building,
    },
  ];

  const stats = [
    { value: '12+', label: 'Years Experience' },
    { value: '62+', label: 'Projects Completed' },
    { value: '11', label: 'Team Members' },
    { value: '1', label: 'Awards Won' },
  ];

  const teamMembers = [
    {
      id: 1,
      name: "Deepa Agarwal",
      designation: "Principal Architect",
      image: "/images/team/team-1.jpg",
    },
    {
      id: 2,
      name: "Team Member",
      designation: "Senior Architect",
      image: "/images/team/team-2.jpg",
    },
    {
      id: 3,
      name: "Team Member",
      designation: "Project Manager",
      image: "/images/team/team-3.jpg",
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <BackgroundBoxes />
        <div className="relative z-30 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-heading text-display font-bold text-white mb-6">
              Deepa Agarwal Construction Consultants
            </h1>
            <p className="font-heading text-h3 text-mauve-light mb-4">
              Architectural Visionaries
            </p>
            <p className="font-body text-body text-mauve max-w-3xl mx-auto mb-8">
              With 12 years of architectural excellence in Model Town, Deepa Agarwal Construction Consultants transforms visions into iconic structures. Specializing in Heritage Conservation, Educational Spaces, Interior Architecture, we create spaces that inspire, function flawlessly, and stand the test of time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/contact/">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-aubergine-500 hover:bg-aubergine-600 text-white px-8 py-4 rounded-full font-body font-bold text-lg flex items-center gap-2 transition-colors"
                >
                  Start Your Project
                  <ArrowRight size={20} />
                </motion.button>
              </Link>
              <Link href="/portfolio/">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white text-white hover:bg-white hover:text-aubergine-900 px-8 py-4 rounded-full font-body font-bold text-lg transition-all"
                >
                  View Portfolio
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-heading text-h1 font-bold text-aubergine-600 mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-aubergine-900">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-b from-white to-aubergine-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-h1 font-bold text-aubergine-900 mb-4">
              What We Do
            </h2>
            <p className="font-body text-h3 text-aubergine-700">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-aubergine-100"
              >
                <div className="bg-aubergine-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <service.icon size={32} className="text-aubergine-600" />
                </div>
                <h3 className="font-heading text-h3 font-bold text-aubergine-900 mb-4">
                  {service.title}
                </h3>
                <p className="font-body text-aubergine-700">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-aubergine-600 hover:bg-aubergine-700 text-white px-8 py-3 rounded-full font-body font-medium inline-flex items-center gap-2 transition-colors"
              >
                Explore All Services
                <ArrowRight size={20} />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-aubergine-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-h1 font-bold mb-4">
              Why Deepa Agarwal Construction Consultants?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <CheckCircle size={48} className="text-aubergine-400 mx-auto mb-4" />
              <h3 className="font-heading text-h3 font-bold mb-2">12+ Years Experience</h3>
              <p className="font-body text-mauve">
                Proven track record with 62+ successful projects across Model Town and beyond.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Award size={48} className="text-aubergine-400 mx-auto mb-4" />
              <h3 className="font-heading text-h3 font-bold mb-2">Award-Winning Design</h3>
              <p className="font-body text-mauve">
                Recognized with 1 industry awards for design excellence and innovation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Users size={48} className="text-aubergine-400 mx-auto mb-4" />
              <h3 className="font-heading text-h3 font-bold mb-2">Expert Team</h3>
              <p className="font-body text-mauve">
                11 dedicated professionals including 5 licensed architects working on your project.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Building size={48} className="text-aubergine-400 mx-auto mb-4" />
              <h3 className="font-heading text-h3 font-bold mb-2">Client-Centric Approach</h3>
              <p className="font-body text-mauve">
                Sustainable design that respects environment and culture
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section with Animated Tooltip */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-h1 font-bold text-aubergine-900 mb-4">
              Meet Our Team
            </h2>
            <p className="font-body text-body text-aubergine-700 mb-8">
              Hover over team members to learn more
            </p>
            <div className="flex justify-center items-center">
              <AnimatedTooltip items={teamMembers} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-aubergine-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-heading text-h1 font-bold text-aubergine-900 mb-8">
              What Our Clients Say
            </h2>
            <blockquote className="font-body text-h3 text-aubergine-800 mb-6 italic">
              "Working with Deepa Agarwal Construction Consultants was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations."
            </blockquote>
            <div className="font-body text-aubergine-600">
              <p className="font-bold">Satisfied Client</p>
              <p>Residential Project, Model Town</p>
            </div>
          </motion.div>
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
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link href="/contact/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-aubergine-900 hover:bg-aubergine-50 px-10 py-4 rounded-full font-body font-bold text-lg transition-colors"
              >
                Schedule a Consultation
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
