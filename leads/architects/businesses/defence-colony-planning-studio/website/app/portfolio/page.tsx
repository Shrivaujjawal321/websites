"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "Modern Residential Complex",
    category: "Residential",
    location: "Punjabi Bagh, Delhi",
    area: "45,000 sq.ft",
    year: "2023",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    description: "A contemporary residential development featuring sustainable design principles.",
  },
  {
    id: 2,
    title: "Heritage Villa Restoration",
    category: "Heritage Conservation",
    location: "Defence Colony, Delhi",
    area: "8,500 sq.ft",
    year: "2023",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
    description: "Careful restoration of a colonial-era villa preserving historic character.",
  },
  {
    id: 3,
    title: "Corporate Office Design",
    category: "Commercial",
    location: "Connaught Place, Delhi",
    area: "25,000 sq.ft",
    year: "2023",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
    description: "Contemporary office space designed for collaboration and productivity.",
  },
  {
    id: 4,
    title: "Boutique Hotel Interior",
    category: "Interior Architecture",
    location: "South Delhi",
    area: "35,000 sq.ft",
    year: "2023",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    description: "Luxurious hotel interiors blending modern comfort with local aesthetics.",
  },
  {
    id: 5,
    title: "Educational Campus",
    category: "Institutional",
    location: "Rohini, Delhi",
    area: "52,000 sq.ft",
    year: "2022",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
    description: "Innovative educational facility promoting interactive learning environments.",
  },
  {
    id: 6,
    title: "Urban Park Design",
    category: "Landscape Architecture",
    location: "Punjabi Bagh, Delhi",
    area: "18,000 sq.ft",
    year: "2022",
    image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=800&h=600&fit=crop",
    description: "Public green space enhancing community interaction and well-being.",
  },
  {
    id: 7,
    title: "Luxury Penthouse",
    category: "Residential",
    location: "Vasant Vihar, Delhi",
    area: "12,000 sq.ft",
    year: "2022",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&h=600&fit=crop",
    description: "High-end residential interior showcasing bespoke craftsmanship.",
  },
  {
    id: 8,
    title: "Retail Showroom",
    category: "Commercial",
    location: "Karol Bagh, Delhi",
    area: "15,000 sq.ft",
    year: "2022",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
    description: "Dynamic retail space designed to enhance customer experience.",
  },
];

const categories = ["All", "Residential", "Commercial", "Institutional", "Interior Architecture", "Landscape Architecture", "Heritage Conservation"];

export default function Portfolio() {
  return (
    <div className="w-full pt-16">
      {/* Hero Section with Animated Grid Pattern */}
      <section className="relative py-32 bg-gray-900 text-white overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.3}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-primary-500/20 stroke-primary-500/20",
          )}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Portfolio</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto font-body">
              Explore our recent projects showcasing innovation and excellence across diverse architectural disciplines
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-lg mb-4 aspect-[4/3]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <p className="text-white font-body text-sm">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <div className="flex items-center gap-2 text-gray-600 text-sm font-body mb-1">
                  <MapPin size={16} />
                  <span>{project.location}</span>
                </div>
                <div className="flex items-center gap-4 text-gray-500 text-sm font-body">
                  <span>{project.area}</span>
                  <span>•</span>
                  <span>{project.year}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Project Portfolio Overview
            </h2>
            <p className="text-lg text-gray-600 font-body">
              15 years of creating exceptional spaces across Delhi NCR
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center p-6 bg-white rounded-lg shadow-sm"
            >
              <div className="text-4xl font-bold text-primary mb-2">67+</div>
              <div className="text-gray-600 font-body">Total Projects</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-6 bg-white rounded-lg shadow-sm"
            >
              <div className="text-4xl font-bold text-primary mb-2">26</div>
              <div className="text-gray-600 font-body">Residential</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-6 bg-white rounded-lg shadow-sm"
            >
              <div className="text-4xl font-bold text-primary mb-2">20</div>
              <div className="text-gray-600 font-body">Commercial</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center p-6 bg-white rounded-lg shadow-sm"
            >
              <div className="text-4xl font-bold text-primary mb-2">13</div>
              <div className="text-gray-600 font-body">Institutional</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let's Create Your Next Project
            </h2>
            <p className="text-xl text-primary-100 mb-8 font-body">
              Ready to bring your architectural vision to life?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-md hover:bg-primary-50 transition-all duration-200 font-body font-semibold shadow-lg hover:shadow-xl group"
            >
              Start Your Project
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
