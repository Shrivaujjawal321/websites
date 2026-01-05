"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, MapPin, Building2, Calendar } from "lucide-react";
import { useState } from "react";

export default function PortfolioPage() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Hospitality", "Educational", "Healthcare", "Commercial", "Residential"];

  const projects = [
    {
      id: 1,
      name: "Luxury Resort & Spa",
      category: "Hospitality",
      location: "Delhi NCR",
      year: "2023",
      area: "45,000 sq.ft",
      image: "/images/project-1.jpg",
      description: "A contemporary resort featuring sustainable design and modern amenities.",
    },
    {
      id: 2,
      name: "Modern University Campus",
      category: "Educational",
      location: "Preet Vihar",
      year: "2022",
      area: "85,000 sq.ft",
      image: "/images/project-2.jpg",
      description: "State-of-the-art educational facility designed for collaborative learning.",
    },
    {
      id: 3,
      name: "Healthcare Center",
      category: "Healthcare",
      location: "Delhi",
      year: "2023",
      area: "35,000 sq.ft",
      image: "/images/project-3.jpg",
      description: "Modern healthcare facility with patient-centric design approach.",
    },
    {
      id: 4,
      name: "Corporate Office Complex",
      category: "Commercial",
      location: "Delhi NCR",
      year: "2024",
      area: "65,000 sq.ft",
      image: "/images/project-4.jpg",
      description: "Contemporary office space designed for productivity and collaboration.",
    },
    {
      id: 5,
      name: "Boutique Hotel",
      category: "Hospitality",
      location: "Preet Vihar",
      year: "2022",
      area: "28,000 sq.ft",
      image: "/images/project-5.jpg",
      description: "Intimate hotel with luxurious amenities and personalized service.",
    },
    {
      id: 6,
      name: "International School",
      category: "Educational",
      location: "Delhi NCR",
      year: "2021",
      area: "95,000 sq.ft",
      image: "/images/project-6.jpg",
      description: "Progressive school campus fostering creativity and innovation.",
    },
    {
      id: 7,
      name: "Specialty Hospital",
      category: "Healthcare",
      location: "Delhi",
      year: "2024",
      area: "55,000 sq.ft",
      image: "/images/project-7.jpg",
      description: "Advanced medical facility with cutting-edge technology.",
    },
    {
      id: 8,
      name: "Luxury Residential Complex",
      category: "Residential",
      location: "Preet Vihar",
      year: "2023",
      area: "120,000 sq.ft",
      image: "/images/project-8.jpg",
      description: "Premium residential development with modern amenities.",
    },
  ];

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 px-4 bg-gradient-to-br from-deep-plum-950 via-deep-plum-900 to-deep-plum-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-vollkorn font-bold text-gold-100 mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-gold-300/80 font-inter">
              Explore our collection of award-winning architectural projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 px-4 bg-deep-plum-900/30 sticky top-20 z-40 backdrop-blur-md border-b border-gold-600/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2.5 rounded-lg font-inter text-sm font-medium transition-all ${
                  filter === category
                    ? "bg-gold-600 text-white shadow-lg shadow-gold-600/20"
                    : "bg-deep-plum-950/50 text-gold-300 hover:bg-deep-plum-900 border border-gold-600/20"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-4 bg-deep-plum-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border-2 border-gold-600/20 hover:border-gold-600/40 transition-all bg-deep-plum-900/30"
              >
                <div className="relative h-96 bg-deep-plum-900">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-plum-950 via-deep-plum-950/70 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block px-3 py-1 bg-gold-600 text-white text-xs font-inter font-semibold rounded-full mb-3">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-vollkorn font-bold text-gold-100 mb-2">
                    {project.name}
                  </h3>
                  <p className="text-gold-200/80 font-inter text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm text-gold-300/70 font-inter">
                    <div className="flex items-center space-x-1">
                      <MapPin size={16} />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar size={16} />
                      <span>{project.year}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Building2 size={16} />
                      <span>{project.area}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-4 bg-deep-plum-900/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-gold-100 mb-4">
              Our Impact
            </h2>
            <p className="text-lg text-gold-300/80 font-inter max-w-2xl mx-auto">
              Numbers that reflect our commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "96+", label: "Projects Completed" },
              { value: "11", label: "Years Experience" },
              { value: "349K", label: "Sq.ft Built" },
              { value: "2", label: "Industry Awards" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center p-8 bg-deep-plum-950/50 border-2 border-gold-600/20 rounded-2xl"
              >
                <div className="text-4xl md:text-5xl font-vollkorn font-bold text-gold-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base font-inter text-gold-200/70">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-br from-deep-plum-900 to-deep-plum-950">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-gold-100 mb-6">
              Let&apos;s Build Your Vision
            </h2>
            <p className="text-xl text-gold-300/80 font-inter mb-10 max-w-2xl mx-auto">
              Ready to start your architectural project? We&apos;re here to help bring your ideas to life.
            </p>
            <Link href="/contact">
              <Button size="lg" className="text-lg px-10 py-7 shadow-2xl shadow-gold-600/20">
                Start Your Project
                <ArrowRight className="ml-2" size={22} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
