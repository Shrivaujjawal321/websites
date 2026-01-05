"use client";

import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { Building2, Calendar, MapPin } from "lucide-react";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Commercial Excellence",
      category: "Commercial",
      year: "2024",
      location: "Delhi NCR",
      description:
        "Modern commercial space with sustainable design principles and innovative workspace solutions.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    },
    {
      title: "Residential Harmony",
      category: "Residential",
      year: "2024",
      location: "Vasant Vihar",
      description:
        "Luxurious family home blending comfort with elegance in every detail.",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    },
    {
      title: "Urban Innovation",
      category: "Mixed Use",
      year: "2023",
      location: "Connaught Place",
      description:
        "Contemporary urban development with smart integration and sustainable features.",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    },
    {
      title: "Healthcare Facility",
      category: "Healthcare",
      year: "2023",
      location: "South Delhi",
      description:
        "State-of-the-art medical facility designed for patient comfort and operational efficiency.",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      year: "2023",
      location: "Gurgaon",
      description:
        "Modern corporate office space with collaborative work environments.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    },
    {
      title: "Luxury Residence",
      category: "Residential",
      year: "2022",
      location: "Golf Links",
      description:
        "Contemporary luxury home with premium finishes and smart home integration.",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    },
  ];

  return (
    <>
      {/* Hero Section with Animated Grid */}
      <section className="relative h-screen w-full overflow-hidden bg-midnight">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.3}
          duration={3}
          repeatDelay={1}
          className="text-navy-light"
        />
        <div className="relative z-10 h-full flex items-center justify-center px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-light mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-light-dark max-w-2xl mx-auto">
              Explore our collection of award-winning architectural designs
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-midnight-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-midnight border border-midnight-light/20 rounded-lg overflow-hidden hover:border-navy-light transition-all duration-300 hover:shadow-xl hover:shadow-navy/20 transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-navy via-midnight to-midnight-dark">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Building2 className="w-24 h-24 text-navy-light/20" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-navy/30 text-navy-light text-xs font-medium rounded-full border border-navy-light/30">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 bg-midnight-light/10 text-light-dark text-xs font-medium rounded-full border border-midnight-light/30">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-light mb-2 group-hover:text-navy-light transition-colors">
                    {project.title}
                  </h3>

                  <div className="flex items-center gap-2 text-light-dark text-sm mb-3">
                    <MapPin className="w-4 h-4" />
                    <span>{project.location}</span>
                  </div>

                  <p className="text-light-dark text-sm line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-midnight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-light mb-4">
              Project Statistics
            </h2>
            <p className="text-light-dark text-lg">
              Numbers that showcase our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-navy-light mb-2">
                125+
              </div>
              <div className="text-light-dark">Completed Projects</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-navy-light mb-2">
                40+
              </div>
              <div className="text-light-dark">Commercial Spaces</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-navy-light mb-2">
                50+
              </div>
              <div className="text-light-dark">Residential Projects</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-navy-light mb-2">
                95%
              </div>
              <div className="text-light-dark">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-midnight-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-light mb-6">
            Ready to Create Something Amazing?
          </h2>
          <p className="text-xl text-light-dark mb-8">
            Let&apos;s discuss your project and bring your vision to life
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-navy hover:bg-navy-light transition-all duration-300 rounded-lg text-light font-jost font-medium shadow-lg"
          >
            Start Your Project
          </a>
        </div>
      </section>
    </>
  );
}
