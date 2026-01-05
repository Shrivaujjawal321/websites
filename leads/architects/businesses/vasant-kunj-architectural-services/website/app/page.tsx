"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { ArrowRight, Award, Users, Building2, Leaf, Heart, Lightbulb } from "lucide-react";

const beams = [
  {
    path: "M269 220.5H16.5C10.9772 220.5 6.5 224.977 6.5 230.5V398.5",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["0%", "0%", "200%"],
        x2: ["0%", "0%", "180%"],
        y1: ["80%", "0%", "0%"],
        y2: ["100%", "20%", "20%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 6.5, cy: 398.5, r: 6 },
      { cx: 269, cy: 220.5, r: 6 },
    ],
  },
  {
    path: "M568 200H841C846.523 200 851 195.523 851 190V40",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["20%", "100%", "100%"],
        x2: ["0%", "90%", "90%"],
        y1: ["80%", "80%", "-20%"],
        y2: ["100%", "100%", "0%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 851, cy: 34, r: 6.5 },
      { cx: 568, cy: 200, r: 6 },
    ],
  },
];

const gradientColors = {
  start: "#8CB4B5",
  middle: "#5F8A8B",
  end: "#3E5F60",
};

const teamMembers = [
  {
    id: 1,
    name: "Principal Architect",
    designation: "Lead Designer",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
  },
  {
    id: 2,
    name: "Senior Architect",
    designation: "Healthcare Specialist",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
  {
    id: 3,
    name: "Lead Designer",
    designation: "Sustainable Design",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
  },
  {
    id: 4,
    name: "Project Manager",
    designation: "Client Relations",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
  },
];

const stats = [
  { label: "Projects Completed", value: "150+", icon: Building2 },
  { label: "Years Experience", value: "19", icon: Award },
  { label: "Happy Clients", value: "120+", icon: Users },
  { label: "Awards Won", value: "40+", icon: Award },
];

const services = [
  {
    title: "Sustainable Architecture",
    description: "Eco-friendly designs that harmonize with nature and reduce environmental impact",
    icon: Leaf,
  },
  {
    title: "Healthcare Architecture",
    description: "Specialized healthcare facilities designed for patient comfort and operational efficiency",
    icon: Heart,
  },
  {
    title: "Innovative Design",
    description: "Creative solutions for modern living challenges with cutting-edge technology",
    icon: Lightbulb,
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero Section with Background Paths */}
      <section className="relative">
        <BackgroundPaths title="Transforming Spaces">
          <div className="flex flex-col items-center gap-6 mt-8">
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-2xl text-center font-assistant">
              Innovative solutions for modern living challenges through sustainable green architecture
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/portfolio"
                className="group bg-teal hover:bg-teal-dark text-white px-8 py-4 rounded-full font-assistant font-semibold transition-all duration-300 hover:shadow-xl flex items-center justify-center"
              >
                View Our Work
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link
                href="/contact"
                className="border-2 border-teal text-teal hover:bg-teal hover:text-white px-8 py-4 rounded-full font-assistant font-semibold transition-all duration-300 flex items-center justify-center"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </BackgroundPaths>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-teal/10 rounded-full mb-4">
                  <stat.icon className="text-teal" size={32} />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-teal-dark font-spectral mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-assistant">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-teal-dark font-spectral mb-4">
              Our Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-assistant">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="group bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl border border-gray-200 hover:border-teal hover:shadow-xl transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-teal/10 rounded-full mb-6 group-hover:bg-teal group-hover:scale-110 transition-all duration-300">
                  <service.icon className="text-teal group-hover:text-white transition-colors" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-teal-dark font-spectral mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 font-assistant leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center text-teal hover:text-teal-dark font-assistant font-semibold text-lg transition-colors"
            >
              View All Services
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-teal-dark font-spectral mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-assistant">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((project, index) => (
              <motion.div
                key={project}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-[4/3] relative overflow-hidden bg-gray-200">
                  <Image
                    src={`https://images.unsplash.com/photo-${
                      project === 1
                        ? "1600607687939-ce26ef3d5948"
                        : project === 2
                        ? "1600607687644-c7171b42498b"
                        : "1600607688969-a5bfcd646154"
                    }?w=800&q=80`}
                    alt={`Project ${project}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-dark/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-bold font-spectral mb-2">
                    {project === 1
                      ? "Sustainable Residential"
                      : project === 2
                      ? "Healthcare Facility"
                      : "Modern Commercial"}
                  </h3>
                  <p className="text-sm font-assistant text-teal-light">
                    {project === 1
                      ? "Eco-friendly family home"
                      : project === 2
                      ? "State-of-the-art medical center"
                      : "Urban office complex"}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="bg-teal hover:bg-teal-dark text-white px-8 py-4 rounded-full font-assistant font-semibold transition-all duration-300 hover:shadow-xl inline-flex items-center"
            >
              View Full Portfolio
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Team Section with Pulse Beams */}
      <section className="relative overflow-hidden">
        <PulseBeams
          beams={beams}
          gradientColors={gradientColors}
          className="bg-teal-dark min-h-[600px]"
        >
          <div className="container mx-auto px-4 text-center text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold font-spectral mb-6">
                Meet Our Expert Team
              </h2>
              <p className="text-xl text-teal-light max-w-2xl mx-auto mb-12 font-assistant">
                Passionate architects dedicated to creating exceptional spaces
              </p>
              <div className="flex justify-center mb-12">
                <AnimatedTooltip items={teamMembers} />
              </div>
              <Link
                href="/about"
                className="bg-white text-teal-dark hover:bg-teal-light px-8 py-4 rounded-full font-assistant font-semibold transition-all duration-300 hover:shadow-xl inline-flex items-center"
              >
                Learn More About Us
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </motion.div>
          </div>
        </PulseBeams>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-teal to-teal-dark text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-spectral mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-teal-light max-w-2xl mx-auto mb-8 font-assistant">
              Let's collaborate to bring your architectural vision to life with sustainable design
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-teal-dark hover:bg-teal-light px-8 py-4 rounded-full font-assistant font-semibold transition-all duration-300 hover:shadow-xl inline-flex items-center justify-center"
              >
                Schedule Consultation
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <a
                href="tel:+919999999999"
                className="border-2 border-white hover:bg-white hover:text-teal-dark px-8 py-4 rounded-full font-assistant font-semibold transition-all duration-300 inline-flex items-center justify-center"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
