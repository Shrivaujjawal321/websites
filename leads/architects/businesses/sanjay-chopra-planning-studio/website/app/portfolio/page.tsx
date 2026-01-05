"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { MapPin, Calendar, Square, ArrowRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Modern Healthcare Facility",
    category: "Healthcare Architecture",
    location: "Gurugram DLF Phase 1",
    year: "2023",
    area: "15,000 sq.ft",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
    description:
      "A state-of-the-art healthcare facility designed to provide optimal patient care with modern amenities.",
  },
  {
    id: 2,
    title: "Luxury Residential Villa",
    category: "Residential Design",
    location: "Delhi NCR",
    year: "2023",
    area: "8,500 sq.ft",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    description:
      "An elegant residential villa combining contemporary design with sustainable living principles.",
  },
  {
    id: 3,
    title: "Boutique Hotel Design",
    category: "Hospitality Design",
    location: "Gurugram",
    year: "2022",
    area: "25,000 sq.ft",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    description:
      "A boutique hotel that blends luxury hospitality with local architectural elements.",
  },
  {
    id: 4,
    title: "Corporate Office Complex",
    category: "Commercial",
    location: "Gurugram DLF Phase 1",
    year: "2022",
    area: "30,000 sq.ft",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    description:
      "A modern office complex designed to foster collaboration and productivity.",
  },
  {
    id: 5,
    title: "Contemporary Residence",
    category: "Residential Design",
    location: "Delhi NCR",
    year: "2021",
    area: "6,200 sq.ft",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    description:
      "A contemporary home that maximizes natural light and creates flowing indoor-outdoor spaces.",
  },
  {
    id: 6,
    title: "Medical Center Renovation",
    category: "Healthcare Architecture",
    location: "Gurugram",
    year: "2021",
    area: "12,000 sq.ft",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=80",
    description:
      "Complete renovation of an existing medical center with updated facilities and improved patient flow.",
  },
  {
    id: 7,
    title: "Residential Apartment Complex",
    category: "Residential Design",
    location: "Delhi NCR",
    year: "2020",
    area: "45,000 sq.ft",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    description:
      "A multi-family residential complex with shared amenities and sustainable design features.",
  },
  {
    id: 8,
    title: "Restaurant & Cafe Design",
    category: "Hospitality Design",
    location: "Gurugram DLF Phase 1",
    year: "2020",
    area: "4,500 sq.ft",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    description:
      "An inviting restaurant space that creates memorable dining experiences through thoughtful design.",
  },
];

const categories = ["All", "Healthcare Architecture", "Residential Design", "Hospitality Design", "Commercial"];

export default function Portfolio() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-caribbean-primary to-caribbean-dark overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.2}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%]"
          )}
        />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white space-y-6"
          >
            <h1 className="text-5xl md:text-7xl font-bold">Our Portfolio</h1>
            <p className="text-xl md:text-2xl text-caribbean-light max-w-3xl mx-auto">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              Over 20 years, we've had the privilege of working on 92+ diverse projects spanning
              355,882 sq.ft. Each project represents our commitment to creating spaces that inspire,
              function flawlessly, and stand the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-caribbean-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-caribbean-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-caribbean-primary" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-caribbean-primary" />
                      <span>{project.year}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Square className="w-4 h-4 text-caribbean-primary" />
                      <span>{project.area}</span>
                    </div>
                  </div>

                  <button className="flex items-center text-caribbean-primary font-semibold hover:text-caribbean-dark transition-colors group/btn">
                    View Details
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-caribbean-primary to-caribbean-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">92+</div>
              <div className="text-caribbean-light">Total Projects</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">36</div>
              <div className="text-caribbean-light">Residential</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">27</div>
              <div className="text-caribbean-light">Commercial</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">18</div>
              <div className="text-caribbean-light">Institutional</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-6 max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-600">
              Let's create something remarkable together. Contact us to discuss your vision.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-caribbean-primary to-caribbean-dark text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300 text-lg"
              >
                Get Started
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
