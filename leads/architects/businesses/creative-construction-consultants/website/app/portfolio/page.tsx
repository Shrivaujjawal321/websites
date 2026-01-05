"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Calendar, Ruler } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PulseBeams } from "@/components/ui/pulse-beams";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const projects = [
  {
    title: "Modern Residential Complex",
    category: "Residential",
    location: "Defence Colony, Delhi",
    year: "2023",
    area: "5,500 sq.ft",
    image: "/images/project-1.jpg",
    description: "A contemporary residential design blending modern aesthetics with functional living spaces."
  },
  {
    title: "Educational Institution Campus",
    category: "Educational",
    location: "South Delhi",
    year: "2022",
    area: "12,000 sq.ft",
    image: "/images/project-2.jpg",
    description: "Innovative educational space designed to inspire learning and collaboration."
  },
  {
    title: "Heritage Building Restoration",
    category: "Heritage Conservation",
    location: "Old Delhi",
    year: "2023",
    area: "8,200 sq.ft",
    image: "/images/project-3.jpg",
    description: "Careful restoration preserving historical character while adding modern functionality."
  },
  {
    title: "Urban Park Development",
    category: "Landscape",
    location: "Defence Colony",
    year: "2022",
    area: "15,000 sq.ft",
    image: "/images/project-4.jpg",
    description: "Green space design harmonizing nature with urban living."
  },
  {
    title: "Commercial Office Building",
    category: "Commercial",
    location: "Connaught Place",
    year: "2021",
    area: "10,500 sq.ft",
    image: "/images/project-5.jpg",
    description: "Professional workspace designed for productivity and employee wellbeing."
  },
  {
    title: "Luxury Villa",
    category: "Residential",
    location: "Greater Kailash",
    year: "2023",
    area: "7,800 sq.ft",
    image: "/images/project-6.jpg",
    description: "Bespoke luxury residence with attention to detail and premium finishes."
  }
];

const categories = ["All", "Residential", "Commercial", "Educational", "Heritage Conservation", "Landscape"];

export default function Portfolio() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        <PulseBeams className="opacity-30" />

        <div className="container-custom px-6 md:px-12 relative z-20">
          <motion.div
            initial="initial"
            animate="animate"
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-cardo font-bold mb-6 text-white"
            >
              Our Portfolio
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-charcoal-200"
            >
              Explore our journey through 49+ exceptional projects
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {categories.map((category) => (
              <button
                key={category}
                className="btn-outline text-sm py-3 px-6"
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
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden bg-charcoal-800 mb-4 aspect-[4/3]">
                  <div className="absolute inset-0 bg-gradient-to-br from-coral-500/20 to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-charcoal-400 text-6xl font-cardo">
                      {index + 1}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-charcoal-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-cardo text-xl">View Project</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <span className="text-coral-500 text-sm font-semibold uppercase tracking-wide">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-cardo font-bold text-white mt-1 group-hover:text-coral-500 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-charcoal-300 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-4 text-sm text-charcoal-400">
                    <div className="flex items-center space-x-2">
                      <MapPin size={16} className="text-coral-500" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar size={16} className="text-coral-500" />
                      <span>{project.year}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Ruler size={16} className="text-coral-500" />
                      <span>{project.area}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-cardo font-bold mb-4 text-white">
              Our Impact in Numbers
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { stat: "49+", label: "Projects Completed" },
              { stat: "67,356", label: "Total Sq.Ft" },
              { stat: "22", label: "Years Experience" },
              { stat: "15", label: "Team Members" }
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center card"
              >
                <div className="text-5xl font-cardo font-bold text-gradient mb-2">
                  {item.stat}
                </div>
                <p className="text-charcoal-300">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-cardo font-bold mb-6 text-white">
              Ready to Create Your Legacy?
            </h2>
            <p className="text-xl text-charcoal-300 mb-8">
              Let&apos;s discuss how we can bring your architectural vision to life.
            </p>
            <Link href="/contact/">
              <button className="btn-primary group">
                Start Your Project
                <ArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
