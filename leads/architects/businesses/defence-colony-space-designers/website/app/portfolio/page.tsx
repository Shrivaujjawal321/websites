"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Home, Briefcase, GraduationCap } from "lucide-react";

export default function PortfolioPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <HeroSection />

      {/* Portfolio Grid */}
      <PortfolioGrid />

      {/* CTA */}
      <CTASection />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-warm-white to-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-dark-text mb-6">
            Our Portfolio
          </h1>
          <p className="text-xl text-dark-text/70 font-worksans max-w-3xl mx-auto">
            Explore our recent projects showcasing innovation and excellence
            across residential, commercial, and institutional spaces.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function PortfolioGrid() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Modern Residential Villa",
      category: "residential",
      location: "South Extension, Delhi",
      area: "4,500 sq.ft",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      description:
        "Contemporary villa design featuring sustainable elements and open living spaces.",
    },
    {
      id: 2,
      title: "Corporate Office Complex",
      category: "commercial",
      location: "Connaught Place, Delhi",
      area: "12,000 sq.ft",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
      description:
        "State-of-the-art office space designed for productivity and collaboration.",
    },
    {
      id: 3,
      title: "Heritage Home Restoration",
      category: "residential",
      location: "Defence Colony, Delhi",
      area: "3,200 sq.ft",
      image:
        "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
      description:
        "Careful restoration blending historical character with modern amenities.",
    },
    {
      id: 4,
      title: "Educational Institution",
      category: "institutional",
      location: "Greater Kailash, Delhi",
      area: "25,000 sq.ft",
      image:
        "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
      description:
        "Modern learning environment promoting creativity and collaboration.",
    },
    {
      id: 5,
      title: "Boutique Hotel Design",
      category: "commercial",
      location: "South Extension, Delhi",
      area: "8,500 sq.ft",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      description:
        "Luxury hospitality design creating memorable guest experiences.",
    },
    {
      id: 6,
      title: "Contemporary Apartment",
      category: "residential",
      location: "Vasant Vihar, Delhi",
      area: "2,800 sq.ft",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      description:
        "Minimalist design maximizing space and natural light.",
    },
    {
      id: 7,
      title: "Community Center",
      category: "institutional",
      location: "Lajpat Nagar, Delhi",
      area: "15,000 sq.ft",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
      description:
        "Inclusive public space designed for diverse community activities.",
    },
    {
      id: 8,
      title: "Retail Showroom",
      category: "commercial",
      location: "Khan Market, Delhi",
      area: "3,500 sq.ft",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
      description:
        "Sophisticated retail environment enhancing brand experience.",
    },
  ];

  const categories = [
    { id: "all", label: "All Projects", icon: Building2 },
    { id: "residential", label: "Residential", icon: Home },
    { id: "commercial", label: "Commercial", icon: Briefcase },
    { id: "institutional", label: "Institutional", icon: GraduationCap },
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section className="py-20 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-md font-worksans font-medium transition-all ${
                filter === cat.id
                  ? "bg-accent-bronze text-ivory shadow-md"
                  : "bg-warm-white text-dark-text hover:bg-warm-beige"
              }`}
            >
              <cat.icon className="w-4 h-4" />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group bg-warm-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all"
            >
              <div className="relative h-64 overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center transform group-hover:scale-110 transition-transform duration-500"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-text/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6">
                <div className="text-xs font-worksans font-semibold text-accent-bronze uppercase mb-2">
                  {project.category}
                </div>
                <h3 className="text-2xl font-playfair font-bold text-dark-text mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-dark-text/70 font-worksans mb-3">
                  {project.description}
                </p>
                <div className="flex items-center justify-between text-sm text-dark-text/60 font-worksans">
                  <span>{project.location}</span>
                  <span className="font-semibold">{project.area}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <div className="text-center">
            <div className="text-4xl font-playfair font-bold text-accent-bronze">
              59
            </div>
            <div className="text-sm text-dark-text/70 font-worksans mt-2">
              Residential Projects
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-playfair font-bold text-accent-bronze">
              44
            </div>
            <div className="text-sm text-dark-text/70 font-worksans mt-2">
              Commercial Projects
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-playfair font-bold text-accent-bronze">
              29
            </div>
            <div className="text-sm text-dark-text/70 font-worksans mt-2">
              Institutional Projects
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-playfair font-bold text-accent-bronze">
              87K+
            </div>
            <div className="text-sm text-dark-text/70 font-worksans mt-2">
              Total Area (sq.ft)
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 bg-dark-text text-ivory">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
            Let&apos;s Create Your Next Project
          </h2>
          <p className="text-xl text-warm-white/90 font-worksans mb-8">
            Ready to bring your architectural vision to life?
          </p>
          <Link
            href="/contact"
            className="inline-block bg-accent-bronze text-ivory px-10 py-4 rounded-md font-worksans font-semibold hover:bg-accent-gold transition-all transform hover:scale-105 shadow-lg"
          >
            Start Your Project
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
