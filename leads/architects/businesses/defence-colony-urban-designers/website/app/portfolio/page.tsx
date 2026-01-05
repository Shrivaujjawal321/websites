"use client";

import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import Link from "next/link";
import { Building2, Home, Building, GraduationCap } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      title: "Luxury Hotel Complex",
      category: "Hospitality Design",
      location: "Connaught Place",
      area: "15,000 sq.ft",
      year: "2023",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    },
    {
      title: "Eco-Friendly Residence",
      category: "Sustainable Architecture",
      location: "Defence Colony",
      area: "5,000 sq.ft",
      year: "2023",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    },
    {
      title: "Corporate Office Tower",
      category: "Commercial Spaces",
      location: "Connaught Place",
      area: "25,000 sq.ft",
      year: "2022",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    },
    {
      title: "Medical Wellness Center",
      category: "Healthcare Architecture",
      location: "Delhi NCR",
      area: "12,000 sq.ft",
      year: "2022",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
    },
    {
      title: "Modern Villa",
      category: "Residential",
      location: "South Delhi",
      area: "8,000 sq.ft",
      year: "2021",
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&h=600&fit=crop",
    },
    {
      title: "Boutique Restaurant",
      category: "Hospitality Design",
      location: "Khan Market",
      area: "3,500 sq.ft",
      year: "2021",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
    },
  ];

  const categories = [
    { name: "All Projects", icon: Building2, count: 82 },
    { name: "Residential", icon: Home, count: 32 },
    { name: "Commercial", icon: Building, count: 24 },
    { name: "Institutional", icon: GraduationCap, count: 16 },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section with Animated Grid Pattern */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-slate-purple-800 to-slate-purple-900 text-white overflow-hidden">
        <AnimatedGridPattern
          width={50}
          height={50}
          numSquares={30}
          maxOpacity={0.2}
          className="opacity-50"
          colors={["#9370db", "#af9fc3", "#c3b7d2"]}
        />
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-sora">
            Our Portfolio
          </h1>
          <p className="text-xl md:text-2xl text-slate-purple-200 max-w-3xl mx-auto font-mulish">
            Explore our recent projects showcasing innovation and excellence
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-slate-purple-50 to-white p-6 rounded-xl border border-slate-purple-200 hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <Icon className="text-amethyst mb-3" size={32} />
                  <h3 className="text-lg font-semibold text-slate-purple-800 mb-1 font-sora">
                    {category.name}
                  </h3>
                  <p className="text-slate-purple-600 font-mulish">{category.count} projects</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gradient-to-br from-slate-purple-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-purple-800 mb-4 font-sora">
              Featured Projects
            </h2>
            <p className="text-xl text-slate-purple-600 font-mulish">
              A showcase of our finest work
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-purple-100"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-sm font-semibold text-slate-purple-800 font-mulish">
                      {project.year}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-sm text-amethyst font-semibold mb-2 font-mulish">
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-purple-800 mb-3 font-sora">
                    {project.title}
                  </h3>
                  <div className="space-y-2 text-slate-purple-600 font-mulish">
                    <p className="flex items-center space-x-2">
                      <span className="text-sm">📍</span>
                      <span>{project.location}</span>
                    </p>
                    <p className="flex items-center space-x-2">
                      <span className="text-sm">📐</span>
                      <span>{project.area}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-slate-purple-600 font-mulish text-lg">
              Showing 6 of 82+ completed projects
            </p>
          </div>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-gradient-to-br from-slate-purple-800 to-slate-purple-900 rounded-2xl p-12 text-white">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 font-sora">
                Project Portfolio Overview
              </h2>
              <p className="text-xl text-slate-purple-200 font-mulish">
                14 years of excellence in architectural design
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { label: "Total Projects", value: "82+" },
                { label: "Total Area", value: "155,156 sq.ft" },
                { label: "Happy Clients", value: "78+" },
                { label: "Awards Won", value: "3" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold mb-2 font-sora">
                    {stat.value}
                  </div>
                  <div className="text-slate-purple-200 font-mulish">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-slate-purple-50 to-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-purple-800 mb-4 font-sora">
            Start Your Project Today
          </h2>
          <p className="text-xl text-slate-purple-600 mb-8 font-mulish max-w-2xl mx-auto">
            Let's collaborate to create spaces that inspire and endure
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-gradient-to-r from-slate-purple to-amethyst text-white rounded-lg font-mulish font-semibold text-lg hover:shadow-xl transition-all duration-300"
          >
            Get in Touch →
          </Link>
        </div>
      </section>
    </main>
  );
}
