"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function Portfolio() {
  const projects = [
    {
      title: "Modern Urban Complex",
      category: "Urban Planning",
      description: "A comprehensive urban development project featuring mixed-use spaces and sustainable design.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
      year: "2024",
    },
    {
      title: "Sustainable Landscape Park",
      category: "Landscape Architecture",
      description: "An eco-friendly park design integrating native plants and natural water features.",
      image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&q=80",
      year: "2024",
    },
    {
      title: "City Center Redesign",
      category: "Urban Planning",
      description: "Complete transformation of a city center focusing on pedestrian accessibility.",
      image: "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=800&q=80",
      year: "2023",
    },
    {
      title: "Corporate Campus Landscape",
      category: "Landscape Architecture",
      description: "Professional landscape design for a modern corporate campus environment.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
      year: "2023",
    },
    {
      title: "Residential Community Planning",
      category: "Urban Planning",
      description: "Thoughtful planning for a sustainable residential community with green spaces.",
      image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80",
      year: "2023",
    },
    {
      title: "Waterfront Development",
      category: "Landscape Architecture",
      description: "Innovative waterfront landscape design enhancing public access and recreation.",
      image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&q=80",
      year: "2022",
    },
  ];

  const categories = ["All", "Urban Planning", "Landscape Architecture"];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-eigengrau-primary">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
          )}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Explore our portfolio of award-winning architectural designs and completed projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-eigengrau-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-lg bg-eigengrau-primary border border-eigengrau-light/20"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-eigengrau-dark via-eigengrau-dark/70 to-transparent" />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-eigengrau-muted">
                      {project.category}
                    </span>
                    <span className="text-sm text-gray-500">{project.year}</span>
                  </div>
                  <h3 className="text-xl font-heading font-semibold mb-2 group-hover:text-eigengrau-muted transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-eigengrau-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">
                132+
              </div>
              <div className="text-gray-400">Projects Completed</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">
                10
              </div>
              <div className="text-gray-400">Years Experience</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">
                11
              </div>
              <div className="text-gray-400">Team Members</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">
                95%
              </div>
              <div className="text-gray-400">Client Satisfaction</div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
