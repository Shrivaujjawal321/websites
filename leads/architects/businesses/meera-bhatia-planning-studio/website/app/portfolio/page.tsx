"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { ArrowRight, MapPin, Calendar } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      title: "Green Valley Corporate Campus",
      category: "Commercial",
      location: "Malviya Nagar, Delhi",
      year: "2023",
      area: "45,000 sq.ft",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
      description: "Sustainable corporate campus featuring energy-efficient design and green building principles.",
    },
    {
      title: "Sunrise Medical Center",
      category: "Healthcare",
      location: "South Delhi",
      year: "2023",
      area: "32,000 sq.ft",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
      description: "State-of-the-art medical facility designed for optimal patient care and operational efficiency.",
    },
    {
      title: "Heritage Villa Restoration",
      category: "Residential",
      location: "Hauz Khas, Delhi",
      year: "2022",
      area: "8,500 sq.ft",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      description: "Careful restoration of a heritage property blending modern amenities with traditional aesthetics.",
    },
    {
      title: "Tech Hub Innovation Center",
      category: "Commercial",
      location: "Gurgaon",
      year: "2022",
      area: "65,000 sq.ft",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
      description: "Contemporary workspace designed to foster innovation and collaboration.",
    },
    {
      title: "Wellness Retreat Spa",
      category: "Healthcare",
      location: "Vasant Kunj, Delhi",
      year: "2021",
      area: "18,000 sq.ft",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
      description: "Tranquil wellness center combining therapeutic design with natural elements.",
    },
    {
      title: "Urban Living Apartments",
      category: "Residential",
      location: "Greater Kailash, Delhi",
      year: "2021",
      area: "52,000 sq.ft",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      description: "Modern residential complex with sustainable features and community spaces.",
    },
  ];

  const categories = ["All", "Commercial", "Healthcare", "Residential"];
  const [selectedCategory, setSelectedCategory] = React.useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="pt-20">
      {/* Hero Section with Animated Grid */}
      <section className="relative py-32 bg-primary-light overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl md:text-6xl text-primary-deep mb-6">
              Our Portfolio
            </h1>
            <p className="font-body text-xl text-gray-700 max-w-3xl mx-auto">
              Explore our collection of projects showcasing innovation, excellence, and thoughtful design across diverse sectors.
            </p>
          </motion.div>
        </div>

        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
            "fill-primary/30 stroke-primary/30"
          )}
        />
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "px-6 py-2 font-body rounded-full transition-all duration-200",
                  selectedCategory === category
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-primary-light"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-lg mb-4 aspect-[4/3] bg-gray-200">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="font-body text-white text-sm">
                      {project.description}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading text-2xl text-primary-deep group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm font-body text-gray-600">
                    <span className="px-3 py-1 bg-primary-light text-primary rounded-full">
                      {project.category}
                    </span>
                    <span>{project.area}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm font-body text-gray-500">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {project.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {project.year}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "39+", label: "Projects Completed" },
              { number: "255K+", label: "Square Feet" },
              { number: "17", label: "Years of Experience" },
              { number: "2", label: "Awards Won" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-heading text-4xl md:text-5xl mb-2">
                  {stat.number}
                </div>
                <div className="font-body text-primary-light">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary-deep to-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl md:text-5xl mb-6">
              Ready to Create Your Project?
            </h2>
            <p className="font-body text-xl mb-8 text-primary-light">
              Let's collaborate to bring your architectural vision to life with the same excellence you see here.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary font-body text-lg rounded-md hover:bg-primary-light transition-colors duration-200"
            >
              Start Your Project <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
