"use client";

import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { MapPin } from "lucide-react";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Modern Family Residence",
      category: "Residential",
      location: "Defence Colony",
      image: "/placeholder-project-1.jpg",
      description: "A contemporary family home blending modern aesthetics with traditional values.",
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      location: "Delhi",
      image: "/placeholder-project-2.jpg",
      description: "Innovative workspace designed for collaboration and productivity.",
    },
    {
      title: "Boutique Office",
      category: "Commercial",
      location: "Gurgaon",
      image: "/placeholder-project-3.jpg",
      description: "Elegant office space with emphasis on natural light and flexibility.",
    },
    {
      title: "Luxury Apartment",
      category: "Residential",
      location: "Noida",
      image: "/placeholder-project-4.jpg",
      description: "High-end residential interior showcasing refined taste and comfort.",
    },
    {
      title: "Healthcare Facility",
      category: "Healthcare",
      location: "Delhi NCR",
      image: "/placeholder-project-5.jpg",
      description: "Patient-centric healthcare architecture promoting healing and well-being.",
    },
    {
      title: "Garden Villa",
      category: "Residential",
      location: "Greater Kailash",
      image: "/placeholder-project-6.jpg",
      description: "Landscape architecture integrating nature with built environment.",
    },
  ];

  return (
    <>
      {/* Hero Section with Animated Grid Pattern */}
      <section className="relative pt-32 pb-20 bg-dark-500 overflow-hidden">
        <AnimatedGridPattern
          width={40}
          height={40}
          numSquares={30}
          maxOpacity={0.3}
          duration={3}
          repeatDelay={1}
          className="opacity-50"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Our Portfolio
          </h1>
          <p className="text-xl text-mustard-500 max-w-3xl mx-auto">
            Explore our collection of 67+ projects spanning residential, commercial, and institutional architecture
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-dark-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <article
                key={index}
                className="group bg-dark-500 border border-mustard-500/20 rounded-xl overflow-hidden hover:border-mustard-500/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                {/* Project Image Placeholder */}
                <div className="relative h-64 bg-gradient-to-br from-mustard-500/20 to-ochre-500/20 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-mustard-500/30 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <MapPin className="w-8 h-8 text-mustard-500" />
                      </div>
                      <p className="text-white/60 text-sm">Project Image</p>
                    </div>
                  </div>
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-dark-500/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <p className="text-white text-sm px-4 text-center">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-mustard-500 transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center justify-between text-sm text-white/60">
                    <span className="text-mustard-500">{project.category}</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {project.location}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Project Categories */}
      <section className="py-20 bg-dark-500/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">
            Project Distribution
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-dark-500 border border-mustard-500/20 rounded-xl">
              <div className="text-5xl font-bold text-mustard-500 mb-2">26</div>
              <div className="text-white/70">Residential Projects</div>
            </div>
            <div className="text-center p-8 bg-dark-500 border border-mustard-500/20 rounded-xl">
              <div className="text-5xl font-bold text-mustard-500 mb-2">20</div>
              <div className="text-white/70">Commercial Projects</div>
            </div>
            <div className="text-center p-8 bg-dark-500 border border-mustard-500/20 rounded-xl">
              <div className="text-5xl font-bold text-mustard-500 mb-2">13</div>
              <div className="text-white/70">Institutional Projects</div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 bg-dark-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            Our Expertise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "Residential Architecture",
              "Commercial Spaces",
              "Institutional Buildings",
              "Healthcare Facilities",
              "Landscape Design",
              "Interior Architecture",
              "Urban Planning",
              "Renovation & Restoration",
            ].map((capability, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-4 bg-dark-500 border border-mustard-500/20 rounded-lg"
              >
                <div className="w-2 h-2 bg-mustard-500 rounded-full" />
                <span className="text-white/80">{capability}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark-500/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Start Your Project Today
          </h2>
          <p className="text-lg text-white/70 mb-8">
            Let&apos;s discuss how we can bring your architectural vision to life
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-mustard-500 text-dark-500 font-semibold rounded-lg hover:bg-ochre-500 transition-all duration-300 hover:scale-105"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </>
  );
}
