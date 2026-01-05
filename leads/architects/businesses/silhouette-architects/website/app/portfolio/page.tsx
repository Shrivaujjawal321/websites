"use client";

import { motion } from "framer-motion";
import { Building2, Home, School, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "Corporate Headquarters",
    category: "Commercial",
    location: "Nehru Place, Delhi",
    area: "15,000 sq.ft",
    year: "2023",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "Modern commercial space with sustainable design elements and collaborative work areas.",
    icon: Building2,
  },
  {
    id: 2,
    title: "Luxury Residence",
    category: "Residential",
    location: "South Delhi",
    area: "8,500 sq.ft",
    year: "2023",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "Contemporary villa blending indoor-outdoor living with premium finishes and smart home technology.",
    icon: Home,
  },
  {
    id: 3,
    title: "Educational Institute",
    category: "Institutional",
    location: "Noida",
    area: "25,000 sq.ft",
    year: "2022",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "Learning environment designed to inspire creativity and collaboration among students.",
    icon: School,
  },
  {
    id: 4,
    title: "Boutique Office Space",
    category: "Commercial",
    location: "Connaught Place, Delhi",
    area: "6,000 sq.ft",
    year: "2022",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "Sophisticated workspace featuring flexible layouts and natural lighting throughout.",
    icon: Building2,
  },
  {
    id: 5,
    title: "Modern Villa",
    category: "Residential",
    location: "Gurgaon",
    area: "12,000 sq.ft",
    year: "2021",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "Minimalist architecture with expansive glass facades and sustainable materials.",
    icon: Home,
  },
  {
    id: 6,
    title: "Community Center",
    category: "Institutional",
    location: "Faridabad",
    area: "18,000 sq.ft",
    year: "2021",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "Multi-functional space serving diverse community needs with accessible design.",
    icon: School,
  },
];

const categories = [
  { name: "All Projects", count: "41+" },
  { name: "Commercial", count: "12" },
  { name: "Residential", count: "16" },
  { name: "Institutional", count: "8" },
];

export default function Portfolio() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-primary-dark to-primary text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(30deg,transparent_25%,rgba(255,255,255,.1)_25%,rgba(255,255,255,.1)_50%,transparent_50%,transparent_75%,rgba(255,255,255,.1)_75%,rgba(255,255,255,.1))] bg-[length:60px_60px]"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-heading text-5xl md:text-7xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="font-body text-xl md:text-2xl text-white/90">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white border-b border-primary/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-6">
            {categories.map((category, index) => (
              <motion.button
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="px-6 py-3 bg-primary/5 hover:bg-primary hover:text-white text-primary rounded-lg font-body font-medium transition-all"
              >
                {category.name} ({category.count})
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-gradient-to-b from-white to-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="font-body text-white/90 text-sm line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <project.icon className="text-primary" size={24} />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-body font-semibold rounded-full mb-3">
                    {project.category}
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-primary mb-2 group-hover:text-primary-light transition-colors">
                    {project.title}
                  </h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-primary/70">
                      <MapPin size={16} />
                      <span className="font-body text-sm">{project.location}</span>
                    </div>
                    <div className="flex items-center justify-between text-primary/70 font-body text-sm">
                      <span>{project.area}</span>
                      <span>{project.year}</span>
                    </div>
                  </div>

                  <button className="flex items-center gap-2 text-primary font-body font-semibold hover:gap-4 transition-all">
                    View Details
                    <ArrowRight size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Load More */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-16"
          >
            <p className="font-body text-primary/70 mb-6">
              Showing 6 of 41+ projects
            </p>
            <button className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-body font-medium hover:bg-primary hover:text-white transition-colors">
              Load More Projects
            </button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="font-heading text-5xl font-bold mb-2">41+</div>
              <div className="font-body text-sm text-white/80">Total Projects</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <div className="font-heading text-5xl font-bold mb-2">22+</div>
              <div className="font-body text-sm text-white/80">Years Experience</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="font-heading text-5xl font-bold mb-2">360K+</div>
              <div className="font-body text-sm text-white/80">Sq.Ft Designed</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center"
            >
              <div className="font-heading text-5xl font-bold mb-2">100%</div>
              <div className="font-body text-sm text-white/80">Client Satisfaction</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary-dark to-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Let's Build Your Dream Project
            </h2>
            <p className="font-body text-xl text-white/90 mb-10">
              Ready to transform your vision into reality? We're here to help.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-lg font-body text-lg font-semibold hover:bg-white/90 transition-colors"
            >
              Start Your Project
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
