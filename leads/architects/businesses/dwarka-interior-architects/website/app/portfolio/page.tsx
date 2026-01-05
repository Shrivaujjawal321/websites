"use client";

import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { Building2, Home, GraduationCap } from "lucide-react";

const projects = [
  {
    title: "Modern Residential Villa",
    category: "Residential",
    location: "Mayur Vihar, Delhi",
    area: "4,500 sq.ft",
    year: "2024",
    description:
      "A contemporary residential design featuring sustainable materials and innovative spatial planning.",
    icon: Home,
  },
  {
    title: "Corporate Office Tower",
    category: "Commercial",
    location: "Connaught Place, Delhi",
    area: "25,000 sq.ft",
    year: "2023",
    description:
      "State-of-the-art office space designed for productivity and employee well-being.",
    icon: Building2,
  },
  {
    title: "Educational Institution",
    category: "Institutional",
    location: "East Delhi",
    area: "35,000 sq.ft",
    year: "2023",
    description:
      "Modern learning environment with flexible classrooms and sustainable design principles.",
    icon: GraduationCap,
  },
  {
    title: "Luxury Apartment Complex",
    category: "Residential",
    location: "Greater Kailash, Delhi",
    area: "50,000 sq.ft",
    year: "2022",
    description:
      "Premium residential complex with world-class amenities and thoughtful interior design.",
    icon: Home,
  },
  {
    title: "Retail Shopping Center",
    category: "Commercial",
    location: "Lajpat Nagar, Delhi",
    area: "30,000 sq.ft",
    year: "2022",
    description:
      "Dynamic retail space designed to enhance customer experience and brand visibility.",
    icon: Building2,
  },
  {
    title: "Community Center",
    category: "Institutional",
    location: "Mayur Vihar, Delhi",
    area: "15,000 sq.ft",
    year: "2021",
    description:
      "Multi-purpose community facility promoting social interaction and cultural activities.",
    icon: GraduationCap,
  },
];

const categories = ["All", "Residential", "Commercial", "Institutional"];

export default function PortfolioPage() {
  return (
    <>
      {/* Hero Section with Animated Grid Pattern */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-khaki/30 to-beige overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-olive/20 stroke-olive/20"
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="font-libre text-4xl md:text-5xl lg:text-6xl font-bold text-olive mb-6">
            Our Portfolio
          </h1>
          <p className="font-rubik text-lg md:text-xl text-olive/80 max-w-3xl mx-auto">
            Explore our collection of architectural excellence across residential, commercial, and
            institutional projects
          </p>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-16 bg-olive text-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="font-libre text-4xl md:text-5xl font-bold mb-2">45+</div>
              <div className="font-rubik text-beige/80">Total Projects</div>
            </div>
            <div>
              <div className="font-libre text-4xl md:text-5xl font-bold mb-2">18</div>
              <div className="font-rubik text-beige/80">Residential</div>
            </div>
            <div>
              <div className="font-libre text-4xl md:text-5xl font-bold mb-2">13</div>
              <div className="font-rubik text-beige/80">Commercial</div>
            </div>
            <div>
              <div className="font-libre text-4xl md:text-5xl font-bold mb-2">9</div>
              <div className="font-rubik text-beige/80">Institutional</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Grid */}
      <section className="py-20 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-libre text-3xl md:text-4xl font-bold text-olive mb-4">
              Featured Projects
            </h2>
            <p className="font-rubik text-olive/70">
              A showcase of our most impactful architectural works
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border-2 border-olive/10 hover:border-olive/30"
                >
                  {/* Project Image Placeholder with Icon */}
                  <div className="relative h-64 bg-gradient-to-br from-khaki/40 to-olive/20 flex items-center justify-center overflow-hidden">
                    <AnimatedGridPattern
                      numSquares={20}
                      maxOpacity={0.1}
                      duration={2}
                      repeatDelay={0.5}
                      className="absolute inset-0 fill-olive/10 stroke-olive/10"
                    />
                    <Icon className="w-24 h-24 text-olive/30 relative z-10 group-hover:scale-110 transition-transform duration-300" />
                  </div>

                  {/* Project Details */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-block px-3 py-1 bg-olive/10 text-olive text-xs font-rubik font-medium rounded">
                        {project.category}
                      </span>
                      <span className="font-rubik text-sm text-olive/60">{project.year}</span>
                    </div>

                    <h3 className="font-libre text-xl font-bold text-olive">{project.title}</h3>

                    <p className="font-rubik text-olive/70 text-sm">{project.description}</p>

                    <div className="pt-3 space-y-1 text-sm font-rubik text-olive/60">
                      <p>
                        <span className="font-medium">Location:</span> {project.location}
                      </p>
                      <p>
                        <span className="font-medium">Area:</span> {project.area}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Categories Overview */}
      <section className="py-20 bg-khaki/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-libre text-3xl md:text-4xl font-bold text-olive mb-4">
              Our Expertise
            </h2>
            <p className="font-rubik text-olive/70">
              Diverse portfolio across multiple architectural domains
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-sm text-center">
              <Home className="w-12 h-12 text-olive mx-auto mb-4" />
              <h3 className="font-libre text-2xl font-bold text-olive mb-3">Residential</h3>
              <p className="font-rubik text-olive/70 mb-4">
                From luxury villas to apartment complexes, we create living spaces that balance
                aesthetics with functionality.
              </p>
              <div className="font-rubik text-sm text-olive/60">18 Projects Completed</div>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-sm text-center">
              <Building2 className="w-12 h-12 text-olive mx-auto mb-4" />
              <h3 className="font-libre text-2xl font-bold text-olive mb-3">Commercial</h3>
              <p className="font-rubik text-olive/70 mb-4">
                Office towers, retail spaces, and mixed-use developments designed for maximum
                business impact.
              </p>
              <div className="font-rubik text-sm text-olive/60">13 Projects Completed</div>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-sm text-center">
              <GraduationCap className="w-12 h-12 text-olive mx-auto mb-4" />
              <h3 className="font-libre text-2xl font-bold text-olive mb-3">Institutional</h3>
              <p className="font-rubik text-olive/70 mb-4">
                Educational facilities, community centers, and public buildings that serve society.
              </p>
              <div className="font-rubik text-sm text-olive/60">9 Projects Completed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Total Impact Section */}
      <section className="py-20 bg-olive text-beige">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-libre text-3xl md:text-4xl font-bold mb-6">Our Impact</h2>
          <div className="space-y-4 font-rubik text-lg">
            <p>
              Over 9 years, we've designed and delivered more than{" "}
              <span className="font-bold">223,790 square feet</span> of architectural excellence
              across Delhi NCR.
            </p>
            <p className="text-beige/80">
              Each project represents our commitment to creating spaces that inspire, function
              flawlessly, and stand the test of time.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-beige">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-libre text-3xl md:text-4xl font-bold text-olive mb-4">
            Let's Create Your Next Project
          </h2>
          <p className="font-rubik text-olive/80 text-lg mb-8">
            Ready to bring your architectural vision to life? We're here to help.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-olive text-beige hover:bg-olive/90 transition duration-200 rounded-md font-rubik font-medium"
          >
            Start Your Project
          </a>
        </div>
      </section>
    </>
  );
}
