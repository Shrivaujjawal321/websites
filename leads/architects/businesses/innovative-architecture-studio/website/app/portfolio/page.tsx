"use client";

import Link from "next/link";
import { IconCloud } from "@/components/ui/animated-grid-pattern";
import { ArrowRight, Building2, Home, School } from "lucide-react";

export default function Portfolio() {
  const iconSlugs = [
    "autocad",
    "sketchup",
    "revit",
    "rhino",
    "grasshopper",
    "vray",
    "lumion",
    "enscape",
    "photoshop",
    "illustrator",
    "indesign",
    "figma",
    "blender",
    "cinema4d",
    "archicad",
  ];

  const projects = [
    {
      title: "Modern Educational Campus",
      category: "Educational Spaces",
      location: "Janakpuri, Delhi",
      description:
        "A state-of-the-art educational facility designed with sustainability and student engagement in mind. Features include natural lighting, flexible learning spaces, and green building technologies.",
      stats: { area: "45,000 sq.ft", year: "2023" },
      icon: <School size={32} />,
    },
    {
      title: "Contemporary Office Interior",
      category: "Interior Architecture",
      location: "Connaught Place, Delhi",
      description:
        "Modern office interior combining functionality with aesthetics. Open plan layout with collaborative zones, private meeting rooms, and biophilic design elements.",
      stats: { area: "12,500 sq.ft", year: "2023" },
      icon: <Building2 size={32} />,
    },
    {
      title: "Luxury Residential Villa",
      category: "Interior Architecture",
      location: "South Delhi",
      description:
        "A luxurious residential project featuring contemporary design, high-end finishes, and seamless indoor-outdoor living spaces. Custom furniture and lighting design throughout.",
      stats: { area: "8,500 sq.ft", year: "2022" },
      icon: <Home size={32} />,
    },
    {
      title: "Institute of Technology",
      category: "Educational Spaces",
      location: "Dwarka, Delhi",
      description:
        "Comprehensive architectural planning for a technical institute with modern laboratories, lecture halls, library, and administrative facilities. GRIHA-certified green building.",
      stats: { area: "65,000 sq.ft", year: "2022" },
      icon: <School size={32} />,
    },
  ];

  const categories = [
    { name: "All Projects", count: 129 },
    { name: "Residential", count: 51 },
    { name: "Commercial", count: 38 },
    { name: "Institutional", count: 25 },
  ];

  return (
    <main>
      {/* Hero Section with Icon Cloud */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-taupe to-taupe-light">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-sand-light">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold">
                Our Portfolio
              </h1>
              <p className="text-xl md:text-2xl font-body opacity-90">
                Explore our recent projects showcasing innovation and excellence
              </p>
              <p className="text-lg font-body opacity-80 leading-relaxed">
                Over 15 years, we've completed 129+ projects spanning 191,952 sq.ft across residential, commercial, and institutional sectors. Each project reflects our commitment to design excellence and client satisfaction.
              </p>
            </div>
            <div className="flex items-center justify-center">
              <div className="w-full max-w-lg">
                <IconCloud iconSlugs={iconSlugs} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Categories */}
      <section className="py-12 bg-white border-b border-sand">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                className="px-6 py-3 rounded-lg bg-sand-light border border-sand hover:bg-sand hover:shadow-lg transition-all duration-300 font-body font-bold text-taupe"
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 md:py-32 bg-sand-light">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-taupe mb-4">
                Featured Projects
              </h2>
              <p className="text-lg font-body text-taupe/70">
                A selection of our recent work
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-sand"
                >
                  {/* Project Image Placeholder */}
                  <div className="h-64 bg-gradient-to-br from-sand to-sand-dark flex items-center justify-center">
                    <div className="text-taupe">{project.icon}</div>
                  </div>

                  {/* Project Info */}
                  <div className="p-6 space-y-4">
                    <div>
                      <div className="text-sm font-body text-sand font-bold mb-2">
                        {project.category}
                      </div>
                      <h3 className="text-2xl font-heading font-bold text-taupe mb-2">
                        {project.title}
                      </h3>
                      <div className="text-sm font-body text-taupe/60 mb-4">
                        {project.location}
                      </div>
                    </div>

                    <p className="font-body text-taupe/80 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex gap-6 pt-4 border-t border-sand">
                      <div>
                        <div className="text-xs font-body text-taupe/60 mb-1">Area</div>
                        <div className="font-body font-bold text-taupe">{project.stats.area}</div>
                      </div>
                      <div>
                        <div className="text-xs font-body text-taupe/60 mb-1">Year</div>
                        <div className="font-body font-bold text-taupe">{project.stats.year}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-taupe text-center mb-12">
              By the Numbers
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: "Total Projects", value: "129+" },
                { label: "Total Area", value: "191,952 sq.ft" },
                { label: "Years Experience", value: "15+" },
                { label: "Happy Clients", value: "100+" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-heading font-bold text-sand mb-2">
                    {stat.value}
                  </div>
                  <div className="font-body text-taupe/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-sand">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-taupe">
              Let's Create Your Next Project
            </h2>
            <p className="text-lg md:text-xl font-body text-taupe/80">
              Ready to bring your vision to life? Contact us for a free consultation.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-taupe hover:bg-taupe-light transition-all duration-300 rounded-lg text-sand-light font-body font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Start Your Project
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
