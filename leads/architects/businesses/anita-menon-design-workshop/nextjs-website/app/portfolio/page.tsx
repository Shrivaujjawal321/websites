"use client";

import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "Modern Family Residence",
    category: "Residential",
    location: "Preet Vihar",
    image: "/images/project-1.png",
    description: "A contemporary family home blending modern design with sustainable practices",
  },
  {
    title: "Corporate Headquarters",
    category: "Commercial",
    location: "Delhi",
    image: "/images/project-2.png",
    description: "Innovative workspace designed for collaboration and productivity",
  },
  {
    title: "Boutique Office",
    category: "Commercial",
    location: "Gurgaon",
    image: "/images/project-3.png",
    description: "Elegant commercial space with attention to detail and functionality",
  },
  {
    title: "Luxury Apartment",
    category: "Residential",
    location: "Noida",
    image: "/images/project-4.png",
    description: "Premium residential design showcasing refined aesthetics",
  },
  {
    title: "Urban Villa",
    category: "Residential",
    location: "Preet Vihar",
    image: "/images/project-1.png",
    description: "Modern villa design incorporating sustainable materials and green spaces",
  },
  {
    title: "Tech Campus",
    category: "Commercial",
    location: "Delhi NCR",
    image: "/images/project-2.png",
    description: "Large-scale commercial development with integrated amenities",
  },
];

const categories = ["All", "Residential", "Commercial"];

export default function Portfolio() {
  return (
    <main className="pt-20">
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Our <span className="text-primary">Portfolio</span>
            </h1>
            <p className="text-xl text-foreground/70 leading-relaxed">
              Explore our collection of 116+ projects spanning residential, commercial, and
              institutional architecture
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {categories.map((category) => (
              <button
                key={category}
                className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                  category === "All"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-primary hover:text-primary-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={`${project.title}-${index}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-lg aspect-[4/5] bg-muted mb-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-sm text-primary mb-2">{project.category}</p>
                      <h3 className="text-xl font-display font-semibold mb-2">
                        {project.title}
                      </h3>
                      <p className="text-sm text-white/80 mb-3">
                        {project.description}
                      </p>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>{project.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-primary font-medium">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-1.5 text-sm text-foreground/60">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{project.location}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-display font-semibold text-foreground">
                    {project.title}
                  </h3>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-16"
          >
            <p className="text-foreground/70 mb-6">
              This is a small selection from our portfolio of 116+ completed projects
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-all"
            >
              Discuss Your Project <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-5xl font-display font-bold text-primary mb-2">
                  116+
                </div>
                <p className="text-foreground/70">Projects Completed</p>
              </div>
              <div>
                <div className="text-5xl font-display font-bold text-primary mb-2">
                  23
                </div>
                <p className="text-foreground/70">Years of Experience</p>
              </div>
              <div>
                <div className="text-5xl font-display font-bold text-primary mb-2">
                  100%
                </div>
                <p className="text-foreground/70">Client Satisfaction</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
              Have a Project in Mind?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-10">
              Let's collaborate to create something extraordinary together
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-md font-medium hover:bg-secondary/90 transition-all"
            >
              Start Your Project <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
