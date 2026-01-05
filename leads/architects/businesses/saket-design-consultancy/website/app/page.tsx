"use client";

import { Boxes } from "@/components/ui/background-boxes";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Award, Users, Building2, CheckCircle } from "lucide-react";

const services = [
  {
    title: "Commercial Spaces",
    description: "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
    icon: Building2,
  },
  {
    title: "Sustainable Architecture",
    description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
    icon: CheckCircle,
  },
  {
    title: "Urban Planning",
    description: "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
    icon: Users,
  },
  {
    title: "Heritage Conservation",
    description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
    icon: Award,
  },
];

const projects = [
  {
    title: "Modern Commercial Complex",
    category: "Commercial",
    location: "South Extension",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
  },
  {
    title: "Sustainable Residential Tower",
    category: "Residential",
    location: "Delhi NCR",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
  },
  {
    title: "Heritage Building Restoration",
    category: "Heritage Conservation",
    location: "Old Delhi",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop",
  },
  {
    title: "Urban Mixed-Use Development",
    category: "Urban Planning",
    location: "Gurgaon",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=600&fit=crop",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section with Background Boxes */}
      <section className="h-screen relative w-full overflow-hidden bg-raisin-black flex flex-col items-center justify-center">
        <div className="absolute inset-0 w-full h-full bg-raisin-black z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-lora font-bold text-cream mb-6"
          >
            Designing Spaces That Inspire
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-cream/80 mb-8 font-barlow"
          >
            With 19 years of architectural excellence in South Extension, we transform visions into iconic structures.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/contact"
              className="bg-gold text-raisin-dark px-8 py-4 rounded-md font-barlow font-semibold hover:bg-gold-light transition-all duration-300 inline-flex items-center justify-center group"
            >
              Start Your Project
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link
              href="/portfolio"
              className="border-2 border-gold text-gold px-8 py-4 rounded-md font-barlow font-semibold hover:bg-gold hover:text-raisin-dark transition-all duration-300 inline-flex items-center justify-center"
            >
              View Portfolio
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-raisin-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-lora font-bold text-cream mb-4">
              Why Saket Design Consultancy?
            </h2>
            <p className="text-xl text-cream/70 font-barlow">
              Excellence backed by experience and recognition
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "19+ Years Experience", desc: "Proven track record with 80+ successful projects across South Extension and beyond." },
              { title: "Award-Winning Design", desc: "Recognized with 5 industry awards for design excellence and innovation." },
              { title: "Expert Team", desc: "3 dedicated professionals including 3 licensed architects working on your project." },
              { title: "Client-Centric Approach", desc: "Human-centric design focused on user experience" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-raisin-black border border-raisin-light/20 p-6 rounded-lg hover:border-gold/50 transition-all duration-300"
              >
                <h3 className="text-xl font-lora font-bold text-gold mb-3">
                  {item.title}
                </h3>
                <p className="text-cream/70 font-barlow">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-raisin-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-lora font-bold text-cream mb-4">
              What We Do
            </h2>
            <p className="text-xl text-cream/70 font-barlow">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-raisin-dark border border-raisin-light/20 p-8 rounded-lg hover:border-gold/50 transition-all duration-300 group"
              >
                <service.icon className="w-12 h-12 text-gold mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-lora font-bold text-cream mb-4">
                  {service.title}
                </h3>
                <p className="text-cream/70 font-barlow">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center text-gold hover:text-gold-light transition-colors font-barlow font-semibold text-lg"
            >
              Explore All Services
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-raisin-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-lora font-bold text-cream mb-4">
              Our Latest Work
            </h2>
            <p className="text-xl text-cream/70 font-barlow">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer overflow-hidden rounded-lg bg-raisin-black"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-raisin-black via-raisin-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-gold text-sm font-barlow mb-1">{project.category}</p>
                    <h3 className="text-cream font-lora font-bold text-lg">{project.title}</h3>
                    <p className="text-cream/70 text-sm font-barlow">{project.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-flex items-center text-gold hover:text-gold-light transition-colors font-barlow font-semibold text-lg"
            >
              View Full Portfolio
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-raisin-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-lora font-bold text-cream mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-cream/70 font-barlow mb-8">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="bg-gold text-raisin-dark px-10 py-5 rounded-md font-barlow font-semibold text-lg hover:bg-gold-light transition-all duration-300 inline-flex items-center justify-center group"
            >
              Schedule a Consultation
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
