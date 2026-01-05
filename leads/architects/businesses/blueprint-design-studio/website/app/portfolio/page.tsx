"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Portfolio() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const projects = [
    {
      title: "Modern Family Residence",
      category: "Residential",
      location: "Vasant Vihar",
      image: "/images/project-1.png",
      description:
        "A contemporary home designed with clean lines and open spaces.",
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      location: "Delhi",
      image: "/images/project-2.png",
      description:
        "Modern office space optimized for productivity and collaboration.",
    },
    {
      title: "Boutique Office",
      category: "Commercial",
      location: "Gurgaon",
      image: "/images/project-3.png",
      description:
        "Elegant workspace combining functionality with sophisticated design.",
    },
    {
      title: "Luxury Apartment",
      category: "Residential",
      location: "Noida",
      image: "/images/project-4.png",
      description:
        "High-end residential design with premium finishes and amenities.",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-stone-800 to-stone-900 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div {...fadeIn}>
            <h1 className="text-5xl md:text-7xl font-cormorant font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-stone-300 font-karla max-w-2xl mx-auto">
              Explore our collection of 35+ projects spanning residential,
              commercial, and institutional architecture
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <p className="text-sm font-karla mb-2 text-bronze-300">
                        {project.category} • {project.location}
                      </p>
                      <p className="font-karla">{project.description}</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-cormorant font-bold text-stone-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-stone-600 font-karla">
                    {project.category} • {project.location}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-stone-100">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-cormorant font-bold text-stone-900 mb-4">
              Project Portfolio
            </h2>
            <p className="text-xl text-stone-700 font-karla max-w-2xl mx-auto">
              A diverse range of projects showcasing our expertise
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { value: "35+", label: "Completed Projects" },
              { value: "100%", label: "Client Satisfaction" },
              { value: "19", label: "Years Experience" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg text-center"
              >
                <p className="text-5xl font-cormorant font-bold text-bronze-500 mb-2">
                  {stat.value}
                </p>
                <p className="text-lg text-stone-700 font-karla">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-cormorant font-bold text-stone-900 mb-4">
              Project Categories
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Healthcare Architecture",
                description:
                  "Specialized designs for medical facilities and healthcare centers",
              },
              {
                title: "Educational Spaces",
                description:
                  "Innovative learning environments for schools and institutions",
              },
              {
                title: "Residential Projects",
                description:
                  "Custom homes and apartments designed for modern living",
              },
              {
                title: "Commercial Spaces",
                description:
                  "Office buildings and retail spaces that inspire productivity",
              },
            ].map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-8 bg-stone-50 rounded-lg border border-stone-200 hover:border-bronze-400 transition-colors"
              >
                <h3 className="text-2xl font-cormorant font-bold text-stone-900 mb-4">
                  {category.title}
                </h3>
                <p className="text-stone-700 font-karla leading-relaxed">
                  {category.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-bronze-500 to-bronze-600 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div {...fadeIn}>
            <h2 className="text-4xl md:text-5xl font-cormorant font-bold mb-6">
              Let&apos;s Discuss Your Project
            </h2>
            <p className="text-xl text-white/90 font-karla mb-8 max-w-2xl mx-auto">
              Ready to bring your architectural vision to life? Contact us for a
              consultation.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-stone-100 text-bronze-600 rounded-lg font-karla font-semibold transition-all hover:scale-105 shadow-lg"
            >
              Get in Touch
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
