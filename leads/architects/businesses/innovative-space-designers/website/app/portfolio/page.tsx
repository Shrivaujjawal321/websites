"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");

  const projects = [
    {
      title: "Modern Family Residence",
      category: "Residential",
      location: "Connaught Place",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      location: "Delhi",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    },
    {
      title: "Boutique Office",
      category: "Commercial",
      location: "Gurgaon",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    },
    {
      title: "Luxury Apartment",
      category: "Residential",
      location: "Noida",
      image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80",
    },
    {
      title: "Urban Plaza Design",
      category: "Urban Planning",
      location: "Delhi NCR",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    },
    {
      title: "Healthcare Facility",
      category: "Healthcare",
      location: "Gurgaon",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
    },
  ];

  const categories = ["All", "Residential", "Commercial", "Healthcare", "Urban Planning"];

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-espresso mb-6">
              Our Portfolio
            </h1>
            <p className="font-body text-xl text-espresso-light max-w-3xl mx-auto leading-relaxed">
              Explore our collection of 57+ projects spanning residential, commercial, and institutional architecture
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-3 rounded-lg font-body font-medium transition-all ${
                  filter === category
                    ? "bg-espresso text-cream"
                    : "bg-mocha-100 text-espresso hover:bg-mocha-200"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <ProjectCard key={idx} {...project} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-espresso text-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Ready to Create Something Amazing?
            </h2>
            <p className="font-body text-xl text-cream-dark mb-10 leading-relaxed">
              Let&apos;s discuss how we can bring your architectural vision to life.
            </p>
            <a
              href="/contact"
              className="inline-block bg-mocha text-cream px-10 py-5 rounded-lg hover:bg-mocha-600 transition-colors font-body font-medium text-lg"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ProjectCard({ title, category, location, image, index }: any) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className="group cursor-pointer"
    >
      <div className="relative h-80 rounded-2xl overflow-hidden mb-4 shadow-lg">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform">
          <span className="inline-block bg-mocha text-cream text-sm px-3 py-1 rounded-full font-body mb-2">
            {category}
          </span>
        </div>
      </div>
      <h3 className="font-heading text-2xl font-bold text-espresso mb-2">{title}</h3>
      <p className="font-body text-espresso-light">{location}</p>
    </motion.article>
  );
}
