"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BackgroundPaths } from '@/components/ui/background-paths';
import { AnimatedGridPattern } from '@/components/ui/animated-grid-pattern';
import { ArrowRight, Building2, Users, Award, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Home() {
  const services = [
    {
      title: 'Urban Planning',
      description: 'Expert urban planning solutions for your project',
      icon: Building2,
    },
    {
      title: 'Healthcare Architecture',
      description: 'Expert healthcare architecture solutions for your project',
      icon: Building2,
    },
  ];

  const projects = [
    {
      title: 'Commercial Excellence',
      category: 'Commercial',
      year: '2024',
      image: '/images/project-1.png',
    },
    {
      title: 'Residential Harmony',
      category: 'Residential',
      year: '2024',
      image: '/images/project-2.png',
    },
    {
      title: 'Urban Innovation',
      category: 'Mixed Use',
      year: '2023',
      image: '/images/project-3.png',
    },
  ];

  const stats = [
    { icon: Building2, value: '43+', label: 'Projects Completed' },
    { icon: Users, value: '13', label: 'Years Experience' },
    { icon: Award, value: '7', label: 'Team Members' },
    { icon: TrendingUp, value: '95%', label: 'Client Satisfaction' },
  ];

  return (
    <>
      {/* Hero Section */}
      <BackgroundPaths>
        <div className="container mx-auto px-4 py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 bg-gradient-to-r from-fuchsia-600 via-magenta-600 to-fuchsia-600 bg-clip-text text-transparent leading-tight">
              Arjun Malhotra Planning Consultants
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-10 max-w-3xl mx-auto font-body">
              Transforming Spaces with Traditional with Modern Elements Design
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/portfolio/"
                className="group px-8 py-4 bg-gradient-to-r from-fuchsia-600 to-magenta-600 text-white font-body font-semibold rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center"
              >
                View Projects
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact/"
                className="px-8 py-4 border-2 border-fuchsia-600 text-fuchsia-600 font-body font-semibold rounded-full hover:bg-fuchsia-50 transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </BackgroundPaths>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-br from-white to-fuchsia-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-gray-900">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-fuchsia-100 hover:border-fuchsia-300"
              >
                <service.icon className="w-12 h-12 text-fuchsia-600 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-display font-bold mb-3 text-gray-900">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services/"
              className="inline-block px-8 py-3 border-2 border-fuchsia-600 text-fuchsia-600 font-body font-semibold rounded-full hover:bg-fuchsia-50 transition-all duration-300"
            >
              All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
          )}
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-gray-900">
              Featured Projects
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-fuchsia-100"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-bold mb-2 text-gray-900">
                    {project.title}
                  </h3>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 text-sm bg-fuchsia-100 text-fuchsia-700 rounded-full">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 text-sm bg-magenta-100 text-magenta-700 rounded-full">
                      {project.year}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio/"
              className="inline-block px-8 py-3 bg-gradient-to-r from-fuchsia-600 to-magenta-600 text-white font-body font-semibold rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-fuchsia-600 via-magenta-600 to-fuchsia-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-12 h-12 mx-auto mb-4 opacity-90" />
                <div className="text-4xl md:text-5xl font-display font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base font-body opacity-90">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-white via-fuchsia-50 to-magenta-50">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-gray-900">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact/"
                className="px-8 py-4 bg-gradient-to-r from-fuchsia-600 to-magenta-600 text-white font-body font-semibold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                Schedule Consultation
              </Link>
              <a
                href="tel:+911136435435"
                className="px-8 py-4 border-2 border-fuchsia-600 text-fuchsia-600 font-body font-semibold rounded-full hover:bg-fuchsia-50 transition-all duration-300"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
