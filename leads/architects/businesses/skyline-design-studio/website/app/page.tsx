"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Building2, Landmark } from "lucide-react";
import { Boxes } from "@/components/ui/background-boxes";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";

const teamMembers = [
  {
    id: 1,
    name: "Priya Sharma",
    designation: "Lead Architect",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    designation: "Heritage Specialist",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Anjali Mehta",
    designation: "Landscape Designer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Vikram Singh",
    designation: "Project Manager",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop",
  },
];

const projects = [
  {
    title: "Modern Residence",
    category: "Residential",
    location: "Nehru Place",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
  },
  {
    title: "Corporate Office",
    category: "Commercial",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
  },
  {
    title: "Luxury Villa",
    category: "Residential",
    location: "Gurgaon",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
  },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-secondary">
        <div className="absolute inset-0 w-full h-full bg-secondary z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-30 container mx-auto px-6 lg:px-12 text-center">
          <motion.h1
            className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary">Skyline</span>
            <br />
            <span className="text-accent">Design Studio</span>
          </motion.h1>

          <motion.p
            className="font-body text-xl md:text-2xl text-accent-dark mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Creating spaces that blend functionality with aesthetic appeal
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link
              href="/portfolio"
              className="bg-primary hover:bg-primary-dark text-secondary px-8 py-4 rounded-lg font-body font-semibold transition-all duration-300 flex items-center gap-2 group"
            >
              View Portfolio
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link
              href="/contact"
              className="border-2 border-primary hover:bg-primary hover:text-secondary text-accent px-8 py-4 rounded-lg font-body font-semibold transition-all duration-300"
            >
              Contact Us
            </Link>
          </motion.div>

          {/* Team Members with Animated Tooltip */}
          <motion.div
            className="mt-16 flex justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="text-center">
              <p className="font-body text-accent-dark mb-4">Meet Our Expert Team</p>
              <AnimatedTooltip items={teamMembers} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-secondary-light">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-accent mb-6">
                About Skyline Design Studio
              </h2>
              <p className="font-body text-accent-dark text-lg mb-6 leading-relaxed">
                With 22 years of architectural excellence in Nehru Place, we transform visions into iconic structures. Specializing in Landscape Architecture and Heritage Conservation, we create spaces that inspire, function flawlessly, and stand the test of time.
              </p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center">
                  <p className="font-heading text-3xl text-primary font-bold">110+</p>
                  <p className="font-body text-accent-dark text-sm">Projects</p>
                </div>
                <div className="text-center">
                  <p className="font-heading text-3xl text-primary font-bold">22</p>
                  <p className="font-body text-accent-dark text-sm">Years</p>
                </div>
                <div className="text-center">
                  <p className="font-heading text-3xl text-primary font-bold">4</p>
                  <p className="font-body text-accent-dark text-sm">Team Members</p>
                </div>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-primary hover:text-primary-light font-body font-semibold transition-colors group"
              >
                Learn More
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] rounded-2xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop"
                alt="About Skyline Design Studio"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-accent mb-4">
              Featured Projects
            </h2>
            <p className="font-body text-accent-dark text-lg max-w-2xl mx-auto">
              Explore our portfolio of exceptional architectural designs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-heading text-2xl font-bold text-accent mb-2">
                    {project.title}
                  </h3>
                  <p className="font-body text-accent-dark">
                    {project.category} • {project.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-secondary px-8 py-4 rounded-lg font-body font-semibold transition-all duration-300 group"
            >
              View All Projects
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-secondary-light">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-accent mb-4">
              Our Services
            </h2>
            <p className="font-body text-accent-dark text-lg max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              className="bg-secondary p-8 rounded-2xl border border-primary/20 hover:border-primary transition-colors duration-300"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Building2 className="text-primary mb-4" size={48} />
              <h3 className="font-heading text-2xl font-bold text-accent mb-4">
                Landscape Architecture
              </h3>
              <p className="font-body text-accent-dark leading-relaxed mb-4">
                Professional landscape architecture services delivered with expertise, innovation, and attention to detail.
              </p>
              <ul className="font-body text-accent-dark space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Comprehensive design documentation
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  3D visualizations and renderings
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Project coordination and supervision
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="bg-secondary p-8 rounded-2xl border border-primary/20 hover:border-primary transition-colors duration-300"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Landmark className="text-primary mb-4" size={48} />
              <h3 className="font-heading text-2xl font-bold text-accent mb-4">
                Heritage Conservation
              </h3>
              <p className="font-body text-accent-dark leading-relaxed mb-4">
                Professional heritage conservation services delivered with expertise, innovation, and attention to detail.
              </p>
              <ul className="font-body text-accent-dark space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Comprehensive design documentation
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  3D visualizations and renderings
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  Project coordination and supervision
                </li>
              </ul>
            </motion.div>
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-primary hover:text-primary-light font-body font-semibold transition-colors group"
            >
              View All Services
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <motion.h2
            className="font-heading text-4xl md:text-5xl font-bold text-secondary mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Ready to Start Your Project?
          </motion.h2>
          <motion.p
            className="font-body text-xl text-secondary/80 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Let's discuss your vision and bring it to life with exceptional architecture.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary-light text-accent px-8 py-4 rounded-lg font-body font-semibold transition-all duration-300 group"
            >
              Get in Touch
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
