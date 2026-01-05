"use client";

import type { Metadata } from "next";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { Building2, Home, School, ShoppingBag, MapPin, Calendar } from "lucide-react";
import { useState } from "react";

export default function PortfolioPage() {
  const [selectedFilter, setSelectedFilter] = useState("All");

  const projects = [
    {
      id: 1,
      title: "Urban Hub Complex",
      category: "Commercial",
      location: "Karol Bagh, Delhi",
      year: "2023",
      area: "15,000 sq.ft",
      description:
        "A modern mixed-use development featuring retail and office spaces with sustainable design elements.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    },
    {
      id: 2,
      title: "Serene Residence",
      category: "Residential",
      location: "Greater Kailash, Delhi",
      year: "2023",
      area: "8,500 sq.ft",
      description:
        "Contemporary family home blending minimalist aesthetics with functional living spaces.",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    },
    {
      id: 3,
      title: "Knowledge Center",
      category: "Institutional",
      location: "South Delhi",
      year: "2022",
      area: "25,000 sq.ft",
      description:
        "Educational facility designed to promote collaborative learning and sustainable practices.",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
    },
    {
      id: 4,
      title: "Green Valley Villas",
      category: "Residential",
      location: "Gurgaon",
      year: "2022",
      area: "12,000 sq.ft",
      description:
        "Eco-friendly villa complex with rainwater harvesting and solar energy integration.",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    },
    {
      id: 5,
      title: "Retail Plaza",
      category: "Commercial",
      location: "Rajouri Garden, Delhi",
      year: "2021",
      area: "18,500 sq.ft",
      description:
        "Contemporary shopping destination with innovative facade design and customer-centric spaces.",
      image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80",
    },
    {
      id: 6,
      title: "Innovation Campus",
      category: "Institutional",
      location: "Noida",
      year: "2021",
      area: "32,000 sq.ft",
      description:
        "Technology campus featuring flexible workspaces and state-of-the-art infrastructure.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    },
    {
      id: 7,
      title: "Heritage Revival",
      category: "Residential",
      location: "Karol Bagh, Delhi",
      year: "2020",
      area: "6,500 sq.ft",
      description:
        "Restoration and modernization of a heritage property maintaining original character.",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    },
    {
      id: 8,
      title: "Corporate Tower",
      category: "Commercial",
      location: "Connaught Place, Delhi",
      year: "2020",
      area: "28,000 sq.ft",
      description:
        "Modern office building with energy-efficient systems and flexible floor plates.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    },
  ];

  const categories = ["All", "Residential", "Commercial", "Institutional"];

  const filteredProjects =
    selectedFilter === "All"
      ? projects
      : projects.filter((project) => project.category === selectedFilter);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Residential":
        return Home;
      case "Commercial":
        return ShoppingBag;
      case "Institutional":
        return School;
      default:
        return Building2;
    }
  };

  return (
    <div className="min-h-screen bg-dark">
      {/* Hero Section with Dotted Surface */}
      <section className="relative py-24 bg-dark-light border-b border-amber/20 overflow-hidden min-h-[60vh] flex items-center justify-center">
        <DottedSurface className="opacity-30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6">
            Our Portfolio
          </h1>
          <p className="font-body text-xl text-gray-400 max-w-2xl mx-auto">
            Explore our collection of completed projects showcasing innovation and excellence
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-dark sticky top-20 z-40 border-b border-amber/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedFilter(category)}
                className={`px-6 py-3 rounded-lg font-body font-bold transition-all duration-300 ${
                  selectedFilter === category
                    ? "bg-gradient-to-r from-amber to-gold text-dark"
                    : "bg-dark-light text-gray-400 border border-amber/20 hover:border-amber/60 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => {
              const CategoryIcon = getCategoryIcon(project.category);
              return (
                <div
                  key={project.id}
                  className="group bg-dark-light border border-amber/20 rounded-lg overflow-hidden hover:border-amber/60 transition-all duration-300 hover:shadow-lg hover:shadow-amber/10"
                >
                  <div className="relative h-64 overflow-hidden bg-dark">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-amber text-dark px-3 py-1 rounded-full font-body text-sm font-bold">
                      {project.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-heading text-2xl font-bold text-white group-hover:text-amber transition-colors">
                        {project.title}
                      </h3>
                      <CategoryIcon className="w-6 h-6 text-amber flex-shrink-0 ml-2" />
                    </div>
                    <p className="font-body text-gray-400 mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="space-y-2 font-body text-sm text-gray-500">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 text-amber mr-2" />
                        {project.location}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 text-amber mr-2" />
                          {project.year}
                        </div>
                        <div className="text-amber font-bold">{project.area}</div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-12 text-center">
            Project Impact
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="font-heading text-5xl font-bold text-amber mb-2">56+</div>
              <div className="font-body text-gray-400">Total Projects</div>
            </div>
            <div className="text-center">
              <div className="font-heading text-5xl font-bold text-amber mb-2">97,901</div>
              <div className="font-body text-gray-400">Sq.Ft Designed</div>
            </div>
            <div className="text-center">
              <div className="font-heading text-5xl font-bold text-amber mb-2">16+</div>
              <div className="font-body text-gray-400">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="font-heading text-5xl font-bold text-amber mb-2">5</div>
              <div className="font-body text-gray-400">Awards Won</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
