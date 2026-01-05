"use client";

import Image from "next/image";
import { useState } from "react";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { cn } from "@/lib/utils";

const projects = [
  {
    id: 1,
    title: "Modern Family Residence",
    category: "Residential",
    location: "Defence Colony",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    description: "A contemporary family home blending modern aesthetics with traditional warmth.",
  },
  {
    id: 2,
    title: "Corporate Headquarters",
    category: "Commercial",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
    description: "Innovative office space designed for collaboration and productivity.",
  },
  {
    id: 3,
    title: "Boutique Office",
    category: "Commercial",
    location: "Gurgaon",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
    description: "Sophisticated workspace combining functionality with elegant design.",
  },
  {
    id: 4,
    title: "Luxury Apartment",
    category: "Residential",
    location: "Noida",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    description: "High-end residential design with panoramic views and premium finishes.",
  },
  {
    id: 5,
    title: "International School",
    category: "Educational",
    location: "Delhi NCR",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&q=80",
    description: "Modern educational facility designed to inspire learning and creativity.",
  },
  {
    id: 6,
    title: "University Campus Building",
    category: "Educational",
    location: "Gurgaon",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80",
    description: "Academic building promoting student engagement and collaboration.",
  },
  {
    id: 7,
    title: "Penthouse Suite",
    category: "Residential",
    location: "Defence Colony",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1200&q=80",
    description: "Luxurious penthouse with custom interiors and panoramic city views.",
  },
  {
    id: 8,
    title: "Tech Campus",
    category: "Commercial",
    location: "Noida",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80",
    description: "Innovative workspace designed for the future of work.",
  },
];

const categories = ["All", "Residential", "Commercial", "Educational"];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <>
      {/* Hero Section with Dotted Surface */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-white min-h-[60vh] flex items-center justify-center">
        <DottedSurface className="opacity-30" />

        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-unna text-5xl md:text-6xl lg:text-7xl font-bold text-forest mb-6">
              Our Portfolio
            </h1>
            <p className="font-poppins text-xl md:text-2xl text-forest/80 leading-relaxed">
              Explore our collection of 50+ projects spanning residential, commercial, and institutional architecture.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-gradient-to-b from-white to-sage/5 sticky top-20 z-40 backdrop-blur-sm">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "px-6 py-3 font-poppins font-medium rounded-lg transition-all duration-300",
                  selectedCategory === category
                    ? "bg-sage text-white shadow-lg scale-105"
                    : "bg-white text-forest border border-sage/20 hover:border-sage hover:shadow-md"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-sage/5 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 bg-white"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <div className="relative h-80">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/60 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="mb-2">
                    <span className="inline-block px-3 py-1 bg-sage rounded-full text-xs font-poppins font-medium">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="font-unna text-2xl font-bold mb-2">
                    {project.title}
                  </h3>
                  <p className="font-poppins text-sm text-white/90 mb-3">
                    {project.location}
                  </p>
                  <p className="font-poppins text-sm text-white/80 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="font-poppins text-xl text-forest/60">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-sage to-eucalyptus text-white rounded-3xl p-12 md:p-16">
              <div className="text-center mb-12">
                <h2 className="font-unna text-4xl md:text-5xl font-bold mb-4">
                  Portfolio Highlights
                </h2>
                <p className="font-poppins text-lg text-white/90">
                  Two decades of architectural excellence
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="font-unna text-5xl md:text-6xl font-bold mb-2">
                    50+
                  </div>
                  <div className="font-poppins text-sm md:text-base text-white/90">
                    Projects Completed
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-unna text-5xl md:text-6xl font-bold mb-2">
                    23
                  </div>
                  <div className="font-poppins text-sm md:text-base text-white/90">
                    Years of Excellence
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-unna text-5xl md:text-6xl font-bold mb-2">
                    2
                  </div>
                  <div className="font-poppins text-sm md:text-base text-white/90">
                    Specializations
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-unna text-5xl md:text-6xl font-bold mb-2">
                    100%
                  </div>
                  <div className="font-poppins text-sm md:text-base text-white/90">
                    Client Satisfaction
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-white to-sage/5">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-unna text-4xl md:text-5xl lg:text-6xl font-bold text-forest mb-6">
              Want to See Your Project Here?
            </h2>
            <p className="font-poppins text-xl text-forest/80 mb-8">
              Let's collaborate to create something extraordinary
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-sage text-white font-poppins font-semibold rounded-lg hover:bg-eucalyptus transition-all duration-300 hover:shadow-2xl hover:scale-105"
            >
              Start Your Project
            </a>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}
