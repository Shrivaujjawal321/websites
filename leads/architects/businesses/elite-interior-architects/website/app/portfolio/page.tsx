"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { MapPin, Calendar, Ruler } from "lucide-react";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Modern Residential Villa",
      category: "Residential",
      location: "Punjabi Bagh, Delhi",
      year: "2023",
      area: "4,500 sq.ft",
      description: "A contemporary residential design that seamlessly blends indoor and outdoor living spaces with sustainable materials and energy-efficient systems.",
    },
    {
      title: "International School Campus",
      category: "Educational",
      location: "Delhi NCR",
      year: "2022",
      area: "25,000 sq.ft",
      description: "State-of-the-art educational facility designed to foster creativity and collaboration with flexible learning spaces and modern amenities.",
    },
    {
      title: "Premium Healthcare Center",
      category: "Healthcare",
      location: "West Delhi",
      year: "2023",
      area: "12,000 sq.ft",
      description: "Advanced healthcare facility combining patient comfort with operational efficiency through thoughtful spatial planning and natural lighting.",
    },
    {
      title: "Heritage Building Restoration",
      category: "Conservation",
      location: "Central Delhi",
      year: "2021",
      area: "8,500 sq.ft",
      description: "Careful restoration and adaptive reuse of a historic structure, preserving architectural heritage while adding modern functionality.",
    },
    {
      title: "Luxury Apartment Complex",
      category: "Residential",
      location: "Punjabi Bagh Extension",
      year: "2022",
      area: "35,000 sq.ft",
      description: "High-end residential development featuring premium amenities, sustainable design, and contemporary aesthetics.",
    },
    {
      title: "Corporate Office Tower",
      category: "Commercial",
      location: "Connaught Place",
      year: "2023",
      area: "50,000 sq.ft",
      description: "Modern office space designed for productivity and collaboration with flexible work environments and green building features.",
    },
  ];

  const categories = ["All", "Residential", "Educational", "Healthcare", "Commercial", "Conservation"];

  return (
    <div className="pt-16">
      {/* Hero Section with Animated Grid */}
      <section className="relative h-[60vh] w-full overflow-hidden bg-prussian flex items-center justify-center">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.2}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-light/30 stroke-light/30"
          )}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-5xl md:text-6xl font-bold text-light mb-6"
          >
            Our Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body text-xl text-light/80"
          >
            Explore our recent projects showcasing innovation and excellence
          </motion.p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-prussian/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="px-6 py-2 rounded-full border-2 border-ocean text-ocean hover:bg-ocean hover:text-light transition-all duration-200 font-body font-semibold"
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group"
              >
                {/* Project Image Placeholder */}
                <div className="relative h-64 bg-gradient-to-br from-prussian to-ocean overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-light/20 font-heading text-6xl font-bold">
                      {project.category.charAt(0)}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-prussian/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-ocean/10 text-ocean text-sm font-body font-semibold rounded-full">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl font-bold text-prussian mb-3">
                    {project.title}
                  </h3>

                  <p className="font-body text-prussian/70 mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="space-y-2 border-t border-prussian/10 pt-4">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-ocean" />
                      <span className="font-body text-prussian/70">{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-ocean" />
                      <span className="font-body text-prussian/70">{project.year}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Ruler className="w-4 h-4 text-ocean" />
                      <span className="font-body text-prussian/70">{project.area}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-prussian mb-4">
              Our Impact
            </h2>
            <p className="font-body text-xl text-prussian/70">
              Numbers that speak to our commitment and excellence
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "44+", label: "Projects Delivered" },
              { value: "171,825", label: "Square Feet Designed" },
              { value: "19", label: "Years of Experience" },
              { value: "4", label: "Industry Awards" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-light p-8 rounded-lg"
              >
                <div className="font-heading text-4xl md:text-5xl font-bold text-ocean mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-prussian/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-lg shadow-xl text-center"
          >
            <div className="text-ocean text-6xl mb-6">&quot;</div>
            <p className="font-body text-2xl text-prussian mb-8 italic">
              Working with Elite Interior Architects was an exceptional experience. Their attention to detail
              and understanding of our vision resulted in a space that exceeded our expectations.
            </p>
            <div className="font-heading text-lg font-bold text-prussian">Satisfied Client</div>
            <div className="font-body text-prussian/70">Residential Project, Punjabi Bagh</div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-prussian">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-light mb-6">
            Let's Create Your Next Project
          </h2>
          <p className="font-body text-xl text-light/80 mb-12">
            Ready to transform your vision into reality? Get in touch with us today.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-light text-prussian font-body font-semibold rounded-lg hover:bg-light/90 transition-all duration-200 transform hover:scale-105"
          >
            Start Your Project
          </a>
        </div>
      </section>
    </div>
  );
}
