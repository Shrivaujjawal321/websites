"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Tag } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Modern Family Residence",
    category: "Residential",
    location: "Green Park",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    description: "A contemporary family home designed with open spaces and natural light.",
  },
  {
    id: 2,
    title: "Corporate Headquarters",
    category: "Commercial",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    description: "State-of-the-art office building with sustainable design principles.",
  },
  {
    id: 3,
    title: "Boutique Office",
    category: "Commercial",
    location: "Gurgaon",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
    description: "Elegant office space combining functionality with aesthetic appeal.",
  },
  {
    id: 4,
    title: "Luxury Apartment",
    category: "Residential",
    location: "Noida",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
    description: "High-end residential unit with premium finishes and modern amenities.",
  },
  {
    id: 5,
    title: "Educational Campus",
    category: "Institutional",
    location: "Delhi NCR",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
    description: "Innovative learning environment designed for modern education.",
  },
  {
    id: 6,
    title: "Sustainable Villa",
    category: "Residential",
    location: "Green Park",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
    description: "Eco-friendly residence incorporating green architecture principles.",
  },
  {
    id: 7,
    title: "Retail Complex",
    category: "Commercial",
    location: "Saket",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
    description: "Modern shopping destination with innovative spatial design.",
  },
  {
    id: 8,
    title: "Community Center",
    category: "Institutional",
    location: "Vasant Kunj",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop",
    description: "Multi-purpose facility serving the local community.",
  },
];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-br from-brick via-terracotta to-brick text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-sanchez text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="font-ruda text-xl md:text-2xl text-white/90">
              Explore our collection of 72+ projects spanning residential, commercial, and institutional architecture.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 bg-white"
              >
                {/* Project Image */}
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                  {/* Overlay Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="font-sanchez text-2xl font-bold mb-2">
                        {project.title}
                      </h3>

                      <div className="flex items-center gap-4 text-sm mb-3">
                        <div className="flex items-center gap-1">
                          <Tag size={16} />
                          <span>{project.category}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin size={16} />
                          <span>{project.location}</span>
                        </div>
                      </div>

                      <p className="font-ruda text-sm text-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <span className="inline-block px-4 py-2 bg-brick/90 backdrop-blur-sm text-white text-xs font-semibold rounded-full shadow-lg">
                    {project.category}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Load More Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 text-center"
          >
            <div className="inline-block bg-gradient-to-r from-brick/10 to-terracotta/10 px-8 py-4 rounded-2xl border border-brick/20">
              <p className="font-ruda text-dark/70">
                Showing 8 of 72+ projects
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-brick to-terracotta text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="font-sanchez text-4xl md:text-5xl font-bold mb-8">
              Our Track Record
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="font-sanchez text-4xl md:text-5xl font-bold mb-2">72+</div>
                <div className="font-ruda text-white/80">Total Projects</div>
              </div>
              <div>
                <div className="font-sanchez text-4xl md:text-5xl font-bold mb-2">28</div>
                <div className="font-ruda text-white/80">Residential</div>
              </div>
              <div>
                <div className="font-sanchez text-4xl md:text-5xl font-bold mb-2">21</div>
                <div className="font-ruda text-white/80">Commercial</div>
              </div>
              <div>
                <div className="font-sanchez text-4xl md:text-5xl font-bold mb-2">14</div>
                <div className="font-ruda text-white/80">Institutional</div>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-white/20">
              <p className="font-ruda text-xl">
                <strong>Total Area:</strong> 155,579 sq.ft
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-sanchez text-4xl md:text-5xl font-bold mb-6">
              Let's Create Your Project
            </h2>
            <p className="font-ruda text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Ready to bring your vision to life? Get in touch with us today.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-10 py-6 bg-brick hover:bg-brick/90 text-white text-lg font-semibold rounded-lg shadow-lg transition-all duration-300"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
