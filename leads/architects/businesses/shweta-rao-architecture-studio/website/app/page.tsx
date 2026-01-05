"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building2, Ruler, Award, Users } from "lucide-react";
import { Boxes } from "@/components/ui/background-boxes";
import { GridPattern } from "@/components/ui/animated-grid";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const stats = [
  { icon: Building2, label: "Projects Completed", value: "86+" },
  { icon: Ruler, label: "Total Area", value: "430,669 sq.ft" },
  { icon: Award, label: "Years Experience", value: "16" },
  { icon: Users, label: "Team Members", value: "8" },
];

const services = [
  {
    title: "Heritage Conservation",
    description: "Preserve architectural heritage while adapting historic structures for contemporary use.",
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80",
  },
  {
    title: "Landscape Architecture",
    description: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  },
];

const teamMembers = [
  {
    id: 1,
    name: "Shweta Rao",
    designation: "Principal Architect",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=80",
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    designation: "Senior Architect",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&q=80",
  },
  {
    id: 3,
    name: "Priya Sharma",
    designation: "Design Architect",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=80",
  },
  {
    id: 4,
    name: "Amit Verma",
    designation: "Project Manager",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=800&q=80",
  },
];

const projects = [
  {
    title: "Heritage Villa Restoration",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600585154340-be06660a46e1?w=800&q=80",
  },
  {
    title: "Modern Commercial Complex",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
  {
    title: "Educational Institution",
    category: "Institutional",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
  },
];

export default function Home() {
  return (
    <main className="pt-20">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-hunter-900">
        <div className="absolute inset-0 w-full h-full bg-hunter-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />
        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h1
              variants={fadeInUp}
              className="font-heading text-5xl md:text-7xl text-white mb-6"
            >
              Shweta Rao Architecture Studio
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="font-body text-xl md:text-2xl text-hunter-100 mb-8 max-w-3xl mx-auto"
            >
              Creating spaces that blend functionality with aesthetic appeal
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/portfolio"
                className="bg-hunter-500 text-white px-8 py-4 rounded-md hover:bg-hunter-600 transition-colors font-body font-medium inline-flex items-center justify-center"
              >
                View Portfolio <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link
                href="/contact"
                className="bg-white text-hunter-800 px-8 py-4 rounded-md hover:bg-hunter-50 transition-colors font-body font-medium"
              >
                Get Started
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-hunter-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                <stat.icon className="w-12 h-12 mx-auto mb-4 text-hunter-600" />
                <div className="font-heading text-4xl text-hunter-800 mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-hunter-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 relative overflow-hidden">
        <GridPattern className="opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl md:text-5xl text-hunter-800 mb-6">
                16 Years of Architectural Excellence
              </h2>
              <p className="font-body text-lg text-hunter-700 mb-6 leading-relaxed">
                Based in Malviya Nagar, Shweta Rao Architecture Studio has spent
                over 16 years transforming visions into reality through thoughtful
                design and meticulous execution.
              </p>
              <p className="font-body text-lg text-hunter-700 mb-8 leading-relaxed">
                With 86+ completed projects spanning 430,669 sq.ft, we continue to
                push boundaries while honoring the fundamental principles of good
                design. Our Traditional with Modern Elements approach ensures that
                every project we deliver is contextually responsive and
                aesthetically refined.
              </p>
              <Link
                href="/about"
                className="bg-hunter-600 text-white px-6 py-3 rounded-md hover:bg-hunter-700 transition-colors font-body font-medium inline-flex items-center"
              >
                Learn More <ArrowRight className="ml-2" size={20} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
                alt="Architecture Studio"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-hunter-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-hunter-800 mb-4">
              Our Services
            </h2>
            <p className="font-body text-lg text-hunter-600 max-w-2xl mx-auto">
              Comprehensive architectural services from concept to completion
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className="relative h-64">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-2xl text-hunter-800 mb-3">
                    {service.title}
                  </h3>
                  <p className="font-body text-hunter-600 mb-4">
                    {service.description}
                  </p>
                  <Link
                    href="/services"
                    className="text-hunter-600 hover:text-hunter-700 font-body font-medium inline-flex items-center"
                  >
                    Learn More <ArrowRight className="ml-2" size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-hunter-800 mb-4">
              Featured Projects
            </h2>
            <p className="font-body text-lg text-hunter-600 max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural projects
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="relative h-80">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-hunter-900/90 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="font-body text-hunter-200 text-sm mb-2">
                      {project.category}
                    </div>
                    <h3 className="font-heading text-2xl text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="bg-hunter-600 text-white px-8 py-4 rounded-md hover:bg-hunter-700 transition-colors font-body font-medium inline-flex items-center"
            >
              View All Projects <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Team Section with Animated Tooltips */}
      <section className="py-20 bg-hunter-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-hunter-800 mb-4">
              Meet Our Team
            </h2>
            <p className="font-body text-lg text-hunter-600 max-w-2xl mx-auto mb-8">
              Passionate professionals dedicated to architectural excellence
            </p>
            <div className="flex justify-center">
              <AnimatedTooltip items={teamMembers} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-hunter-800 text-white relative overflow-hidden">
        <GridPattern className="opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl md:text-5xl mb-6">
              Let's Create Something Remarkable
            </h2>
            <p className="font-body text-xl text-hunter-100 mb-8 max-w-2xl mx-auto">
              Ready to transform your vision into reality? We'd love to hear
              about your project.
            </p>
            <Link
              href="/contact"
              className="bg-white text-hunter-800 px-8 py-4 rounded-md hover:bg-hunter-50 transition-colors font-body font-medium inline-flex items-center"
            >
              Contact Us <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
