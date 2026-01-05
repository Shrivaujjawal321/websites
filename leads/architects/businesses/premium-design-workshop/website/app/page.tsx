"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { ArrowRight, Award, Users, Building, CheckCircle } from "lucide-react";

const services = [
  {
    title: "Sustainable Architecture",
    description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
    icon: Building,
  },
  {
    title: "Commercial Spaces",
    description: "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
    icon: Building,
  },
  {
    title: "Urban Planning",
    description: "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
    icon: Building,
  },
  {
    title: "Heritage Conservation",
    description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
    icon: Building,
  },
];

const teamMembers = [
  {
    id: 1,
    name: "Lead Architect",
    designation: "Principal Designer",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Senior Architect",
    designation: "Project Manager",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Design Director",
    designation: "Creative Lead",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Urban Planner",
    designation: "Planning Specialist",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
];

const stats = [
  { value: "20+", label: "Years Experience" },
  { value: "74+", label: "Projects Completed" },
  { value: "14", label: "Team Members" },
  { value: "3", label: "Industry Awards" },
];

const projects = [
  {
    title: "Modern Residential Complex",
    category: "Residential",
    location: "Vasant Vihar",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
  },
  {
    title: "Corporate Office Tower",
    category: "Commercial",
    location: "Delhi NCR",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
  },
  {
    title: "Sustainable Community Center",
    category: "Institutional",
    location: "Vasant Vihar",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800&h=600&fit=crop",
  },
  {
    title: "Heritage Restoration Project",
    category: "Conservation",
    location: "Old Delhi",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Paths */}
      <BackgroundPaths title="">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6"
        >
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-glaucous-dark">
            Premium Design
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-glaucous-primary to-glaucous-dark">
              Workshop
            </span>
          </h1>
          <p className="font-body text-xl md:text-2xl text-glaucous-600 max-w-2xl mx-auto">
            Redefining Urban Landscapes
          </p>
          <p className="font-body text-base md:text-lg text-glaucous-700 max-w-3xl mx-auto leading-relaxed">
            With 20 years of architectural excellence in Vasant Vihar, we transform visions into iconic structures.
            Specializing in sustainable architecture, commercial spaces, and urban planning.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link
              href="/contact"
              className="group px-8 py-4 bg-glaucous-primary text-white rounded-lg hover:bg-glaucous-dark transition-all duration-300 font-body font-medium text-lg flex items-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Start Your Project
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link
              href="/portfolio"
              className="px-8 py-4 bg-white border-2 border-glaucous-primary text-glaucous-primary rounded-lg hover:bg-glaucous-50 transition-all duration-300 font-body font-medium text-lg"
            >
              View Portfolio
            </Link>
          </div>
        </motion.div>
      </BackgroundPaths>

      {/* Stats Section */}
      <section className="py-16 bg-glaucous-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-heading text-4xl md:text-5xl font-bold text-glaucous-light mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-glaucous-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-glaucous-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-glaucous-dark mb-4">
              What We Do
            </h2>
            <p className="font-body text-lg text-glaucous-600 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-glaucous-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-glaucous-primary transition-colors">
                  <service.icon className="text-glaucous-primary group-hover:text-white transition-colors" size={32} />
                </div>
                <h3 className="font-heading text-2xl font-bold text-glaucous-dark mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-glaucous-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-glaucous-primary text-white rounded-lg hover:bg-glaucous-dark transition-all duration-300 font-body font-medium text-lg"
            >
              Explore All Services
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-glaucous-dark mb-4">
              Our Latest Work
            </h2>
            <p className="font-body text-lg text-glaucous-600 max-w-2xl mx-auto">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-glaucous-dark/90 via-glaucous-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="text-sm font-body text-glaucous-100 mb-2">
                      {project.category} • {project.location}
                    </div>
                    <h3 className="font-heading text-2xl font-bold mb-3">
                      {project.title}
                    </h3>
                    <Link
                      href="/portfolio"
                      className="inline-flex items-center gap-2 text-glaucous-light hover:text-white transition-colors font-body"
                    >
                      View Project
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-glaucous-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-glaucous-dark mb-6">
                Why Premium Design Workshop?
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: "20+ Years Experience",
                    description: "Proven track record with 74+ successful projects across Vasant Vihar and beyond.",
                  },
                  {
                    title: "Award-Winning Design",
                    description: "Recognized with 3 industry awards for design excellence and innovation.",
                  },
                  {
                    title: "Expert Team",
                    description: "14 dedicated professionals including 4 licensed architects working on your project.",
                  },
                  {
                    title: "Client-Centric Approach",
                    description: "Creating spaces that blend functionality with aesthetic appeal.",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <CheckCircle className="text-glaucous-primary flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="font-heading text-xl font-bold text-glaucous-dark mb-2">
                        {item.title}
                      </h3>
                      <p className="font-body text-glaucous-600">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=800&fit=crop"
                  alt="Premium Design Workshop Team"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-2xl shadow-xl">
                <div className="flex items-center gap-3 mb-3">
                  <Award className="text-glaucous-primary" size={32} />
                  <div>
                    <div className="font-heading text-3xl font-bold text-glaucous-dark">3</div>
                    <div className="font-body text-sm text-glaucous-600">Awards Won</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-glaucous-dark mb-4">
              Meet Our Team
            </h2>
            <p className="font-body text-lg text-glaucous-600 max-w-2xl mx-auto mb-8">
              Expert professionals dedicated to bringing your vision to life
            </p>
            <div className="flex justify-center">
              <AnimatedTooltip items={teamMembers} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-glaucous-dark to-glaucous-primary text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="font-body text-xl text-glaucous-100 mb-8">
              Let&apos;s discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-5 bg-white text-glaucous-primary rounded-lg hover:bg-glaucous-50 transition-all duration-300 font-body font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1"
            >
              Schedule a Consultation
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
