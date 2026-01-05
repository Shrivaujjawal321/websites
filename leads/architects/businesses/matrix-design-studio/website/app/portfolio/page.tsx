"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Building2, Home, School, MapPin, Calendar } from "lucide-react";

export default function PortfolioPage() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Residential", "Commercial", "Hospitality", "Institutional"];

  const projects = [
    {
      title: "Luxury Villa Mayur Vihar",
      category: "Residential",
      location: "Mayur Vihar, Delhi",
      year: "2023",
      area: "5,400 sq.ft",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      description:
        "Contemporary villa design featuring sustainable materials and natural light optimization.",
    },
    {
      title: "Boutique Hotel Design",
      category: "Hospitality",
      location: "Delhi NCR",
      year: "2022",
      area: "12,000 sq.ft",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      description:
        "Modern hospitality design creating memorable guest experiences through thoughtful architecture.",
    },
    {
      title: "Corporate Office Renovation",
      category: "Commercial",
      location: "Mayur Vihar, Delhi",
      year: "2023",
      area: "8,500 sq.ft",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
      description:
        "Eco-friendly office design with open spaces and sustainable features.",
    },
    {
      title: "Modern Family Home",
      category: "Residential",
      location: "Delhi NCR",
      year: "2022",
      area: "4,200 sq.ft",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
      description:
        "Urban residence blending traditional values with modern aesthetics.",
    },
    {
      title: "Educational Institute",
      category: "Institutional",
      location: "Mayur Vihar, Delhi",
      year: "2021",
      area: "15,000 sq.ft",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
      description:
        "Innovative educational facility designed for collaborative learning.",
    },
    {
      title: "Penthouse Apartment",
      category: "Residential",
      location: "Delhi NCR",
      year: "2023",
      area: "3,800 sq.ft",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      description:
        "Luxury penthouse with panoramic views and contemporary interiors.",
    },
    {
      title: "Restaurant & Lounge",
      category: "Hospitality",
      location: "Mayur Vihar, Delhi",
      year: "2022",
      area: "6,500 sq.ft",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
      description:
        "Modern dining space with immersive ambiance and functional layout.",
    },
    {
      title: "Retail Showroom",
      category: "Commercial",
      location: "Delhi NCR",
      year: "2021",
      area: "7,200 sq.ft",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
      description:
        "Contemporary retail space designed to enhance customer experience.",
    },
    {
      title: "Sustainable Residence",
      category: "Residential",
      location: "Mayur Vihar, Delhi",
      year: "2023",
      area: "4,900 sq.ft",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      description:
        "Green building featuring solar panels, rainwater harvesting, and passive cooling.",
    },
    {
      title: "Community Center",
      category: "Institutional",
      location: "Delhi NCR",
      year: "2022",
      area: "10,000 sq.ft",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
      description:
        "Multi-purpose community facility fostering social interaction.",
    },
    {
      title: "Office Complex",
      category: "Commercial",
      location: "Mayur Vihar, Delhi",
      year: "2021",
      area: "18,000 sq.ft",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
      description:
        "Modern office complex with sustainable design and smart features.",
    },
    {
      title: "Heritage Restoration",
      category: "Residential",
      location: "Delhi NCR",
      year: "2022",
      area: "5,600 sq.ft",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
      description:
        "Sensitive restoration blending historic charm with modern comfort.",
    },
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-6 bg-gradient-to-br from-mint-50 via-white to-seafoam-50 dark:from-dark-950 dark:via-dark-900 dark:to-dark-800">
        <div className="container mx-auto max-w-6xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 font-righteous bg-gradient-to-r from-seafoam-600 to-mint-600 dark:from-mint-300 dark:to-seafoam-300 bg-clip-text text-transparent">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-dark-700 dark:text-mint-100 font-asap">
              Discover our latest projects showcasing innovation and excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 md:px-6 bg-seafoam-600 dark:bg-dark-800">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "47+", label: "Projects Completed" },
              { value: "18", label: "Residential" },
              { value: "14", label: "Commercial" },
              { value: "9", label: "Institutional" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2 font-righteous text-white dark:text-mint-300">
                  {stat.value}
                </div>
                <div className="text-white/90 dark:text-mint-100 font-asap">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 px-4 md:px-6 bg-white dark:bg-dark-950 border-b border-seafoam-200/30 dark:border-mint-300/20">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-3 rounded-full font-asap font-semibold transition-all ${
                  filter === category
                    ? "bg-seafoam-600 text-white dark:bg-mint-300 dark:text-dark-900"
                    : "bg-mint-50 text-dark-700 hover:bg-mint-100 dark:bg-dark-900 dark:text-mint-100 dark:hover:bg-dark-800"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-4 md:px-6 bg-gradient-to-b from-white to-mint-50/30 dark:from-dark-950 dark:to-dark-900">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group bg-white dark:bg-dark-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-seafoam-200/30 dark:border-mint-300/20"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-dark-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 rounded-full text-sm font-semibold bg-seafoam-600 text-white dark:bg-mint-300 dark:text-dark-900 font-asap">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 font-righteous text-dark-900 dark:text-mint-300 group-hover:text-seafoam-600 dark:group-hover:text-mint-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-dark-700 dark:text-mint-100 mb-4 font-asap">
                    {project.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-dark-600 dark:text-mint-200 font-asap">
                      <MapPin className="w-4 h-4 mr-2 text-seafoam-600 dark:text-mint-300" />
                      {project.location}
                    </div>
                    <div className="flex items-center text-sm text-dark-600 dark:text-mint-200 font-asap">
                      <Calendar className="w-4 h-4 mr-2 text-seafoam-600 dark:text-mint-300" />
                      {project.year}
                    </div>
                    <div className="flex items-center text-sm text-dark-600 dark:text-mint-200 font-asap">
                      <Building2 className="w-4 h-4 mr-2 text-seafoam-600 dark:text-mint-300" />
                      {project.area}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* No Results */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-xl text-dark-600 dark:text-mint-200 font-asap">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Project Types */}
      <section className="py-20 px-4 md:px-6 bg-white dark:bg-dark-950">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-righteous text-dark-900 dark:text-mint-300">
              What We Build
            </h2>
            <p className="text-lg text-dark-700 dark:text-mint-100 font-asap">
              From residential homes to commercial spaces, we create exceptional
              architecture
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Home,
                title: "Residential",
                count: "18 Projects",
                description:
                  "Homes, villas, apartments, and residential complexes",
              },
              {
                icon: Building2,
                title: "Commercial",
                count: "14 Projects",
                description:
                  "Offices, retail spaces, showrooms, and business centers",
              },
              {
                icon: School,
                title: "Institutional",
                count: "9 Projects",
                description:
                  "Educational facilities, community centers, and public spaces",
              },
            ].map((type, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-mint-50 to-seafoam-50 dark:from-dark-900 dark:to-dark-800 p-8 rounded-2xl border border-seafoam-200/30 dark:border-mint-300/20 text-center"
              >
                <type.icon className="w-16 h-16 mx-auto mb-4 text-seafoam-600 dark:text-mint-300" />
                <h3 className="text-2xl font-bold mb-2 font-righteous text-dark-900 dark:text-mint-300">
                  {type.title}
                </h3>
                <p className="text-seafoam-600 dark:text-mint-400 font-semibold mb-3 font-asap">
                  {type.count}
                </p>
                <p className="text-dark-700 dark:text-mint-100 font-asap">
                  {type.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-6 bg-gradient-to-br from-seafoam-600 to-mint-600 dark:from-dark-950 dark:to-seafoam-900">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-righteous text-white dark:text-mint-300">
              Let&apos;s Build Your Dream Project
            </h2>
            <p className="text-xl mb-8 text-white/90 dark:text-mint-100 font-asap">
              Ready to transform your vision into reality? Contact us to discuss
              your project.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white text-seafoam-600 hover:bg-mint-50 dark:bg-mint-300 dark:text-dark-900 dark:hover:bg-mint-400 px-8 py-6 text-lg font-asap"
            >
              <Link href="/contact">Start Your Project →</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
