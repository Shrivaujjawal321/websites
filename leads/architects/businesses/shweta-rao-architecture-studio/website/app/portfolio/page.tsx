"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, MapPin, Calendar, Ruler } from "lucide-react";
import { GridPattern } from "@/components/ui/animated-grid";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const projects = [
  {
    id: 1,
    title: "Heritage Villa Restoration",
    category: "Residential",
    location: "Greater Kailash, Delhi",
    year: "2023",
    area: "5,500 sq.ft",
    description:
      "A meticulous restoration of a 1960s heritage villa, preserving its architectural character while introducing modern amenities.",
    image: "https://images.unsplash.com/photo-1600585154340-be06660a46e1?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be06660a46e1?w=800&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    ],
  },
  {
    id: 2,
    title: "Modern Commercial Complex",
    category: "Commercial",
    location: "Connaught Place, Delhi",
    year: "2022",
    area: "15,000 sq.ft",
    description:
      "A contemporary commercial development featuring sustainable design principles and cutting-edge workspace solutions.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    ],
  },
  {
    id: 3,
    title: "Educational Institution Campus",
    category: "Institutional",
    location: "South Delhi",
    year: "2023",
    area: "25,000 sq.ft",
    description:
      "A comprehensive educational campus designed to foster learning and creativity through thoughtful spatial planning.",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80",
    ],
  },
  {
    id: 4,
    title: "Luxury Residential Tower",
    category: "Residential",
    location: "Vasant Vihar, Delhi",
    year: "2022",
    area: "45,000 sq.ft",
    description:
      "A premium residential tower offering panoramic views and world-class amenities in the heart of Delhi.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    ],
  },
  {
    id: 5,
    title: "Corporate Office Design",
    category: "Commercial",
    location: "Gurgaon",
    year: "2021",
    area: "12,000 sq.ft",
    description:
      "An innovative workspace design that promotes collaboration, creativity, and employee well-being.",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80",
    ],
  },
  {
    id: 6,
    title: "Cultural Center",
    category: "Institutional",
    location: "Delhi NCR",
    year: "2021",
    area: "18,000 sq.ft",
    description:
      "A vibrant cultural hub designed to celebrate arts, heritage, and community engagement.",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
      "https://images.unsplash.com/photo-1519643381401-22c77e60520e?w=800&q=80",
    ],
  },
  {
    id: 7,
    title: "Urban Villa Design",
    category: "Residential",
    location: "Hauz Khas, Delhi",
    year: "2020",
    area: "8,000 sq.ft",
    description:
      "A contemporary villa design that seamlessly blends indoor and outdoor living spaces.",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    ],
  },
  {
    id: 8,
    title: "Retail Complex",
    category: "Commercial",
    location: "Saket, Delhi",
    year: "2020",
    area: "20,000 sq.ft",
    description:
      "A modern retail destination designed for optimal customer experience and brand visibility.",
    image: "https://images.unsplash.com/photo-1567449303078-57ad995bd656?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1567449303078-57ad995bd656?w=800&q=80",
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=80",
    ],
  },
  {
    id: 9,
    title: "Healthcare Facility",
    category: "Institutional",
    location: "Noida",
    year: "2019",
    area: "22,000 sq.ft",
    description:
      "A healing-focused healthcare facility prioritizing patient comfort and operational efficiency.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&q=80",
    ],
  },
];

const categories = ["All", "Residential", "Commercial", "Institutional"];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-hunter-900 text-white overflow-hidden">
        <GridPattern className="opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
            className="text-center"
          >
            <motion.h1
              variants={fadeInUp}
              className="font-heading text-5xl md:text-6xl mb-6"
            >
              Our Portfolio
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="font-body text-xl md:text-2xl text-hunter-100 max-w-3xl mx-auto"
            >
              Explore our collection of award-winning architectural projects across
              Delhi NCR
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-hunter-50 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-body font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-hunter-600 text-white shadow-lg"
                    : "bg-white text-hunter-800 hover:bg-hunter-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-hunter-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex items-center space-x-4 text-white text-sm mb-2">
                        <div className="flex items-center space-x-1">
                          <Calendar size={16} />
                          <span>{project.year}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Ruler size={16} />
                          <span>{project.area}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-hunter-600 text-sm font-body font-medium mb-2">
                    {project.category}
                  </div>
                  <h3 className="font-heading text-2xl text-hunter-800 mb-2">
                    {project.title}
                  </h3>
                  <div className="flex items-center space-x-2 text-hunter-600 mb-3">
                    <MapPin size={16} />
                    <span className="font-body text-sm">{project.location}</span>
                  </div>
                  <p className="font-body text-hunter-700 mb-4 line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-hunter-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-hunter-800 mb-4">
              Our Impact
            </h2>
            <p className="font-body text-lg text-hunter-600 max-w-2xl mx-auto">
              Numbers that reflect our commitment to excellence
            </p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="font-heading text-5xl text-hunter-600 mb-2">
                86+
              </div>
              <div className="font-body text-hunter-700">Projects Completed</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="font-heading text-5xl text-hunter-600 mb-2">34</div>
              <div className="font-body text-hunter-700">Residential</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="font-heading text-5xl text-hunter-600 mb-2">25</div>
              <div className="font-body text-hunter-700">Commercial</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <div className="font-heading text-5xl text-hunter-600 mb-2">17</div>
              <div className="font-body text-hunter-700">Institutional</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-hunter-800 text-white relative overflow-hidden">
        <GridPattern className="opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl md:text-5xl mb-6">
              Start Your Project
            </h2>
            <p className="font-body text-xl text-hunter-100 mb-8 max-w-2xl mx-auto">
              Let's create something remarkable together. Contact us to discuss your
              architectural needs.
            </p>
            <Link
              href="/contact"
              className="bg-white text-hunter-800 px-8 py-4 rounded-md hover:bg-hunter-50 transition-colors font-body font-medium inline-flex items-center"
            >
              Get Started <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
