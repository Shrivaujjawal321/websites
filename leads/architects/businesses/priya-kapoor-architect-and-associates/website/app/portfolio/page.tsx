"use client";

import { motion } from "framer-motion";
import { Building2, Home, GraduationCap, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function PortfolioPage() {
  return (
    <>
      <HeroSection />
      <ProjectsSection />
      <CTASection />
    </>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-black text-white pt-32">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-light rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our Portfolio
        </motion.h1>
        <motion.p
          className="text-xl md:text-2xl font-body max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Explore our recent projects showcasing innovation and excellence
        </motion.p>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const projects = [
    {
      id: 1,
      title: "Modern Corporate Office",
      category: "Commercial",
      location: "Saket, Delhi",
      description: "A state-of-the-art office space designed to inspire productivity and collaboration.",
      area: "15,000 sq.ft",
      year: "2023",
      icon: Building2,
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
    },
    {
      id: 2,
      title: "Luxury Villa",
      category: "Residential",
      location: "Greater Kailash, Delhi",
      description: "An elegant villa blending traditional aesthetics with modern functionality.",
      area: "8,500 sq.ft",
      year: "2023",
      icon: Home,
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
    },
    {
      id: 3,
      title: "Boutique Retail Space",
      category: "Commercial",
      location: "Hauz Khas, Delhi",
      description: "A contemporary retail environment that enhances the shopping experience.",
      area: "5,000 sq.ft",
      year: "2024",
      icon: Building2,
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
    },
    {
      id: 4,
      title: "Contemporary Penthouse",
      category: "Residential",
      location: "Vasant Vihar, Delhi",
      description: "A sophisticated urban dwelling with panoramic city views.",
      area: "12,000 sq.ft",
      year: "2024",
      icon: Home,
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
    },
    {
      id: 5,
      title: "Educational Campus",
      category: "Institutional",
      location: "South Delhi",
      description: "An inspiring learning environment designed for holistic education.",
      area: "25,000 sq.ft",
      year: "2022",
      icon: GraduationCap,
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
    },
    {
      id: 6,
      title: "Premium Apartments",
      category: "Residential",
      location: "Saket, Delhi",
      description: "Modern apartments designed for contemporary urban living.",
      area: "18,000 sq.ft",
      year: "2023",
      icon: Home,
      image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=800&h=600&fit=crop",
    },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Commercial":
        return "bg-blue-500";
      case "Residential":
        return "bg-primary";
      case "Institutional":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="relative h-64 overflow-hidden bg-gray-200">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary-dark/20 z-10"></div>
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <project.icon className="w-20 h-20 text-white opacity-50" />
                </div>
                <div className="absolute top-4 left-4 z-30">
                  <span className={`${getCategoryColor(project.category)} text-white px-4 py-2 rounded-full text-sm font-body font-semibold`}>
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-heading font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <div className="flex items-center gap-2 text-gray-600 mb-4">
                  <MapPin className="w-4 h-4" />
                  <span className="font-body text-sm">{project.location}</span>
                </div>

                <p className="text-gray-700 font-body mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <div>
                    <p className="text-sm text-gray-500 font-body">Area</p>
                    <p className="font-body font-semibold text-gray-900">{project.area}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-body">Year</p>
                    <p className="font-body font-semibold text-gray-900">{project.year}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <div className="bg-gradient-to-r from-primary/10 to-primary-light/10 rounded-2xl p-8 md:p-12 max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-gray-900 mb-4">
              Project Statistics
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="text-3xl font-heading font-bold text-primary">31+</div>
                <div className="text-sm font-body text-gray-600">Total Projects</div>
              </div>
              <div>
                <div className="text-3xl font-heading font-bold text-primary">12</div>
                <div className="text-sm font-body text-gray-600">Residential</div>
              </div>
              <div>
                <div className="text-3xl font-heading font-bold text-primary">9</div>
                <div className="text-sm font-body text-gray-600">Commercial</div>
              </div>
              <div>
                <div className="text-3xl font-heading font-bold text-primary">6</div>
                <div className="text-sm font-body text-gray-600">Institutional</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6">
            Let's Create Your Next Project
          </h2>
          <p className="text-lg md:text-xl text-gray-300 mb-8 font-body">
            Ready to transform your vision into an architectural masterpiece? Let's discuss your project.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full font-body font-semibold text-lg hover:bg-primary-light transition-all duration-300 shadow-xl hover:shadow-2xl group"
          >
            Start Your Project
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
