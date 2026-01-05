"use client";

import Link from "next/link";
import { ArrowRight, MapPin, Calendar, Ruler } from "lucide-react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Modern Villa Residence",
      category: "Residential",
      location: "Model Town, Delhi",
      year: "2023",
      area: "12,500 sq.ft",
      description: "A contemporary villa design featuring sustainable materials and smart home integration, creating a perfect blend of luxury and eco-consciousness.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
    },
    {
      title: "Urban Plaza Development",
      category: "Urban Planning",
      location: "Delhi NCR",
      year: "2023",
      area: "45,000 sq.ft",
      description: "A mixed-use development transforming urban space into a vibrant community hub with retail, dining, and public gathering areas.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    },
    {
      title: "Green Office Complex",
      category: "Sustainable Architecture",
      location: "Gurgaon",
      year: "2022",
      area: "35,000 sq.ft",
      description: "LEED Gold certified office building incorporating passive cooling, solar panels, and rainwater harvesting systems.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
    },
    {
      title: "International School Campus",
      category: "Educational Spaces",
      location: "Noida",
      year: "2022",
      area: "80,000 sq.ft",
      description: "A state-of-the-art educational facility designed to foster creativity and collaborative learning through innovative spatial planning.",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
    },
    {
      title: "Luxury Apartment Complex",
      category: "Residential",
      location: "Model Town, Delhi",
      year: "2021",
      area: "55,000 sq.ft",
      description: "A high-end residential development featuring premium amenities, landscaped gardens, and contemporary architectural design.",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
    },
    {
      title: "Heritage Conservation Project",
      category: "Urban Planning",
      location: "Old Delhi",
      year: "2021",
      area: "28,000 sq.ft",
      description: "Restoration and adaptive reuse of a historic building, preserving architectural heritage while introducing modern functionality.",
      image: "https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?w=800&h=600&fit=crop",
    },
    {
      title: "Eco-Friendly Resort",
      category: "Sustainable Architecture",
      location: "Rishikesh",
      year: "2020",
      area: "42,000 sq.ft",
      description: "A sustainable resort design harmonizing with natural surroundings, featuring local materials and minimal environmental impact.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    },
    {
      title: "Community Learning Center",
      category: "Educational Spaces",
      location: "Faridabad",
      year: "2020",
      area: "32,000 sq.ft",
      description: "An inclusive educational space designed for community engagement and lifelong learning programs.",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop",
    },
  ];

  const categories = ["All", "Residential", "Urban Planning", "Sustainable Architecture", "Educational Spaces"];

  return (
    <div className="bg-white pt-20">
      {/* Hero Section with Animated Grid */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gunmetal">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-primary/30 stroke-primary/30",
          )}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6">
            Our Portfolio
          </h1>
          <p className="font-body text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our collection of exceptional projects showcasing innovation, creativity, and architectural excellence
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-secondary sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                className="px-6 py-2 font-body font-medium text-gunmetal bg-white hover:bg-primary hover:text-white transition-colors duration-200 rounded-md border border-slate/20"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-white rounded-lg overflow-hidden border-2 border-secondary hover:border-primary transition-all duration-300 shadow-sm hover:shadow-lg"
              >
                <div className="relative h-64 overflow-hidden bg-gray-200">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary text-white text-sm font-body font-medium rounded-md">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-2xl font-bold text-gunmetal mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-body text-gray-600 mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 text-primary mr-2" />
                      <span className="font-body">{project.location}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="h-4 w-4 text-primary mr-2" />
                      <span className="font-body">{project.year}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Ruler className="h-4 w-4 text-primary mr-2" />
                      <span className="font-body">{project.area}</span>
                    </div>
                  </div>
                  <button className="inline-flex items-center text-primary hover:text-slate-dark font-body font-semibold">
                    View Project Details
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gunmetal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-center mb-16">
            Our Track Record
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="font-heading text-4xl md:text-5xl font-bold text-primary mb-2">
                41+
              </div>
              <div className="font-body text-gray-300">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="font-heading text-4xl md:text-5xl font-bold text-primary mb-2">
                404K+
              </div>
              <div className="font-body text-gray-300">Sq.Ft Designed</div>
            </div>
            <div className="text-center">
              <div className="font-heading text-4xl md:text-5xl font-bold text-primary mb-2">
                20+
              </div>
              <div className="font-body text-gray-300">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="font-heading text-4xl md:text-5xl font-bold text-primary mb-2">
                5
              </div>
              <div className="font-body text-gray-300">Industry Awards</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Start Your Project Today
          </h2>
          <p className="font-body text-xl mb-8">
            Let's collaborate to create spaces that inspire and endure
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-gunmetal font-body font-semibold rounded-md hover:bg-secondary transition-colors duration-200"
          >
            Get in Touch
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
