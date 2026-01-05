"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Modern Family Residence",
      category: "Residential",
      location: "Janakpuri",
      image: "/images/project-1.png",
      description: "A contemporary family home designed with open spaces and natural light",
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      location: "Delhi",
      image: "/images/project-2.png",
      description: "Innovative workspace that fosters collaboration and productivity",
    },
    {
      title: "Boutique Office",
      category: "Commercial",
      location: "Gurgaon",
      image: "/images/project-3.png",
      description: "Sophisticated office space with modern amenities and design",
    },
    {
      title: "Luxury Apartment",
      category: "Residential",
      location: "Noida",
      image: "/images/project-4.png",
      description: "High-end residential space combining comfort with elegance",
    },
  ];

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-slate-50 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
          )}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-800">
                Portfolio
              </span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Explore our collection of 92+ projects spanning residential, commercial, and institutional architecture
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                  {/* Overlay Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <span className="inline-block px-3 py-1 bg-primary-600 text-white text-sm font-medium rounded-full w-fit mb-3">
                      {project.category}
                    </span>
                    <h3 className="font-serif text-3xl font-bold text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-primary-100 mb-2">{project.location}</p>
                    <p className="text-white/90 text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Load More (Placeholder) */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <p className="text-slate-600 mb-6">
              Showcasing featured projects from our portfolio of 92+ completed works
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "92+", label: "Projects Completed" },
              { value: "9", label: "Years Experience" },
              { value: "4", label: "Service Categories" },
              { value: "100%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-primary-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            Let's Create Something Amazing Together
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-slate-600 mb-10"
          >
            Ready to transform your space? Get in touch with us today.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-all hover:shadow-xl hover:shadow-primary-200 font-medium"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}
