"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Commercial Excellence",
    category: "Commercial",
    location: "Delhi NCR",
    year: "2024",
    description: "Modern commercial space with sustainable design principles and innovative spatial planning",
  },
  {
    title: "Residential Harmony",
    category: "Residential",
    location: "Vasant Vihar",
    year: "2024",
    description: "Luxurious family home blending comfort with elegance through minimalist design",
  },
  {
    title: "Urban Innovation",
    category: "Mixed Use",
    location: "South Delhi",
    year: "2023",
    description: "Contemporary urban development with smart integration and sustainable features",
  },
  {
    title: "Minimalist Residence",
    category: "Residential",
    location: "Greater Kailash",
    year: "2023",
    description: "Clean lines and open spaces define this modern residential masterpiece",
  },
  {
    title: "Corporate Headquarters",
    category: "Commercial",
    location: "Connaught Place",
    year: "2023",
    description: "Sophisticated office space designed for productivity and collaboration",
  },
  {
    title: "Luxury Villa",
    category: "Residential",
    location: "Chhatarpur",
    year: "2022",
    description: "Exclusive villa combining traditional aesthetics with modern amenities",
  },
];

export default function Portfolio() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-ebony-800 to-ebony-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,.05)_25%,rgba(255,255,255,.05)_50%,transparent_50%,transparent_75%,rgba(255,255,255,.05)_75%,rgba(255,255,255,.05))] bg-[length:60px_60px]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="font-sans text-xl md:text-2xl text-ebony-100">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-ebony-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-ebony-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StatCard value="87+" label="Projects Completed" />
            <StatCard value="10+" label="Years Active" />
            <StatCard value="100%" label="Client Satisfaction" />
            <StatCard value="3" label="Service Categories" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-ebony-900 mb-6">
              Let&apos;s Create Something Amazing
            </h2>
            <p className="font-sans text-xl text-ebony-700 mb-8 max-w-2xl mx-auto">
              Ready to bring your architectural vision to life? Get in touch with our team today.
            </p>
            <Link href="/contact">
              <Button size="lg" className="font-sans">
                Start Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ProjectCard({ title, category, location, year, description, index }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group"
    >
      {/* Image Placeholder */}
      <div className="relative h-64 bg-gradient-to-br from-ebony-300 to-ebony-500 overflow-hidden">
        <div className="absolute inset-0 bg-ebony-900/20 group-hover:bg-ebony-900/40 transition-colors duration-300"></div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="font-sans text-sm font-semibold text-ebony-900">{category}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-serif text-2xl font-bold text-ebony-900 mb-3 group-hover:text-ebony-700 transition-colors duration-300">
          {title}
        </h3>
        <p className="font-sans text-ebony-600 mb-4 line-clamp-2">
          {description}
        </p>

        <div className="flex flex-wrap gap-4 text-sm text-ebony-500">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span className="font-sans">{location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span className="font-sans">{year}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="font-serif text-4xl md:text-5xl font-bold mb-2">{value}</div>
      <div className="font-sans text-ebony-300">{label}</div>
    </motion.div>
  );
}
