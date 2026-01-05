"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Maximize } from "lucide-react";

export default function PortfolioPage() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Heritage Villa Restoration",
      category: "Heritage Conservation",
      location: "Defence Colony, Delhi",
      year: "2023",
      area: "3,500 sq.ft",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      description: "Careful restoration of a colonial-era villa while preserving its architectural heritage.",
    },
    {
      id: 2,
      title: "Modern Learning Center",
      category: "Educational Spaces",
      location: "Hauz Khas, Delhi",
      year: "2023",
      area: "12,000 sq.ft",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
      description: "Contemporary educational facility designed for collaborative learning environments.",
    },
    {
      id: 3,
      title: "Wellness Medical Complex",
      category: "Healthcare Architecture",
      location: "South Delhi",
      year: "2022",
      area: "8,500 sq.ft",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
      description: "State-of-the-art healthcare facility with patient-centric design principles.",
    },
    {
      id: 4,
      title: "Boutique Heritage Hotel",
      category: "Hospitality Design",
      location: "Old Delhi",
      year: "2022",
      area: "15,000 sq.ft",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      description: "Luxury boutique hotel combining heritage charm with modern amenities.",
    },
    {
      id: 5,
      title: "Historic Haveli Conservation",
      category: "Heritage Conservation",
      location: "Chandni Chowk, Delhi",
      year: "2021",
      area: "5,200 sq.ft",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      description: "Preservation and adaptive reuse of a traditional Delhi haveli.",
    },
    {
      id: 6,
      title: "University Science Block",
      category: "Educational Spaces",
      location: "Delhi NCR",
      year: "2021",
      area: "25,000 sq.ft",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
      description: "Modern science facility with advanced laboratories and research spaces.",
    },
    {
      id: 7,
      title: "Specialized Clinic Center",
      category: "Healthcare Architecture",
      location: "Defence Colony, Delhi",
      year: "2020",
      area: "6,800 sq.ft",
      image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=80",
      description: "Multi-specialty clinic designed for optimal patient flow and comfort.",
    },
    {
      id: 8,
      title: "Urban Resort & Spa",
      category: "Hospitality Design",
      location: "Gurgaon",
      year: "2020",
      area: "20,000 sq.ft",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
      description: "Luxurious urban retreat offering wellness and hospitality experiences.",
    },
  ];

  const categories = [
    "all",
    "Heritage Conservation",
    "Educational Spaces",
    "Healthcare Architecture",
    "Hospitality Design",
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-tangerine-400 to-tangerine-500 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? "default" : "outline"}
                onClick={() => setFilter(category)}
                className={
                  filter === category
                    ? "bg-tangerine-400 hover:bg-tangerine-500"
                    : ""
                }
              >
                {category === "all" ? "All Projects" : category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-tangerine-400 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {project.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-dark mb-3">
                    {project.title}
                  </h3>
                  <p className="text-dark/70 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="space-y-2 text-sm text-dark/60">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-tangerine-400" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-tangerine-400" />
                      <span>{project.year}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Maximize className="w-4 h-4 text-tangerine-400" />
                      <span>{project.area}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-dark/60">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
            By The Numbers
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { label: "Total Projects", value: "149+" },
              { label: "Square Feet Built", value: "489,494" },
              { label: "Years of Excellence", value: "16+" },
              { label: "Team Members", value: "13" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h3 className="text-4xl md:text-5xl font-bold text-tangerine-400 mb-2">
                  {stat.value}
                </h3>
                <p className="text-white/70">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-6">
              Ready to Create Your Own Masterpiece?
            </h2>
            <p className="text-xl text-dark/60 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can bring your architectural vision to life.
            </p>
            <Button
              size="lg"
              className="bg-tangerine-400 hover:bg-tangerine-500 text-lg px-8 py-6"
            >
              Start Your Project
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
