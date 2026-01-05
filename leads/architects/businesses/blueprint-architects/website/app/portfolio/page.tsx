"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Modern Residence",
      category: "Residential",
      location: "Dwarka",
      description:
        "A contemporary residential design that blends modern aesthetics with functional living spaces.",
      image: "/images/project-1.png",
      year: "2024",
    },
    {
      title: "Corporate Office",
      category: "Commercial",
      location: "Delhi",
      description:
        "A state-of-the-art commercial space designed for productivity and collaboration.",
      image: "/images/project-2.png",
      year: "2023",
    },
    {
      title: "Luxury Villa",
      category: "Residential",
      location: "Gurgaon",
      description:
        "An opulent villa featuring sophisticated design and premium finishes.",
      image: "/images/project-3.png",
      year: "2023",
    },
    {
      title: "Educational Campus",
      category: "Educational",
      location: "Dwarka",
      description:
        "A modern educational facility designed to inspire learning and creativity.",
      image: "/images/project-1.png",
      year: "2024",
    },
    {
      title: "Healthcare Center",
      category: "Healthcare",
      location: "Delhi NCR",
      description:
        "A healthcare facility designed with patient comfort and operational efficiency in mind.",
      image: "/images/project-2.png",
      year: "2023",
    },
    {
      title: "Mixed-Use Development",
      category: "Commercial",
      location: "Gurgaon",
      description:
        "A versatile mixed-use development combining residential, commercial, and recreational spaces.",
      image: "/images/project-3.png",
      year: "2022",
    },
  ];

  const categories = [
    "All",
    "Residential",
    "Commercial",
    "Educational",
    "Healthcare",
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-navy-50 to-cobalt-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-navy-900 mb-6">
              Our Portfolio
            </h1>
            <p className="font-sans text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Explore our collection of architectural excellence spanning
              residential, commercial, educational, and healthcare projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "57+", label: "Projects Completed" },
              { value: "18", label: "Years Experience" },
              { value: "13", label: "Team Members" },
              { value: "100%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-serif text-4xl md:text-5xl font-bold text-cobalt-500 mb-2">
                  {stat.value}
                </div>
                <div className="font-sans text-sm md:text-base text-gray-600">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-cobalt-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {project.year}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="inline-block px-3 py-1 bg-navy-100 text-navy-700 text-xs font-semibold rounded-full">
                      {project.category}
                    </span>
                    <span className="text-gray-500 text-sm">
                      {project.location}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-navy-900 mb-3 group-hover:text-cobalt-600 transition-colors">
                    {project.title}
                  </h3>

                  <p className="font-sans text-base text-gray-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-navy-900 via-navy-800 to-cobalt-900 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Ready to Create Your Masterpiece?
            </h2>
            <p className="font-sans text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's collaborate to bring your architectural vision to life with
              the same excellence showcased in our portfolio
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-white text-navy-900 hover:bg-gray-100 font-semibold px-8 py-6 text-lg"
                >
                  Start Your Project
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link href="/services">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-navy-900 font-semibold px-8 py-6 text-lg"
                >
                  Our Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
