"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Modern Family Residence",
    category: "Residential",
    location: "Civil Lines",
    description: "A contemporary family home that seamlessly blends modern design with sustainable living principles.",
    image: "/images/project-1.png",
    year: "2024",
  },
  {
    title: "Corporate Headquarters",
    category: "Commercial",
    location: "Delhi",
    description: "State-of-the-art office space designed for productivity and employee well-being.",
    image: "/images/project-2.png",
    year: "2024",
  },
  {
    title: "Boutique Office",
    category: "Commercial",
    location: "Gurgaon",
    description: "An innovative workspace that reflects the client's brand identity and values.",
    image: "/images/project-3.png",
    year: "2023",
  },
  {
    title: "Luxury Apartment",
    category: "Residential",
    location: "Noida",
    description: "Elegant apartment renovation with focus on maximizing space and natural light.",
    image: "/images/project-4.png",
    year: "2023",
  },
];

const categories = ["All", "Residential", "Commercial", "Heritage", "Educational", "Healthcare"];

export default function PortfolioPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif font-bold text-slate-50 mb-6"
          >
            Our <span className="text-yellow-500">Portfolio</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto"
          >
            Explore our collection of 41+ projects spanning residential, commercial, and institutional architecture
          </motion.p>
        </div>
      </section>

      {/* Filter Categories - Commented out for static site */}
      {/* <section className="py-12 bg-slate-900/30 border-y border-slate-800/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className="px-6 py-2 bg-slate-800/50 text-slate-300 rounded-full hover:bg-yellow-600 hover:text-slate-950 transition-all duration-300"
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section> */}

      {/* Projects Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative overflow-hidden rounded-lg border border-slate-800/50 hover:border-yellow-600/50 transition-all duration-300"
              >
                <div className="relative h-96 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 text-xs font-medium bg-yellow-600/20 text-yellow-500 rounded-full">
                      {project.category}
                    </span>
                    <span className="text-slate-400 text-sm">{project.year}</span>
                  </div>

                  <h3 className="text-3xl font-serif font-bold text-slate-50 mb-2">
                    {project.title}
                  </h3>

                  <p className="text-slate-300 mb-2">{project.location}</p>

                  <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-900/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "41+", label: "Projects Completed" },
              { value: "4", label: "Specializations" },
              { value: "12", label: "Years Experience" },
              { value: "98%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-serif font-bold text-yellow-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-50 mb-6">
              Let's Build Your <span className="text-yellow-500">Dream Project</span>
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Ready to transform your vision into reality?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-yellow-600 text-slate-950 font-semibold rounded-md hover:bg-yellow-500 transition-all duration-300"
            >
              Get Started
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
