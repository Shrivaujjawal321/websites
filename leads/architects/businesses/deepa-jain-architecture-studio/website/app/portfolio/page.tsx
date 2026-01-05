"use client";
import { motion } from "framer-motion";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import ProjectCard from "@/components/ui/project-card";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Historic Temple Restoration",
      category: "Heritage Conservation",
      location: "Old Delhi",
      image: "/images/project-1.jpg",
    },
    {
      title: "Heritage Haveli Conversion",
      category: "Heritage Conservation",
      location: "Punjabi Bagh",
      image: "/images/project-2.jpg",
    },
    {
      title: "Colonial Building Adaptive Reuse",
      category: "Heritage Conservation",
      location: "Delhi NCR",
      image: "/images/project-3.jpg",
    },
    {
      title: "Luxury Boutique Hotel",
      category: "Hospitality Design",
      location: "Delhi",
      image: "/images/project-4.jpg",
    },
    {
      title: "Resort & Spa Complex",
      category: "Hospitality Design",
      location: "NCR",
      image: "/images/project-5.jpg",
    },
    {
      title: "Premium Restaurant Design",
      category: "Hospitality Design",
      location: "Punjabi Bagh",
      image: "/images/project-6.jpg",
    },
    {
      title: "Multi-Specialty Hospital",
      category: "Healthcare Architecture",
      location: "Delhi NCR",
      image: "/images/project-7.jpg",
    },
    {
      title: "Diagnostic Center",
      category: "Healthcare Architecture",
      location: "Punjabi Bagh",
      image: "/images/project-8.jpg",
    },
    {
      title: "Wellness Clinic",
      category: "Healthcare Architecture",
      location: "Delhi",
      image: "/images/project-9.jpg",
    },
    {
      title: "Residential Villa",
      category: "Residential",
      location: "Delhi NCR",
      image: "/images/project-10.jpg",
    },
    {
      title: "Corporate Office",
      category: "Commercial",
      location: "Punjabi Bagh",
      image: "/images/project-11.jpg",
    },
    {
      title: "Educational Institute",
      category: "Institutional",
      location: "Delhi",
      image: "/images/project-12.jpg",
    },
  ];

  const categories = [
    "All Projects",
    "Heritage Conservation",
    "Hospitality Design",
    "Healthcare Architecture",
    "Residential",
    "Commercial",
    "Institutional",
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-earth-900">
        <AnimatedGrid className="opacity-30" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-heading text-5xl md:text-7xl text-white mb-6">Our Portfolio</h1>
            <p className="text-xl md:text-2xl text-earth-200 max-w-3xl mx-auto">
              Showcasing 132+ projects of architectural excellence across 380,691 sq.ft
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-earth-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  index === 0
                    ? "bg-rust-600 text-white shadow-lg"
                    : "bg-earth-100 text-earth-700 hover:bg-rust-100 hover:text-rust-700"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-earth-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 9) * 0.1 }}
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-rust-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { label: "Total Projects", value: "132+" },
              { label: "Residential", value: "52" },
              { label: "Commercial", value: "39" },
              { label: "Institutional", value: "26" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-heading text-5xl mb-2">{stat.value}</div>
                <div className="text-rust-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-earth-900 mb-6">
              Inspired by What You See?
            </h2>
            <p className="text-xl text-earth-700 mb-10">
              Let's discuss how we can bring your vision to life with the same level of excellence.
            </p>
            <a
              href="/contact/"
              className="inline-flex items-center space-x-2 bg-rust-600 hover:bg-rust-700 text-white px-10 py-5 rounded-full font-medium text-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <span>Start Your Project</span>
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
