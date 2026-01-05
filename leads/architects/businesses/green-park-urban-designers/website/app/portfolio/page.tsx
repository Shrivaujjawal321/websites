"use client";

import { Metadata } from "next";
import Link from "next/link";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { ArrowRight, MapPin, Calendar, Layers } from "lucide-react";

export default function PortfolioPage() {
  const projects = [
    {
      id: 1,
      title: "Urban Residential Complex",
      category: "Urban Planning",
      location: "Mayur Vihar",
      year: "2024",
      area: "45,000 sq.ft",
      description: "A modern residential complex designed to promote community living with sustainable features and green spaces.",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    },
    {
      id: 2,
      title: "International School Campus",
      category: "Educational Spaces",
      location: "Delhi NCR",
      year: "2023",
      area: "78,000 sq.ft",
      description: "Innovative educational facility featuring flexible learning spaces and state-of-the-art infrastructure.",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
    },
    {
      id: 3,
      title: "Contemporary Office Interior",
      category: "Interior Architecture",
      location: "Connaught Place",
      year: "2024",
      area: "12,500 sq.ft",
      description: "Modern office space blending functionality with aesthetic appeal through minimalist design principles.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    },
    {
      id: 4,
      title: "Boutique Hotel Design",
      category: "Hospitality Design",
      location: "Greater Noida",
      year: "2023",
      area: "32,000 sq.ft",
      description: "Luxury boutique hotel creating memorable guest experiences through thoughtful architecture and design.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    },
    {
      id: 5,
      title: "Community Center",
      category: "Urban Planning",
      location: "Mayur Vihar",
      year: "2022",
      area: "28,000 sq.ft",
      description: "Multi-purpose community facility designed to serve diverse needs and promote social interaction.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    },
    {
      id: 6,
      title: "Private Residence",
      category: "Interior Architecture",
      location: "South Delhi",
      year: "2024",
      area: "6,500 sq.ft",
      description: "Elegant residential interior combining contemporary design with functional living spaces.",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    },
  ];

  const categories = ["All", "Urban Planning", "Educational Spaces", "Interior Architecture", "Hospitality Design"];

  return (
    <>
      {/* Hero Section with Animated Grid Pattern */}
      <section className="relative flex h-[500px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-lavender-50 to-white pt-20">
        <div className="z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-lavender-900 mb-6">
            Our Portfolio
          </h1>
          <p className="text-xl text-lavender-600 font-body max-w-2xl mx-auto">
            Explore our recent projects showcasing innovation and excellence in architectural design
          </p>
        </div>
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
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-lavender-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                className={cn(
                  "px-6 py-2.5 rounded-lg font-body font-medium transition-all duration-200",
                  index === 0
                    ? "bg-gradient-to-r from-lavender-600 to-violet text-white shadow-md"
                    : "bg-lavender-100 text-lavender-700 hover:bg-lavender-200"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gradient-to-br from-lavender-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-lavender-200 hover:border-lavender-400"
              >
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden bg-lavender-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 px-4 py-2 bg-gradient-to-r from-lavender-600 to-violet text-white text-sm font-body font-semibold rounded-lg">
                    {project.category}
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-2xl font-heading font-bold text-lavender-900 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-lavender-600 font-body leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-sm text-lavender-700 font-body">
                      <MapPin size={16} className="text-lavender-500" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-lavender-700 font-body">
                      <Calendar size={16} className="text-lavender-500" />
                      <span>{project.year}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-lavender-700 font-body">
                      <Layers size={16} className="text-lavender-500" />
                      <span>{project.area}</span>
                    </div>
                  </div>

                  <Link
                    href="#"
                    className="inline-flex items-center gap-2 text-violet font-body font-semibold hover:gap-3 transition-all duration-200"
                  >
                    View Details
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-lavender-900 mb-4">
              Our Impact
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-gradient-to-br from-lavender-50 to-white rounded-2xl border border-lavender-200">
              <div className="text-4xl md:text-5xl font-heading font-bold text-lavender-600 mb-2">
                114+
              </div>
              <div className="text-lavender-700 font-body">Total Projects</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-lavender-50 to-white rounded-2xl border border-lavender-200">
              <div className="text-4xl md:text-5xl font-heading font-bold text-lavender-600 mb-2">
                495K+
              </div>
              <div className="text-lavender-700 font-body">Sq.Ft Designed</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-lavender-50 to-white rounded-2xl border border-lavender-200">
              <div className="text-4xl md:text-5xl font-heading font-bold text-lavender-600 mb-2">
                13+
              </div>
              <div className="text-lavender-700 font-body">Years Experience</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-lavender-50 to-white rounded-2xl border border-lavender-200">
              <div className="text-4xl md:text-5xl font-heading font-bold text-lavender-600 mb-2">
                3
              </div>
              <div className="text-lavender-700 font-body">Awards Won</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-lavender-600 to-violet text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Have a Project in Mind?
          </h2>
          <p className="text-lg text-lavender-100 mb-8 font-body max-w-2xl mx-auto">
            Let's create something exceptional together. Contact us to discuss your vision.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-violet font-body font-semibold rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-200"
          >
            Start Your Project
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </>
  );
}
