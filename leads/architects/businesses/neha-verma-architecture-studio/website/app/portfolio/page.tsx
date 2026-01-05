"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { MapPin, Calendar, Ruler } from "lucide-react";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Urban Learning Center",
      category: "Educational Spaces",
      location: "Connaught Place, Delhi",
      year: "2023",
      area: "25,000 sq.ft",
      description: "A modern educational facility designed to foster creativity and collaborative learning.",
      image: "https://images.unsplash.com/photo-1562440499-64c9a3f4efae?w=800&h=600&fit=crop"
    },
    {
      title: "Green Courtyard Residence",
      category: "Landscape Architecture",
      location: "Delhi NCR",
      year: "2023",
      area: "8,500 sq.ft",
      description: "Seamless integration of indoor and outdoor spaces with sustainable landscape design.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop"
    },
    {
      title: "Modern Institute Campus",
      category: "Educational Spaces",
      location: "Delhi",
      year: "2022",
      area: "45,000 sq.ft",
      description: "Contemporary campus design emphasizing functionality and aesthetic excellence.",
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop"
    },
    {
      title: "Botanical Garden Plaza",
      category: "Landscape Architecture",
      location: "Connaught Place",
      year: "2022",
      area: "12,000 sq.ft",
      description: "Urban landscape design that creates a serene oasis in the heart of the city.",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop"
    },
    {
      title: "Smart Learning Hub",
      category: "Educational Spaces",
      location: "Delhi NCR",
      year: "2021",
      area: "30,000 sq.ft",
      description: "Technology-integrated educational spaces designed for modern learning methods.",
      image: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=800&h=600&fit=crop"
    },
    {
      title: "Heritage Garden Restoration",
      category: "Landscape Architecture",
      location: "Connaught Place",
      year: "2021",
      area: "15,000 sq.ft",
      description: "Restoration and enhancement of historic landscape with contemporary elements.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop"
    },
    {
      title: "Creative Arts School",
      category: "Educational Spaces",
      location: "Delhi",
      year: "2020",
      area: "28,000 sq.ft",
      description: "Inspiring educational environment designed specifically for arts education.",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop"
    },
    {
      title: "Rooftop Garden Oasis",
      category: "Landscape Architecture",
      location: "Delhi NCR",
      year: "2020",
      area: "6,000 sq.ft",
      description: "Innovative rooftop landscape design maximizing urban green space.",
      image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&h=600&fit=crop"
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section with Animated Grid Pattern */}
      <section className="relative flex h-[500px] w-full items-center justify-center overflow-hidden bg-pewter-50">
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-domine font-bold text-pewter-800 mb-4"
          >
            Our Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-pewter-600"
          >
            Showcasing 13 years of architectural excellence
          </motion.p>
        </div>
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.2}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
          )}
        />
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {projects.map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                {/* Project Image */}
                <div className="relative overflow-hidden rounded-lg aspect-[4/3] mb-6">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pewter-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-block px-4 py-2 bg-white/90 backdrop-blur-sm text-pewter-800 text-sm font-semibold rounded-md">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Info */}
                <div>
                  <h2 className="font-domine text-2xl font-bold text-pewter-800 mb-3">
                    {project.title}
                  </h2>

                  <p className="text-pewter-700 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Project Details */}
                  <div className="space-y-2 text-sm text-pewter-600">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-pewter-500" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-pewter-500" />
                      <span>{project.year}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Ruler size={16} className="text-pewter-500" />
                      <span>{project.area}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Stats */}
      <section className="py-20 bg-pewter-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-domine font-bold mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-pewter-200">
              13 years of creating exceptional spaces
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Total Projects", value: "60+" },
              { label: "Total Area", value: "234,870 sq.ft" },
              { label: "Years of Experience", value: "13" },
              { label: "Team Members", value: "8" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl font-domine font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-pewter-200">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Categories */}
      <section className="py-20 bg-pewter-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-domine font-bold text-pewter-800 mb-4">
              Project Categories
            </h2>
            <p className="text-lg text-pewter-600">
              Our diverse portfolio spans multiple sectors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                category: "Residential",
                count: "24 projects",
                description: "Thoughtfully designed homes that reflect individual lifestyles and aspirations."
              },
              {
                category: "Commercial",
                count: "18 projects",
                description: "Functional and inspiring workspaces that enhance productivity and brand identity."
              },
              {
                category: "Institutional",
                count: "12 projects",
                description: "Educational and institutional spaces designed for community impact."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg shadow-sm text-center"
              >
                <h3 className="font-domine text-2xl font-bold text-pewter-800 mb-2">
                  {item.category}
                </h3>
                <p className="text-pewter-600 font-semibold mb-3">
                  {item.count}
                </p>
                <p className="text-pewter-700">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-pewter-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-domine font-bold mb-4">
            Let's Create Your Project
          </h2>
          <p className="text-xl text-pewter-100 mb-8">
            Ready to transform your vision into a remarkable space?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-pewter-800 font-semibold rounded-md hover:bg-pewter-100 transition-colors"
            >
              Start Your Project
            </a>
            <a
              href="/services"
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-md hover:bg-white/10 transition-colors"
            >
              View Our Services
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
