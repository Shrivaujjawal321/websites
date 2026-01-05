"use client";

import { DottedSurface } from "@/components/ui/dotted-surface";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import Link from "next/link";

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Commercial", "Residential", "Heritage", "Landscape"];

  const projects = [
    {
      title: "Modern Corporate Office",
      category: "Commercial",
      year: "2024",
      description: "A contemporary workspace designed for innovation and collaboration",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    },
    {
      title: "Luxury Penthouse",
      category: "Residential",
      year: "2024",
      description: "Elegant urban living with panoramic city views",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    },
    {
      title: "Historic Building Restoration",
      category: "Heritage",
      year: "2023",
      description: "Preserving architectural heritage for future generations",
      image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&q=80",
    },
    {
      title: "Retail Flagship Store",
      category: "Commercial",
      year: "2024",
      description: "Brand-centric design that creates memorable shopping experiences",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    },
    {
      title: "Contemporary Villa",
      category: "Residential",
      year: "2023",
      description: "Minimalist design harmonizing with natural surroundings",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    },
    {
      title: "Urban Garden Design",
      category: "Landscape",
      year: "2024",
      description: "Creating green oases in the heart of the city",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    },
    {
      title: "Museum Renovation",
      category: "Heritage",
      year: "2023",
      description: "Modernizing facilities while respecting historical integrity",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    },
    {
      title: "Smart Home Design",
      category: "Residential",
      year: "2024",
      description: "Technology-integrated living spaces for modern families",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    },
    {
      title: "Restaurant & Bar",
      category: "Commercial",
      year: "2024",
      description: "Atmospheric dining experience with industrial chic aesthetics",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    },
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <>
      {/* Hero Section with Dotted Surface */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-white dark:bg-dark-950">
        <DottedSurface className="opacity-30" />
        <div className="container mx-auto px-4 relative z-10 text-center pt-20">
          <h1 className="text-5xl md:text-7xl font-bold text-dark-900 dark:text-sky-50 mb-6">
            Our <span className="text-gradient-azure">Portfolio</span>
          </h1>
          <p className="text-xl text-dark-600 dark:text-sky-200 max-w-2xl mx-auto">
            Explore our collection of architectural projects that showcase our
            commitment to design excellence
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-sky-50 dark:bg-dark-900 sticky top-20 z-40 border-b border-azure/10">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  activeFilter === filter
                    ? "bg-azure text-white shadow-lg"
                    : "bg-white dark:bg-dark-800 text-dark-700 dark:text-sky-200 hover:bg-azure/10"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white dark:bg-dark-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/95 via-dark-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 bg-azure rounded-full text-sm font-medium">
                        {project.category}
                      </span>
                      <span className="text-sm text-sky-200">{project.year}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-sky-200 text-sm">{project.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-dark-600 dark:text-sky-200">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-azure text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">56+</div>
              <div className="text-sky-100">Projects Completed</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">11</div>
              <div className="text-sky-100">Years Experience</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">100%</div>
              <div className="text-sky-100">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">9</div>
              <div className="text-sky-100">Team Members</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark-950 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Let's Create Something Amazing</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-sky-200">
            Ready to start your own architectural journey? Contact us to discuss your
            project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/contact">Start Your Project</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-dark-950"
            >
              <Link href="/services">View Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
