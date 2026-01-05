"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, ArrowRight } from "lucide-react";
import { Boxes } from "@/components/ui/background-boxes";
import { Button } from "@/components/ui/button";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Modern Residential Complex",
      category: "Residential",
      location: "Saket, Delhi",
      area: "25,000 sq.ft",
      year: "2023",
      description: "A contemporary residential project featuring sustainable design principles and modern amenities.",
      tags: ["Sustainable", "Modern", "Residential"],
    },
    {
      title: "Healthcare Facility",
      category: "Healthcare",
      location: "Delhi NCR",
      area: "40,000 sq.ft",
      year: "2022",
      description: "State-of-the-art healthcare architecture designed for optimal patient care and operational efficiency.",
      tags: ["Healthcare", "Institutional", "Modern"],
    },
    {
      title: "Boutique Hotel",
      category: "Hospitality",
      location: "Saket, Delhi",
      area: "30,000 sq.ft",
      year: "2023",
      description: "Luxury hospitality design creating memorable guest experiences through thoughtful architecture.",
      tags: ["Hospitality", "Luxury", "Contemporary"],
    },
    {
      title: "Corporate Office",
      category: "Commercial",
      location: "Delhi NCR",
      area: "18,500 sq.ft",
      year: "2021",
      description: "Modern commercial space optimized for productivity and collaboration with sustainable features.",
      tags: ["Commercial", "Sustainable", "Contemporary"],
    },
    {
      title: "Residential Villa",
      category: "Residential",
      location: "Saket, Delhi",
      area: "8,000 sq.ft",
      year: "2022",
      description: "Elegant residential villa blending traditional aesthetics with modern functionality.",
      tags: ["Residential", "Villa", "Traditional"],
    },
    {
      title: "Educational Institution",
      category: "Institutional",
      location: "Delhi NCR",
      area: "50,000 sq.ft",
      year: "2020",
      description: "Comprehensive educational facility designed to inspire learning and foster community.",
      tags: ["Institutional", "Educational", "Modern"],
    },
  ];

  const categories = ["All", "Residential", "Commercial", "Healthcare", "Hospitality", "Institutional"];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-razzmatazz-900 via-razzmatazz-700 to-razzmatazz-600">
        <div className="absolute inset-0 w-full h-full bg-razzmatazz-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="container mx-auto px-4 md:px-6 relative z-30 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-razzmatazz-100 font-body max-w-3xl mx-auto">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Introduction */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <p className="text-lg font-body text-gray-700 leading-relaxed">
              Each project in our portfolio represents our commitment to design excellence, functional innovation, and client satisfaction. With over 100 completed projects spanning 133,424 sq.ft, we bring diverse experience across residential, commercial, healthcare, and institutional sectors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-12 bg-gradient-to-b from-white to-razzmatazz-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              >
                {/* Project Image Placeholder */}
                <div className="relative h-64 bg-gradient-to-br from-razzmatazz-400 to-razzmatazz-600 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Building2 className="w-20 h-20 text-white/30" />
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span className="text-sm font-body font-semibold text-razzmatazz-700">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6">
                  <div className="mb-3">
                    <span className="text-sm font-body font-semibold text-razzmatazz-600 bg-razzmatazz-50 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-gray-900 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-700 font-body mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Project Info */}
                  <div className="space-y-2 mb-4 text-sm font-body text-gray-600">
                    <div className="flex justify-between">
                      <span className="font-semibold">Location:</span>
                      <span>{project.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Area:</span>
                      <span>{project.area}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-body text-gray-600 bg-gray-100 px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">
                Our Impact
              </h2>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: "100+", label: "Total Projects" },
                { value: "40", label: "Residential Projects" },
                { value: "30", label: "Commercial Projects" },
                { value: "20", label: "Institutional Projects" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 bg-gradient-to-br from-razzmatazz-50 to-razzmatazz-100 rounded-2xl"
                >
                  <div className="text-4xl md:text-5xl font-heading font-bold text-razzmatazz-700 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-700 font-body">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-razzmatazz-600 to-razzmatazz-800 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Let's Create Your Next Project
            </h2>
            <p className="text-xl text-razzmatazz-100 mb-10 font-body">
              Ready to start your architectural journey? We're here to help bring your vision to life.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-white text-razzmatazz-600 hover:bg-razzmatazz-50 font-body font-bold text-lg px-10 py-7 rounded-xl shadow-2xl"
              >
                Start Your Project
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
