"use client";

import { Building2 } from "lucide-react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

const projects = [
  {
    id: 1,
    title: "Heritage Conservation Project",
    category: "Heritage Conservation",
    year: "2024",
    description: "Restoring architectural heritage with contemporary functionality",
    gradient: "from-jade-400 to-jade-600",
  },
  {
    id: 2,
    title: "Boutique Hotel Design",
    category: "Hospitality Design",
    year: "2024",
    description: "Creating memorable guest experiences through thoughtful design",
    gradient: "from-seafoam to-jade-500",
  },
  {
    id: 3,
    title: "Historic Building Restoration",
    category: "Heritage Conservation",
    year: "2023",
    description: "Preserving cultural significance while modernizing infrastructure",
    gradient: "from-jade-500 to-jade-700",
  },
  {
    id: 4,
    title: "Resort & Spa Complex",
    category: "Hospitality Design",
    year: "2023",
    description: "Luxury hospitality architecture in natural surroundings",
    gradient: "from-jade-600 to-jade-800",
  },
  {
    id: 5,
    title: "Museum Renovation",
    category: "Heritage Conservation",
    year: "2023",
    description: "Balancing preservation with visitor accessibility",
    gradient: "from-seafoam to-jade-600",
  },
  {
    id: 6,
    title: "Commercial Heritage Building",
    category: "Heritage Conservation",
    year: "2022",
    description: "Adaptive reuse for modern commercial purposes",
    gradient: "from-jade-400 to-jade-700",
  },
];

export default function Portfolio() {
  return (
    <div className="pt-20">
      {/* Hero Section with Animated Grid */}
      <section className="relative py-32 bg-white overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-jade-400/30 stroke-jade-400/30"
          )}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 font-quicksand">
            Our Portfolio
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-hind">
            Explore our collection of award-winning architectural designs spanning 23 years of excellence
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-seafoam-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`h-72 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                  <Building2 size={80} className="text-white/30 absolute" />
                  <div className="absolute inset-0 bg-black/20 hover:bg-black/10 transition-colors duration-300"></div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 font-quicksand">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 font-hind leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-jade-100 text-jade-700 rounded-full text-sm font-hind font-medium">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 bg-jade-100 text-jade-700 rounded-full text-sm font-hind font-medium">
                      {project.year}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-quicksand">
              Project Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-hind">
              Our diverse portfolio spans multiple sectors and building types
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-jade-600 to-jade-700 p-8 rounded-2xl text-white">
              <h3 className="text-5xl font-bold mb-2 font-quicksand">18</h3>
              <p className="text-2xl mb-4 font-quicksand">Residential</p>
              <p className="text-jade-100 font-hind">
                Custom homes, apartments, and residential communities designed for modern living
              </p>
            </div>

            <div className="bg-gradient-to-br from-seafoam to-jade-500 p-8 rounded-2xl text-white">
              <h3 className="text-5xl font-bold mb-2 font-quicksand">13</h3>
              <p className="text-2xl mb-4 font-quicksand">Commercial</p>
              <p className="text-jade-100 font-hind">
                Office buildings, retail spaces, and mixed-use developments that drive business success
              </p>
            </div>

            <div className="bg-gradient-to-br from-jade-500 to-jade-700 p-8 rounded-2xl text-white">
              <h3 className="text-5xl font-bold mb-2 font-quicksand">9</h3>
              <p className="text-2xl mb-4 font-quicksand">Institutional</p>
              <p className="text-jade-100 font-hind">
                Educational facilities, cultural centers, and public buildings serving communities
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Highlights */}
      <section className="py-20 bg-seafoam-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-quicksand">
              Project Highlights
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-3xl font-bold text-gray-900 mb-4 font-quicksand">
                Total Built Area
              </h3>
              <p className="text-5xl font-bold text-jade-600 mb-4 font-quicksand">478,045 sq.ft</p>
              <p className="text-gray-700 font-hind leading-relaxed">
                Across 46+ projects spanning residential, commercial, and institutional sectors
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-3xl font-bold text-gray-900 mb-4 font-quicksand">
                Years of Experience
              </h3>
              <p className="text-5xl font-bold text-jade-600 mb-4 font-quicksand">23+ Years</p>
              <p className="text-gray-700 font-hind leading-relaxed">
                Of architectural excellence and innovation in Okhla and across Delhi NCR
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-jade-600 to-jade-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-quicksand">
            Start Your Project Today
          </h2>
          <p className="text-xl mb-8 text-jade-100 font-hind">
            Let's collaborate to create architecture that inspires and endures
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-3 bg-white text-jade-600 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-hind font-medium text-lg shadow-lg"
            >
              Get in Touch
            </a>
            <a
              href="/services"
              className="px-8 py-3 border-2 border-white/30 text-white rounded-lg hover:border-white/60 transition-colors duration-200 font-hind font-medium text-lg"
            >
              View Services
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
