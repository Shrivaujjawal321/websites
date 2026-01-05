"use client";

import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { MapPin, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Modern Educational Campus",
      category: "Educational Spaces",
      location: "Defence Colony, Delhi",
      year: "2023",
      area: "15,000 sq.ft",
      description: "A state-of-the-art educational facility featuring sustainable design principles and innovative learning spaces.",
      image: "/images/project-1.jpg",
    },
    {
      title: "Luxury Residential Villa",
      category: "Residential Design",
      location: "South Delhi",
      year: "2024",
      area: "8,500 sq.ft",
      description: "Contemporary villa design blending modern aesthetics with traditional comfort and sustainability.",
      image: "/images/project-2.jpg",
    },
    {
      title: "Corporate Interior Transformation",
      category: "Interior Architecture",
      location: "Connaught Place, Delhi",
      year: "2023",
      area: "12,000 sq.ft",
      description: "Complete interior renovation creating a dynamic workspace that fosters collaboration and creativity.",
      image: "/images/project-3.jpg",
    },
    {
      title: "Boutique Hotel Design",
      category: "Hospitality Design",
      location: "Hauz Khas, Delhi",
      year: "2024",
      area: "20,000 sq.ft",
      description: "Elegant boutique hotel design combining luxury with local cultural elements and sustainable practices.",
      image: "/images/project-4.jpg",
    },
    {
      title: "Green Residential Complex",
      category: "Residential Design",
      location: "Greater Kailash, Delhi",
      year: "2022",
      area: "25,000 sq.ft",
      description: "Eco-friendly residential complex with green architecture and community-focused design.",
      image: "/images/project-5.jpg",
    },
    {
      title: "Contemporary Office Space",
      category: "Interior Architecture",
      location: "Nehru Place, Delhi",
      year: "2023",
      area: "10,000 sq.ft",
      description: "Modern office interior designed for productivity and employee well-being.",
      image: "/images/project-6.jpg",
    },
  ];

  return (
    <main className="pt-20">
      {/* Hero Section with Animated Grid Pattern */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-wisteria-dark">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.3}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
          )}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-wisteria-light mb-6">
            Our Portfolio
          </h1>
          <p className="text-xl md:text-2xl text-wisteria-light/90">
            Explore our collection of award-winning architectural designs
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gradient-to-b from-wisteria-dark to-wisteria-dark/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-4xl font-heading font-bold text-wisteria-primary mb-2">41+</div>
              <div className="text-sm text-wisteria-light/70">Total Projects</div>
            </div>
            <div>
              <div className="text-4xl font-heading font-bold text-wisteria-primary mb-2">16</div>
              <div className="text-sm text-wisteria-light/70">Residential</div>
            </div>
            <div>
              <div className="text-4xl font-heading font-bold text-wisteria-primary mb-2">12</div>
              <div className="text-sm text-wisteria-light/70">Commercial</div>
            </div>
            <div>
              <div className="text-4xl font-heading font-bold text-wisteria-primary mb-2">8</div>
              <div className="text-sm text-wisteria-light/70">Institutional</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-wisteria-dark/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-wisteria-dark/60 backdrop-blur-sm border border-wisteria-primary/20 rounded-2xl overflow-hidden hover:border-wisteria-primary/60 transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-wisteria-primary/20"
              >
                {/* Project Image Placeholder */}
                <div className="relative h-64 bg-gradient-to-br from-wisteria-primary/20 to-wisteria-deep/20 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-wisteria-primary/40 text-6xl font-heading">
                      {index + 1}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-wisteria-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs px-3 py-1 bg-wisteria-primary/20 text-wisteria-primary rounded-full">
                      {project.category}
                    </span>
                    <span className="text-xs px-3 py-1 bg-wisteria-deep/20 text-wisteria-light rounded-full">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-2xl font-heading font-bold text-wisteria-light mb-3 group-hover:text-wisteria-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-wisteria-light/70 mb-4 text-sm line-clamp-2">
                    {project.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-wisteria-light/60">
                      <MapPin size={16} className="text-wisteria-primary" />
                      {project.location}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-wisteria-light/60">
                      <Calendar size={16} className="text-wisteria-primary" />
                      Area: {project.area}
                    </div>
                  </div>

                  <button className="text-wisteria-primary hover:text-wisteria-light transition-colors font-semibold text-sm flex items-center gap-1 group/btn">
                    View Details
                    <ArrowRight
                      size={16}
                      className="group-hover/btn:translate-x-1 transition-transform"
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project Highlight */}
      <section className="py-20 bg-gradient-to-b from-wisteria-dark/60 to-wisteria-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-wisteria-dark/60 backdrop-blur-sm border border-wisteria-primary/20 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-sm px-3 py-1 bg-wisteria-primary/20 text-wisteria-primary rounded-full inline-block mb-4">
                  Featured Project
                </span>
                <h2 className="text-4xl md:text-5xl font-heading font-bold text-wisteria-light mb-4">
                  Award-Winning Design
                </h2>
                <p className="text-lg text-wisteria-light/80 mb-6">
                  Our sustainable educational campus project received the IIA Award for Excellence in Architecture in 2021, showcasing our commitment to innovative and environmentally conscious design.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-wisteria-primary hover:text-wisteria-light transition-colors font-semibold"
                >
                  Discuss Your Project
                  <ArrowRight size={20} />
                </Link>
              </div>
              <div className="relative h-80 bg-gradient-to-br from-wisteria-primary/20 to-wisteria-deep/20 rounded-xl flex items-center justify-center">
                <div className="text-wisteria-primary/40 text-8xl font-heading">
                  Award
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-wisteria-dark/80 border-t border-wisteria-primary/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-wisteria-primary mb-6">
            Start Your Project Today
          </h2>
          <p className="text-xl text-wisteria-light/80 mb-8 max-w-2xl mx-auto">
            Ready to create something exceptional? Let's discuss how we can bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-wisteria-primary hover:bg-wisteria-deep text-wisteria-dark px-8 py-4 rounded-full font-body font-semibold text-lg transition-all hover:scale-105 shadow-lg shadow-wisteria-primary/50"
          >
            Get in Touch
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
}
