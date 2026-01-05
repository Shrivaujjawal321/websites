"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin, Calendar, Ruler } from "lucide-react";
import { useState } from "react";

const categories = ["All", "Residential", "Commercial", "Institutional"];

const projects = [
  {
    id: 1,
    title: "Modern Residential Villa",
    category: "Residential",
    location: "Malviya Nagar",
    year: "2023",
    area: "3,500 sq.ft",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    id: 2,
    title: "Sustainable Office Complex",
    category: "Commercial",
    location: "Delhi NCR",
    year: "2023",
    area: "12,000 sq.ft",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
  {
    id: 3,
    title: "Heritage Restoration",
    category: "Institutional",
    location: "Old Delhi",
    year: "2022",
    area: "8,500 sq.ft",
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&q=80",
  },
  {
    id: 4,
    title: "Eco-Friendly Residence",
    category: "Residential",
    location: "Gurgaon",
    year: "2023",
    area: "4,200 sq.ft",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  },
  {
    id: 5,
    title: "Corporate Headquarters",
    category: "Commercial",
    location: "Noida",
    year: "2022",
    area: "15,000 sq.ft",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
  {
    id: 6,
    title: "Educational Campus",
    category: "Institutional",
    location: "Delhi",
    year: "2021",
    area: "25,000 sq.ft",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
  },
  {
    id: 7,
    title: "Luxury Apartment",
    category: "Residential",
    location: "South Delhi",
    year: "2023",
    area: "2,800 sq.ft",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80",
  },
  {
    id: 8,
    title: "Retail Development",
    category: "Commercial",
    location: "Connaught Place",
    year: "2022",
    area: "10,000 sq.ft",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
  },
];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-moonstone text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Portfolio</h1>
            <p className="text-xl md:text-2xl text-moonstone-light max-w-3xl mx-auto">
              Explore our diverse collection of architectural projects that showcase innovation,
              sustainability, and timeless design
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="py-12 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-moonstone-primary text-white shadow-lg"
                    : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-2xl text-neutral-500">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-20 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Impact</h2>
            <p className="text-xl text-neutral-300">
              Over a decade of creating exceptional spaces
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard number="126+" label="Completed Projects" />
            <StatCard number="334,917" label="Square Feet" />
            <StatCard number="11" label="Years Experience" />
            <StatCard number="4" label="Industry Awards" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-moonstone-light text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl mb-8">
              Let's discuss how we can bring your architectural vision to life with the same
              excellence and attention to detail.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white text-moonstone-primary hover:bg-neutral-100 rounded-full font-semibold text-lg transition duration-200 inline-flex items-center gap-2"
              >
                Get in Touch
                <ArrowRight size={24} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: {
    title: string;
    category: string;
    location: string;
    year: string;
    area: string;
    image: string;
  };
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-xl overflow-hidden shadow-lg group cursor-pointer"
    >
      <div className="relative h-64 overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
          style={{ backgroundImage: `url(${project.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 bg-moonstone-primary text-white text-sm font-semibold rounded-full">
            {project.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-neutral-900 mb-4 group-hover:text-moonstone-primary transition-colors">
          {project.title}
        </h3>

        <div className="space-y-2 text-neutral-600">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-moonstone-primary" />
            <span className="text-sm">{project.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-moonstone-primary" />
            <span className="text-sm">{project.year}</span>
          </div>
          <div className="flex items-center gap-2">
            <Ruler size={16} className="text-moonstone-primary" />
            <span className="text-sm">{project.area}</span>
          </div>
        </div>

        <div className="mt-6 flex items-center text-moonstone-primary font-semibold group-hover:gap-2 transition-all">
          View Project
          <ArrowRight
            size={20}
            className="transform group-hover:translate-x-1 transition-transform"
          />
        </div>
      </div>
    </motion.div>
  );
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-bold text-moonstone-light mb-2">{number}</div>
      <div className="text-neutral-300">{label}</div>
    </motion.div>
  );
}
