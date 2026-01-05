"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MapPin, Calendar } from "lucide-react";

export default function Portfolio() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const [filter, setFilter] = useState("All");

  const categories = [
    "All",
    "Healthcare",
    "Heritage",
    "Commercial",
    "Residential",
  ];

  const projects = [
    {
      id: 1,
      title: "Modern Medical Center",
      category: "Healthcare",
      location: "Defence Colony, Delhi",
      year: "2024",
      image:
        "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80",
      description:
        "A state-of-the-art medical facility designed with patient comfort and operational efficiency in mind.",
    },
    {
      id: 2,
      title: "Heritage Palace Restoration",
      category: "Heritage",
      location: "Old Delhi",
      year: "2023",
      image:
        "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80",
      description:
        "Careful restoration of a historic palace preserving its architectural integrity while adding modern amenities.",
    },
    {
      id: 3,
      title: "Corporate Headquarters",
      category: "Commercial",
      location: "Connaught Place, Delhi",
      year: "2024",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80",
      description:
        "Contemporary office space that reflects brand identity while fostering collaboration and productivity.",
    },
    {
      id: 4,
      title: "Luxury Residence",
      category: "Residential",
      location: "Gurgaon",
      year: "2023",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80",
      description:
        "Elegant home design blending modern aesthetics with timeless comfort and functionality.",
    },
    {
      id: 5,
      title: "Boutique Retail Space",
      category: "Commercial",
      location: "Khan Market, Delhi",
      year: "2024",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80",
      description:
        "Inviting retail environment designed to enhance customer experience and showcase products.",
    },
    {
      id: 6,
      title: "Community Health Clinic",
      category: "Healthcare",
      location: "South Delhi",
      year: "2023",
      image:
        "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80",
      description:
        "Accessible healthcare facility serving the community with warmth and efficiency.",
    },
    {
      id: 7,
      title: "Historic Temple Conservation",
      category: "Heritage",
      location: "Chandni Chowk",
      year: "2022",
      image:
        "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80",
      description:
        "Meticulous conservation work preserving cultural heritage for future generations.",
    },
    {
      id: 8,
      title: "Contemporary Villa",
      category: "Residential",
      location: "Defence Colony, Delhi",
      year: "2024",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80",
      description:
        "Modern villa design featuring sustainable materials and innovative spatial planning.",
    },
    {
      id: 9,
      title: "Tech Campus",
      category: "Commercial",
      location: "Noida",
      year: "2023",
      image:
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80",
      description:
        "Expansive technology campus promoting innovation and employee well-being.",
    },
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-fern-50 to-white">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-primary mb-6">Our Portfolio</h1>
            <p className="text-xl text-fern-700 leading-relaxed">
              Explore our collection of exceptional architectural designs across
              diverse project types
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b border-fern-200 sticky top-20 z-40 backdrop-blur-sm bg-white/90">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-full font-body font-semibold transition-all duration-300 ${
                  filter === category
                    ? "bg-primary text-white shadow-lg"
                    : "bg-fern-50 text-fern-700 hover:bg-fern-100"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section bg-fern-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="card group cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-fern-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="text-white text-sm">{project.description}</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-3">
                    {project.category}
                  </div>
                  <h3 className="text-xl mb-3 text-fern-900 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="space-y-2 text-sm text-fern-600">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{project.year}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="text-center py-12"
            >
              <p className="text-xl text-fern-600">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="section bg-primary text-white noise-bg">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ duration: 0.6 }}
            >
              <div className="text-5xl font-heading font-bold mb-2">135+</div>
              <div className="text-fern-100 text-lg">Projects Completed</div>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="text-5xl font-heading font-bold mb-2">10</div>
              <div className="text-fern-100 text-lg">Years of Excellence</div>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="text-5xl font-heading font-bold mb-2">100%</div>
              <div className="text-fern-100 text-lg">Client Satisfaction</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-white">
        <div className="container-custom text-center">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="text-primary mb-4"
          >
            Ready to Create Your Own Masterpiece?
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-fern-700 mb-8 max-w-2xl mx-auto"
          >
            Let's discuss your project and bring your architectural vision to
            life
          </motion.p>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link href="/contact" className="btn btn-primary text-lg">
              Start Your Project
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
