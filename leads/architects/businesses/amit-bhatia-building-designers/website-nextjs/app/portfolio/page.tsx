"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { MapPin } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      title: "Modern Family Residence",
      category: "Residential",
      location: "Kalkaji",
      description: "A contemporary family home blending modern aesthetics with functional living spaces.",
      image: "/images/project-1.png",
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      location: "Delhi",
      description: "State-of-the-art office space designed for collaboration and innovation.",
      image: "/images/project-2.png",
    },
    {
      title: "Boutique Office",
      category: "Commercial",
      location: "Gurgaon",
      description: "Elegant office design combining sophistication with functionality.",
      image: "/images/project-3.png",
    },
    {
      title: "Luxury Apartment",
      category: "Residential",
      location: "Noida",
      description: "High-end residential interiors with premium finishes and smart design.",
      image: "/images/project-4.png",
    },
    {
      title: "Retail Showroom",
      category: "Commercial",
      location: "Delhi",
      description: "Contemporary retail space optimized for customer experience.",
      image: "/images/project-1.png",
    },
    {
      title: "Urban Villa",
      category: "Residential",
      location: "Kalkaji",
      description: "Modern villa design with sustainable and eco-friendly features.",
      image: "/images/project-2.png",
    },
    {
      title: "Mixed-Use Development",
      category: "Urban Planning",
      location: "Delhi NCR",
      description: "Comprehensive urban planning project integrating residential and commercial spaces.",
      image: "/images/project-3.png",
    },
    {
      title: "Restaurant Interior",
      category: "Interior Architecture",
      location: "Gurgaon",
      description: "Sophisticated dining space with contemporary aesthetics and ambiance.",
      image: "/images/project-4.png",
    },
  ];

  const categories = ["All", "Residential", "Commercial", "Interior Architecture", "Urban Planning"];

  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%]"
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-gradient">
              Our Portfolio
            </h1>
            <p className="text-xl text-neutral-300 leading-relaxed">
              Explore our collection of 148+ projects spanning residential, commercial, and institutional architecture
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-24 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl bg-neutral-800 hover:shadow-xl hover:shadow-primary-500/10 transition-all"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold text-primary-400 bg-primary-500/10 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-neutral-400">
                      <MapPin size={12} />
                      <span>{project.location}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-display font-semibold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-neutral-400 line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-primary-600/10"></div>
        <AnimatedGridPattern
          numSquares={20}
          maxOpacity={0.1}
          duration={3}
          className="absolute inset-0"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4 text-gradient">
              Portfolio Highlights
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              Years of experience delivering exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "148+", label: "Completed Projects" },
              { value: "14", label: "Years in Business" },
              { value: "95%", label: "Client Satisfaction" },
              { value: "8", label: "Team Members" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-neutral-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-neutral-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-gradient">
              Ready to Start Your Project?
            </h2>
            <p className="text-neutral-300 text-lg mb-8">
              Let's create something exceptional together
            </p>
            <a
              href="/contact"
              className="inline-block bg-gradient-to-r from-primary-500 to-primary-600 text-neutral-950 px-8 py-4 rounded-full font-semibold hover:from-primary-400 hover:to-primary-500 transition-all hover:shadow-lg hover:shadow-primary-500/20"
            >
              Get In Touch
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
