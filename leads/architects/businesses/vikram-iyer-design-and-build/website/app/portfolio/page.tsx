"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export default function PortfolioPage() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      title: "Modern Family Residence",
      category: "Residential",
      location: "Civil Lines",
      image: "/assets/images/project-1.png",
      year: "2024",
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      location: "Delhi",
      image: "/assets/images/project-2.png",
      year: "2024",
    },
    {
      title: "Boutique Office",
      category: "Commercial",
      location: "Gurgaon",
      image: "/assets/images/project-3.png",
      year: "2023",
    },
    {
      title: "Luxury Apartment",
      category: "Residential",
      location: "Noida",
      image: "/assets/images/project-4.png",
      year: "2023",
    },
  ];

  const categories = ["all", "Residential", "Commercial"];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-prata text-5xl md:text-7xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="font-mulish text-xl md:text-2xl opacity-90">
              Explore our collection of 119+ projects spanning residential,
              commercial, and institutional architecture
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-background border-b-2 border-foreground">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 font-mulish font-semibold rounded-none border-2 transition-all ${
                  filter === category
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-transparent text-foreground border-foreground hover:bg-foreground hover:text-background"
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative overflow-hidden border-2 border-foreground hover:border-primary transition-colors"
              >
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-background">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="px-3 py-1 bg-primary text-primary-foreground font-mulish text-xs font-semibold">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 bg-background text-foreground font-mulish text-xs font-semibold">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="font-prata text-2xl font-bold mb-2">
                    {project.title}
                  </h3>
                  <p className="font-mulish text-sm opacity-90">
                    {project.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="font-mulish text-xl text-foreground/70">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="font-prata text-5xl md:text-6xl font-bold text-primary mb-2">
                119+
              </div>
              <div className="font-mulish text-sm md:text-base opacity-80">
                Projects Completed
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              <div className="font-prata text-5xl md:text-6xl font-bold text-primary mb-2">
                45+
              </div>
              <div className="font-mulish text-sm md:text-base opacity-80">
                Residential Projects
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <div className="font-prata text-5xl md:text-6xl font-bold text-primary mb-2">
                38+
              </div>
              <div className="font-mulish text-sm md:text-base opacity-80">
                Commercial Projects
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <div className="font-prata text-5xl md:text-6xl font-bold text-primary mb-2">
                36+
              </div>
              <div className="font-mulish text-sm md:text-base opacity-80">
                Institutional Projects
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-prata text-4xl md:text-5xl font-bold mb-6">
              Like What You See?
            </h2>
            <p className="font-mulish text-xl mb-12 max-w-2xl mx-auto opacity-90">
              Let's work together to create something extraordinary for your
              next project
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-secondary text-secondary-foreground font-mulish font-semibold rounded-none hover:bg-secondary/90 transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px]"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
