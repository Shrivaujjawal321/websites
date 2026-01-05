"use client";

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin } from "lucide-react";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Modern Family Residence",
      category: "Residential",
      location: "Civil Lines",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      description: "A contemporary family home blending modern aesthetics with functional design",
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      location: "Delhi",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
      description: "State-of-the-art corporate office with sustainable design principles",
    },
    {
      title: "Boutique Office",
      category: "Commercial",
      location: "Gurgaon",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
      description: "Innovative workspace design fostering creativity and collaboration",
    },
    {
      title: "Luxury Apartment",
      category: "Residential",
      location: "Noida",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      description: "High-end apartment with sophisticated interiors and premium finishes",
    },
    {
      title: "Healthcare Center",
      category: "Healthcare",
      location: "Delhi NCR",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
      description: "Modern healthcare facility designed for patient comfort and efficiency",
    },
    {
      title: "Heritage Restoration",
      category: "Conservation",
      location: "Old Delhi",
      image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80",
      description: "Careful restoration of historic architecture preserving cultural heritage",
    },
    {
      title: "Retail Space",
      category: "Commercial",
      location: "Connaught Place",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
      description: "Dynamic retail environment with eye-catching design elements",
    },
    {
      title: "Residential Villa",
      category: "Residential",
      location: "Gurgaon",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      description: "Luxurious villa with seamless indoor-outdoor living spaces",
    },
  ];

  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-plum-100 via-plum-50 to-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 font-vidaloka text-plum-950">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-plum-700 max-w-3xl mx-auto font-rubik">
              Explore our collection of 85+ projects spanning residential, commercial, and institutional architecture
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative h-96 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-plum-950 via-plum-950/60 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                  <div className="transform translate-y-0 transition-transform duration-300 group-hover:-translate-y-2">
                    <div className="inline-block bg-plum-700/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-rubik mb-3">
                      {project.category}
                    </div>
                    <h3 className="text-2xl font-bold mb-2 font-vidaloka">
                      {project.title}
                    </h3>
                    <div className="flex items-center text-plum-100 font-rubik mb-3">
                      <MapPin size={16} className="mr-2" />
                      {project.location}
                    </div>
                    <p className="text-plum-100 font-rubik opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {project.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-plum-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              {
                value: "85+",
                label: "Projects Completed",
                description: "Successfully delivered across diverse sectors",
              },
              {
                value: "100%",
                label: "Client Satisfaction",
                description: "Commitment to exceeding expectations",
              },
              {
                value: "13",
                label: "Years Experience",
                description: "Building excellence since 2012",
              },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-lg"
              >
                <div className="text-5xl md:text-6xl font-bold text-plum-700 mb-3 font-vidaloka">
                  {stat.value}
                </div>
                <h3 className="text-xl font-bold mb-2 font-vidaloka text-plum-950">
                  {stat.label}
                </h3>
                <p className="text-plum-700 font-rubik">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-plum-900 to-berry-900 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-vidaloka">
              Ready to Create Your Vision?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-plum-100 font-rubik">
              Let&apos;s discuss how we can bring your architectural dreams to life
            </p>
            <a
              href="/contact"
              className="bg-white text-plum-900 px-8 py-4 rounded-lg hover:bg-plum-100 transition-all font-rubik font-medium text-lg shadow-lg hover:shadow-xl inline-block"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
