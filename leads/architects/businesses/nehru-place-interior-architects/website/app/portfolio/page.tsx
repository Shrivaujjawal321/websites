"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Calendar } from "lucide-react";

export default function PortfolioPage() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Urban Planning", "Healthcare", "Hospitality", "Educational"];

  const projects = [
    {
      title: "Urban Plaza Development",
      category: "Urban Planning",
      location: "Kalkaji, Delhi",
      year: "2023",
      description: "A comprehensive urban planning project that transformed the heart of Kalkaji into a vibrant community space.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
      area: "15,000 sq.ft",
    },
    {
      title: "Modern Healthcare Center",
      category: "Healthcare",
      location: "Delhi NCR",
      year: "2023",
      description: "State-of-the-art healthcare facility designed with patient comfort and operational efficiency in mind.",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
      area: "25,000 sq.ft",
    },
    {
      title: "Luxury Hotel Design",
      category: "Hospitality",
      location: "New Delhi",
      year: "2022",
      description: "An elegant hospitality project combining contemporary design with traditional Indian aesthetics.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
      area: "40,000 sq.ft",
    },
    {
      title: "Educational Campus",
      category: "Educational",
      location: "Kalkaji",
      year: "2022",
      description: "Modern educational facility designed to inspire learning and foster creativity.",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
      area: "30,000 sq.ft",
    },
    {
      title: "Smart City Planning",
      category: "Urban Planning",
      location: "Greater Noida",
      year: "2021",
      description: "Sustainable urban development project integrating green spaces and smart infrastructure.",
      image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=600&fit=crop",
      area: "50,000 sq.ft",
    },
    {
      title: "Wellness Retreat Center",
      category: "Healthcare",
      location: "Gurgaon",
      year: "2021",
      description: "Holistic wellness facility combining healthcare services with spa and fitness amenities.",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&h=600&fit=crop",
      area: "20,000 sq.ft",
    },
    {
      title: "Boutique Resort Design",
      category: "Hospitality",
      location: "Rajasthan",
      year: "2020",
      description: "Intimate resort design celebrating local architecture and natural landscape.",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop",
      area: "35,000 sq.ft",
    },
    {
      title: "University Learning Center",
      category: "Educational",
      location: "Delhi",
      year: "2020",
      description: "Innovative learning space designed for collaboration and knowledge sharing.",
      image: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=800&h=600&fit=crop",
      area: "45,000 sq.ft",
    },
  ];

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-cream to-cream-dark">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold text-claret mb-6"
          >
            Our Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-wine"
          >
            Explore our diverse collection of architectural projects
          </motion.p>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-12 px-4 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  filter === category
                    ? "bg-claret text-cream shadow-lg"
                    : "bg-cream-dark text-claret hover:bg-wine hover:text-cream"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 px-4 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-claret text-cream px-3 py-1 rounded-full text-sm font-semibold">
                    {project.category}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-claret mb-3 group-hover:text-wine transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-wine mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="space-y-2 text-sm text-claret/80">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-wine" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-wine" />
                      <span>{project.year}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-wine" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                      </svg>
                      <span>{project.area}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-claret">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-cream mb-12 text-center"
          >
            Our Impact
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "113+", label: "Projects Completed" },
              { value: "255,102", label: "Square Feet Designed" },
              { value: "20", label: "Years of Excellence" },
              { value: "4", label: "Industry Awards" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-cream mb-2">
                  {stat.value}
                </div>
                <div className="text-cream-dark text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-claret mb-6"
          >
            Let's Create Your Next Project
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl text-wine mb-8"
          >
            Ready to bring your architectural vision to life?
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <a
              href="/contact"
              className="px-8 py-4 bg-claret text-cream rounded-lg font-semibold hover:bg-wine transition-all duration-300 inline-block"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
