"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "Modern Residential Villa",
    category: "Residential",
    year: "2024",
    location: "Hauz Khas, Delhi",
    description:
      "A contemporary family home blending modern aesthetics with sustainable design principles",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
  },
  {
    id: 2,
    title: "Heritage Restoration Project",
    category: "Heritage",
    year: "2023",
    location: "Old Delhi",
    description:
      "Careful restoration of a colonial-era building preserving historical character",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800",
  },
  {
    id: 3,
    title: "Corporate Office Complex",
    category: "Commercial",
    year: "2024",
    location: "Cyber City, Gurgaon",
    description:
      "Modern commercial space with sustainable design and smart technology integration",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
  },
  {
    id: 4,
    title: "Educational Campus",
    category: "Educational",
    year: "2023",
    location: "Noida",
    description:
      "Innovative learning spaces designed to inspire creativity and collaboration",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800",
  },
  {
    id: 5,
    title: "Luxury Interior Design",
    category: "Interior",
    year: "2024",
    location: "Greater Kailash, Delhi",
    description:
      "Sophisticated interior design combining elegance with functionality",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800",
  },
  {
    id: 6,
    title: "Landscape Architecture",
    category: "Landscape",
    year: "2023",
    location: "Delhi NCR",
    description:
      "Harmonious outdoor spaces that blend natural beauty with modern design",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
  },
];

const categories = [
  "All",
  "Residential",
  "Commercial",
  "Heritage",
  "Educational",
  "Interior",
  "Landscape",
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-indanthrone-50 to-white">
        <div className="container mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-center mb-6 text-indanthrone"
          >
            Our Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-center text-indanthrone-dark/70 max-w-3xl mx-auto"
          >
            Explore our portfolio of award-winning architectural designs
          </motion.p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white sticky top-20 z-40 shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="transition-all"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-indanthrone-dark/70">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-indanthrone text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <StatCard number="98+" label="Projects Completed" delay={0} />
            <StatCard number="21" label="Years of Experience" delay={0.1} />
            <StatCard number="14" label="Team Members" delay={0.2} />
            <StatCard number="95%" label="Client Satisfaction" delay={0.3} />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-indanthrone-dark to-indanthrone text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Ready to Create Something Amazing?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl mb-8 max-w-2xl mx-auto text-indanthrone-light"
          >
            Let's collaborate to bring your architectural vision to life
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Link href="/contact">
              <Button size="lg" variant="secondary">
                Start Your Project
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ProjectCard({ project, index }: { project: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
    >
      <div className="relative h-64 overflow-hidden bg-indanthrone-100">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
          style={{ backgroundImage: `url(${project.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-indanthrone-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <p className="text-sm font-assistant">{project.location}</p>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-indanthrone bg-indanthrone-50 rounded-full">
            {project.category}
          </span>
          <span className="text-sm text-indanthrone-dark/70">{project.year}</span>
        </div>

        <h3 className="text-xl font-bold text-indanthrone mb-2 group-hover:text-indanthrone-light transition-colors">
          {project.title}
        </h3>
        <p className="text-indanthrone-dark/70 font-assistant">
          {project.description}
        </p>
      </div>
    </motion.div>
  );
}

function StatCard({
  number,
  label,
  delay,
}: {
  number: string;
  label: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-bold mb-2 text-indanthrone-light">
        {number}
      </div>
      <div className="text-sm md:text-base text-white/80 font-assistant">
        {label}
      </div>
    </motion.div>
  );
}
