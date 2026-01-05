"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Filter, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

const categories = ["All", "Residential", "Commercial", "Heritage", "Landscape", "Interior"];

const projects = [
  {
    title: "Modern Villa Residence",
    category: "Residential",
    year: "2024",
    location: "Delhi NCR",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    description: "A contemporary villa blending modern aesthetics with sustainable design principles"
  },
  {
    title: "Corporate Headquarters",
    category: "Commercial",
    year: "2024",
    location: "Gurgaon",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    description: "State-of-the-art office space designed for productivity and collaboration"
  },
  {
    title: "Heritage Restoration",
    category: "Heritage",
    year: "2023",
    location: "Old Delhi",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
    description: "Careful restoration of a historical haveli preserving its cultural essence"
  },
  {
    title: "Urban Garden Plaza",
    category: "Landscape",
    year: "2024",
    location: "Noida",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    description: "Public green space integrating nature into urban environment"
  },
  {
    title: "Luxury Penthouse",
    category: "Interior",
    year: "2024",
    location: "South Delhi",
    image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80",
    description: "Opulent interior design with bespoke furniture and finishes"
  },
  {
    title: "Boutique Hotel",
    category: "Commercial",
    year: "2023",
    location: "Rajouri Garden",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    description: "Intimate hospitality space with character and charm"
  },
  {
    title: "Family Bungalow",
    category: "Residential",
    year: "2023",
    location: "Vasant Vihar",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    description: "Spacious family home with traditional elements and modern comfort"
  },
  {
    title: "Temple Garden",
    category: "Landscape",
    year: "2023",
    location: "Haridwar",
    image: "https://images.unsplash.com/photo-1588392382834-a891154bca4d?w=800&q=80",
    description: "Serene landscape design for spiritual sanctuary"
  },
  {
    title: "Colonial Bungalow",
    category: "Heritage",
    year: "2023",
    location: "Lutyens Delhi",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&q=80",
    description: "Restoration and modernization of colonial-era architecture"
  },
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-persianrose-50 via-white to-persianrose-100">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
          )}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-6xl md:text-7xl font-bold text-gray-900 mb-6"
          >
            Our <span className="text-persianrose-600">Portfolio</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Explore our collection of award-winning architectural projects
          </motion.p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-gray-200 sticky top-20 z-40 backdrop-blur-md bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Filter className="w-5 h-5 text-gray-400" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-persianrose-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-persianrose-600 to-persianrose-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-bold mb-2">150+</div>
              <div className="text-white/80">Projects Completed</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="text-5xl font-bold mb-2">40+</div>
              <div className="text-white/80">Awards Won</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="text-5xl font-bold mb-2">25+</div>
              <div className="text-white/80">Years Experience</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="text-5xl font-bold mb-2">95%</div>
              <div className="text-white/80">Client Satisfaction</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-5xl font-bold text-gray-900 mb-6">
              Have a Project in Mind?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Let's create something extraordinary together
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-persianrose-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-persianrose-700 transition-all shadow-xl hover:shadow-2xl"
            >
              Start Your Project
              <ArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function ProjectCard({ title, category, year, location, image, description }: any) {
  return (
    <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 bg-white">
      <div className="relative h-80 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <p className="text-sm mb-2">{description}</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="px-3 py-1 bg-persianrose-100 text-persianrose-700 rounded-full text-sm font-medium">
            {category}
          </span>
          <span className="text-sm text-gray-500">{year}</span>
        </div>
        <h3 className="font-heading text-2xl font-bold text-gray-900 mb-2 group-hover:text-persianrose-600 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 text-sm flex items-center gap-1">
          <span className="inline-block w-1 h-1 bg-persianrose-600 rounded-full"></span>
          {location}
        </p>
      </div>
    </div>
  );
}
