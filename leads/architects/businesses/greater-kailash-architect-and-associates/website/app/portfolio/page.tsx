"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Modern Family Residence",
      category: "Residential",
      location: "Hauz Khas",
      description: "A contemporary family home blending modern aesthetics with functional living spaces.",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      year: "2024",
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      location: "Delhi",
      description: "State-of-the-art office building designed for productivity and collaboration.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
      year: "2024",
    },
    {
      title: "Boutique Hotel",
      category: "Hospitality",
      location: "Gurgaon",
      description: "Luxurious boutique hotel offering unique guest experiences and elegant design.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      year: "2023",
    },
    {
      title: "Luxury Apartment",
      category: "Residential",
      location: "Noida",
      description: "High-end residential unit with panoramic views and premium finishes.",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      year: "2024",
    },
    {
      title: "Urban Park Design",
      category: "Landscape",
      location: "Delhi",
      description: "Community park featuring sustainable landscaping and recreational facilities.",
      image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=80",
      year: "2023",
    },
    {
      title: "Restaurant Interior",
      category: "Interior",
      location: "Greater Kailash",
      description: "Contemporary dining space with warm ambiance and thoughtful design details.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
      year: "2024",
    },
    {
      title: "Educational Campus",
      category: "Institutional",
      location: "Faridabad",
      description: "Modern educational facility designed to inspire learning and creativity.",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
      year: "2023",
    },
    {
      title: "Wellness Center",
      category: "Commercial",
      location: "Hauz Khas",
      description: "Holistic wellness facility combining architecture with nature.",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
      year: "2024",
    },
    {
      title: "Rooftop Garden",
      category: "Landscape",
      location: "Gurgaon",
      description: "Urban rooftop transformation into a lush green oasis.",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80",
      year: "2023",
    },
  ];

  const categories = [
    "All",
    "Residential",
    "Commercial",
    "Hospitality",
    "Landscape",
    "Interior",
    "Institutional",
  ];

  return (
    <div className="pt-16">
      {/* Hero Section with Animated Grid */}
      <section className="relative py-32 bg-gradient-to-br from-primary-50 to-aqua-light/10 overflow-hidden">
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
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-dark mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-dark-light font-body">
              Explore our collection of 106+ projects spanning residential,
              commercial, and institutional architecture across Delhi NCR.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b border-primary/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">
                106+
              </h3>
              <p className="text-dark-light font-body">Projects Completed</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">
                50+
              </h3>
              <p className="text-dark-light font-body">Happy Clients</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">
                7
              </h3>
              <p className="text-dark-light font-body">Project Categories</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">
                11
              </h3>
              <p className="text-dark-light font-body">Years Experience</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors font-heading font-semibold"
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="relative h-80">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-block px-3 py-1 bg-primary rounded-full text-sm font-semibold">
                      {project.category}
                    </span>
                    <span className="text-sm text-primary-200">{project.year}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-1">{project.title}</h3>
                  <p className="text-primary-200 mb-2">{project.location}</p>
                  <p className="text-sm text-primary-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Load More */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <p className="text-dark-light font-body mb-4">
              Showing 9 of 106+ projects
            </p>
            <button className="px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-heading font-semibold text-lg">
              Load More Projects
            </button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary/90 to-aqua text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let's Create Your Dream Project
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90 font-body">
              Ready to transform your vision into reality? Our team is here to help
              bring your architectural dreams to life.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-dark rounded-lg hover:bg-gray-100 transition-colors font-heading font-semibold text-lg"
            >
              Start Your Project
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
