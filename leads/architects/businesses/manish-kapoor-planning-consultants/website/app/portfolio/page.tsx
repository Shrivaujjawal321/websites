"use client";

import { useState } from "react";
import Link from "next/link";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { ArrowRight, MapPin, Calendar, Maximize } from "lucide-react";

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Projects" },
    { id: "healthcare", name: "Healthcare" },
    { id: "hospitality", name: "Hospitality" },
    { id: "residential", name: "Residential" },
    { id: "commercial", name: "Commercial" },
  ];

  const projects = [
    {
      id: 1,
      title: "Modern Healthcare Facility",
      category: "healthcare",
      location: "Vasant Kunj, Delhi",
      year: "2023",
      area: "15,000 sq.ft",
      description: "A state-of-the-art healthcare facility designed for optimal patient care and operational efficiency.",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
    },
    {
      id: 2,
      title: "Luxury Boutique Hotel",
      category: "hospitality",
      location: "South Delhi",
      year: "2023",
      area: "20,000 sq.ft",
      description: "A sophisticated hospitality space that creates memorable guest experiences through thoughtful design.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    },
    {
      id: 3,
      title: "Contemporary Residence",
      category: "residential",
      location: "Vasant Kunj, Delhi",
      year: "2022",
      area: "8,500 sq.ft",
      description: "A modern family home that seamlessly blends indoor and outdoor living spaces.",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    },
    {
      id: 4,
      title: "Medical Center",
      category: "healthcare",
      location: "Delhi NCR",
      year: "2022",
      area: "12,000 sq.ft",
      description: "A comprehensive medical center designed with patient comfort and staff efficiency in mind.",
      image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&q=80",
    },
    {
      id: 5,
      title: "Urban Villa",
      category: "residential",
      location: "Vasant Kunj, Delhi",
      year: "2021",
      area: "10,000 sq.ft",
      description: "A luxurious urban villa featuring contemporary architecture and sustainable design principles.",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    },
    {
      id: 6,
      title: "Corporate Office",
      category: "commercial",
      location: "South Delhi",
      year: "2021",
      area: "18,000 sq.ft",
      description: "A dynamic workspace designed to foster collaboration and productivity.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    },
    {
      id: 7,
      title: "Resort & Spa",
      category: "hospitality",
      location: "Delhi NCR",
      year: "2020",
      area: "25,000 sq.ft",
      description: "A tranquil retreat that harmonizes with its natural surroundings.",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    },
    {
      id: 8,
      title: "Penthouse Renovation",
      category: "residential",
      location: "Vasant Kunj, Delhi",
      year: "2020",
      area: "6,500 sq.ft",
      description: "A complete transformation of a luxury penthouse with panoramic city views.",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    },
  ];

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="min-h-screen pt-20 relative">
      {/* Dotted Surface Background */}
      <DottedSurface className="fixed inset-0 z-0 opacity-30" />

      {/* Hero Section */}
      <section className="relative py-20 px-4 z-10">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-arvo text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Our Portfolio
          </h1>
          <p className="font-lato text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our collection of completed projects showcasing innovation and excellence
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="relative py-8 px-4 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-lato font-semibold transition-all duration-200 ${
                  selectedCategory === category.id
                    ? "bg-cerulean-600 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-cerulean-50 border border-gray-200"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="relative py-12 px-4 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cerulean-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-2 text-white text-sm font-lato mb-2">
                        <Maximize className="h-4 w-4" />
                        <span>{project.area}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-cerulean-50 text-cerulean-600 rounded-full text-xs font-lato font-semibold uppercase">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="font-arvo text-xl font-bold text-gray-900 mb-3 group-hover:text-cerulean-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-lato text-gray-600 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin className="h-4 w-4 text-cerulean-600" />
                      <span className="font-lato">{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="h-4 w-4 text-cerulean-600" />
                      <span className="font-lato">{project.year}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 px-4 z-10 bg-white/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-arvo text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Impact
            </h2>
            <p className="font-lato text-lg text-gray-600">
              Numbers that speak for our expertise
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-cerulean-50 to-white rounded-2xl shadow-lg">
              <div className="font-arvo text-5xl font-bold text-cerulean-600 mb-2">
                30+
              </div>
              <div className="font-lato text-gray-600">Projects Completed</div>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-cerulean-50 to-white rounded-2xl shadow-lg">
              <div className="font-arvo text-5xl font-bold text-cerulean-600 mb-2">
                18
              </div>
              <div className="font-lato text-gray-600">Years Experience</div>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-cerulean-50 to-white rounded-2xl shadow-lg">
              <div className="font-arvo text-5xl font-bold text-cerulean-600 mb-2">
                129K
              </div>
              <div className="font-lato text-gray-600">Sq.Ft Designed</div>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-cerulean-50 to-white rounded-2xl shadow-lg">
              <div className="font-arvo text-5xl font-bold text-cerulean-600 mb-2">
                5
              </div>
              <div className="font-lato text-gray-600">Industry Awards</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4 z-10 bg-gradient-to-br from-cerulean-600 to-cerulean-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-arvo text-4xl md:text-5xl font-bold text-white mb-6">
            Let&apos;s Build Your Dream Project
          </h2>
          <p className="font-lato text-xl text-cerulean-50 mb-8">
            Ready to create something extraordinary? Get in touch with us today.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 bg-white text-cerulean-600 font-lato font-bold text-lg rounded-lg hover:bg-cerulean-50 transition-all duration-200 shadow-2xl hover:scale-105"
          >
            Start Your Project
            <ArrowRight className="h-6 w-6" />
          </Link>
        </div>
      </section>
    </div>
  );
}
