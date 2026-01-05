"use client";

import Link from "next/link";
import { Boxes } from "@/components/ui/background-boxes";
import { ArrowRight, Award, Users, Building2, Leaf } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const services = [
    {
      icon: Building2,
      title: "Commercial Spaces",
      description: "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
    },
    {
      icon: Leaf,
      title: "Sustainable Architecture",
      description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
    },
    {
      icon: Award,
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
    },
  ];

  const stats = [
    { value: "21+", label: "Years Experience" },
    { value: "68+", label: "Projects Completed" },
    { value: "14", label: "Team Members" },
    { value: "4", label: "Industry Awards" },
  ];

  const projects = [
    {
      title: "Modern Commercial Plaza",
      category: "Commercial",
      location: "Connaught Place",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    },
    {
      title: "Sustainable Office Complex",
      category: "Sustainable Architecture",
      location: "Delhi NCR",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    },
    {
      title: "Luxury Boutique Hotel",
      category: "Hospitality",
      location: "Central Delhi",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      location: "Connaught Place",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-white to-primary/5 pt-20">
        <div className="absolute inset-0 w-full h-full bg-white z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-30 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-heading mb-6 text-primary-foreground">
              Elite Planning Studio
            </h1>
            <p className="text-2xl sm:text-3xl font-heading text-primary mb-6">
              Innovation In Every Detail
            </p>
            <p className="text-lg sm:text-xl text-gray-700 font-body max-w-3xl mx-auto mb-8 leading-relaxed">
              With 21 years of architectural excellence in Connaught Place, we transform visions into iconic structures.
              Specializing in Commercial Spaces, Sustainable Architecture, and Hospitality Design.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-md font-body font-semibold hover:bg-primary-dusty transition-colors inline-flex items-center justify-center"
              >
                Start Your Project
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link
                href="/portfolio"
                className="border-2 border-primary text-primary-foreground px-8 py-4 rounded-md font-body font-semibold hover:bg-primary/10 transition-colors inline-flex items-center justify-center"
              >
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#1a1a1a] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold font-heading text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-300 font-body">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-primary-foreground">
              What We Do
            </h2>
            <p className="text-xl text-gray-600 font-body">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group p-8 rounded-lg border-2 border-primary/20 hover:border-primary hover:shadow-lg transition-all duration-300"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                  <service.icon className="text-primary group-hover:text-white transition-colors" size={32} />
                </div>
                <h3 className="text-2xl font-bold font-heading mb-4 text-primary-foreground">
                  {service.title}
                </h3>
                <p className="text-gray-600 font-body">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center text-primary font-body font-semibold hover:text-primary-dusty transition-colors"
            >
              Explore All Services
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20 bg-gradient-to-b from-white to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-primary-foreground">
              Our Latest Work
            </h2>
            <p className="text-xl text-gray-600 font-body">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl font-bold font-heading mb-2">{project.title}</h3>
                  <p className="text-primary-dusty font-body mb-1">{project.category}</p>
                  <p className="text-sm font-body">{project.location}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-md font-body font-semibold hover:bg-primary-dusty transition-colors inline-flex items-center"
            >
              View Full Portfolio
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-primary-foreground">
              Why Elite Planning Studio?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "21+ Years Experience",
                description: "Proven track record with 68+ successful projects across Connaught Place and beyond.",
              },
              {
                title: "Award-Winning Design",
                description: "Recognized with 4 industry awards for design excellence and innovation.",
              },
              {
                title: "Expert Team",
                description: "14 dedicated professionals including 2 licensed architects working on your project.",
              },
              {
                title: "Client-Centric Approach",
                description: "Human-centric design focused on user experience and satisfaction.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h3 className="text-xl font-bold font-heading mb-3 text-primary">
                  {item.title}
                </h3>
                <p className="text-gray-600 font-body">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="text-6xl text-primary mb-6">"</div>
            <blockquote className="text-2xl font-heading text-primary-foreground mb-8 leading-relaxed">
              Working with Elite Planning Studio was an exceptional experience. Their attention to detail and
              understanding of our vision resulted in a space that exceeded our expectations.
            </blockquote>
            <div className="font-body">
              <p className="font-semibold text-primary-foreground">Satisfied Client</p>
              <p className="text-gray-600">Residential Project, Connaught Place</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#1a1a1a] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl font-body mb-8 text-gray-300">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-md font-body font-semibold hover:bg-primary-dusty transition-colors inline-flex items-center"
            >
              Schedule a Consultation
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
