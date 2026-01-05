"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { Building2, Home, Hotel, Trees, ArrowRight, Award, Users, Calendar } from "lucide-react";

export default function HomePage() {
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      title: "Commercial Spaces",
      description: "Expert commercial spaces solutions for your project",
      icon: Building2,
      color: [[30, 58, 95], [107, 125, 140]],
    },
    {
      id: 2,
      title: "Residential Design",
      description: "Expert residential design solutions for your project",
      icon: Home,
      color: [[107, 125, 140], [30, 58, 95]],
    },
    {
      id: 3,
      title: "Hospitality Design",
      description: "Expert hospitality design solutions for your project",
      icon: Hotel,
      color: [[30, 58, 95], [107, 125, 140]],
    },
    {
      id: 4,
      title: "Landscape Architecture",
      description: "Expert landscape architecture solutions for your project",
      icon: Trees,
      color: [[107, 125, 140], [30, 58, 95]],
    },
  ];

  const projects = [
    {
      title: "Commercial Excellence",
      category: "Commercial",
      location: "Delhi",
      year: "2024",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    },
    {
      title: "Modern Family Residence",
      category: "Residential",
      location: "Karol Bagh",
      year: "2024",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    },
    {
      title: "Urban Innovation",
      category: "Mixed Use",
      location: "Gurgaon",
      year: "2023",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    },
  ];

  const stats = [
    { value: "61+", label: "Projects Completed", icon: Building2 },
    { value: "10", label: "Years Experience", icon: Calendar },
    { value: "4", label: "Team Members", icon: Users },
    { value: "95%", label: "Client Satisfaction", icon: Award },
  ];

  return (
    <div className="w-full">
      {/* Hero Section with Canvas Reveal */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 z-0">
          <CanvasRevealEffect
            animationSpeed={0.3}
            containerClassName="bg-midnight-950"
            colors={[[30, 58, 95], [107, 125, 140]]}
            dotSize={2}
            showGradient={true}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-outfit font-bold text-5xl md:text-7xl mb-6 text-white"
          >
            Deepa Malhotra Urban Designers
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-source text-xl md:text-2xl text-steel-200 mb-8"
          >
            Transforming Spaces with Innovative Design
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/portfolio"
              className="bg-steel-600 hover:bg-steel-500 text-white px-8 py-4 rounded-lg transition-all transform hover:scale-105 font-source font-semibold text-lg inline-flex items-center justify-center gap-2"
            >
              View Projects <ArrowRight size={20} />
            </Link>
            <Link
              href="/contact"
              className="bg-transparent border-2 border-steel-500 hover:bg-steel-600 text-white px-8 py-4 rounded-lg transition-all font-source font-semibold text-lg"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="animate-bounce">
            <ArrowRight size={32} className="text-steel-400 rotate-90" />
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-midnight-900">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-outfit font-bold text-4xl md:text-5xl text-white mb-4">
              Our Services
            </h2>
            <p className="font-source text-steel-300 text-lg max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
                className="relative h-80 rounded-xl overflow-hidden border border-steel-800/30 group cursor-pointer"
              >
                <AnimatePresence>
                  {hoveredService === service.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0"
                    >
                      <CanvasRevealEffect
                        animationSpeed={3}
                        containerClassName="bg-midnight-800"
                        colors={service.color}
                        dotSize={2}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="relative z-10 h-full flex flex-col items-center justify-center p-6 text-center bg-midnight-800/50 group-hover:bg-transparent transition-colors">
                  <service.icon className="w-16 h-16 text-steel-400 group-hover:text-white transition-colors mb-4" />
                  <h3 className="font-outfit font-bold text-xl text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="font-source text-steel-300 group-hover:text-white transition-colors">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-steel-400 hover:text-white transition-colors font-source font-semibold text-lg"
            >
              View All Services <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-midnight-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-outfit font-bold text-4xl md:text-5xl text-white mb-4">
              Featured Projects
            </h2>
            <p className="font-source text-steel-300 text-lg max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group rounded-xl overflow-hidden bg-midnight-800 border border-steel-800/30 hover:border-steel-600/50 transition-all hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-900 via-midnight-900/50 to-transparent opacity-60" />
                </div>
                <div className="p-6">
                  <h3 className="font-outfit font-bold text-xl text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="font-source text-steel-300 mb-4">
                    {project.category} • {project.location}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-steel-400 font-source text-sm">{project.year}</span>
                    <ArrowRight className="text-steel-400 group-hover:text-white transition-colors" size={20} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/portfolio"
              className="bg-steel-600 hover:bg-steel-500 text-white px-8 py-4 rounded-lg transition-all inline-flex items-center gap-2 font-source font-semibold text-lg"
            >
              View All Projects <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-steel-700">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <stat.icon className="w-12 h-12 text-midnight-900 mx-auto mb-3" />
                <div className="font-outfit font-bold text-5xl text-midnight-900 mb-2">
                  {stat.value}
                </div>
                <div className="font-source text-midnight-800 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-midnight-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <CanvasRevealEffect
            animationSpeed={0.2}
            containerClassName="bg-transparent"
            colors={[[107, 125, 140]]}
            dotSize={1}
            showGradient={false}
          />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-4xl mx-auto px-4 text-center"
        >
          <h2 className="font-outfit font-bold text-4xl md:text-5xl text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="font-source text-xl text-steel-300 mb-8">
            Let&apos;s collaborate to bring your architectural vision to life. Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-steel-600 hover:bg-steel-500 text-white px-8 py-4 rounded-lg transition-all font-source font-semibold text-lg inline-flex items-center justify-center gap-2"
            >
              Schedule Consultation <ArrowRight size={20} />
            </Link>
            <a
              href="tel:+911154171556"
              className="bg-transparent border-2 border-steel-500 hover:bg-steel-600 text-white px-8 py-4 rounded-lg transition-all font-source font-semibold text-lg"
            >
              Call Now
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
