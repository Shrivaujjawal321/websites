"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { IconCloud } from "@/components/ui/interactive-icon-cloud";
import { Award, Users, Building2, CheckCircle } from "lucide-react";

const teamMembers = [
  { id: 1, name: "Lead Architect", designation: "Principal Designer", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400" },
  { id: 2, name: "Senior Architect", designation: "Project Manager", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400" },
  { id: 3, name: "Design Director", designation: "Creative Lead", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400" },
];

const techSlugs = ["autocad", "sketchup", "revit", "rhino", "3dsmax", "vray", "photoshop", "illustrator"];

export default function HomePage() {
  return (
    <>
      {/* Hero Section with Background Paths */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="absolute inset-0 opacity-30">
          <BackgroundPaths title="" />
        </div>

        <div className="relative z-10 container mx-auto px-4 md:px-6 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <motion.h1
              className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-zaffre-700 via-zaffre-600 to-zaffre-500 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Vasant Vihar Planning Consultants
            </motion.h1>

            <motion.p
              className="font-body text-xl md:text-2xl text-gray-700 mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Where Form Meets Function
            </motion.p>

            <motion.p
              className="font-body text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              With 14 years of architectural excellence in Pitampura, we transform visions into iconic structures. Specializing in Hospitality Design, Educational Spaces, and Landscape Architecture.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Link
                href="/contact"
                className="px-8 py-4 bg-zaffre-600 text-white rounded-full font-body font-semibold text-lg hover:bg-zaffre-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                Start Your Project
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-white text-zaffre-600 rounded-full font-body font-semibold text-lg hover:bg-gray-50 transition-all duration-300 border-2 border-zaffre-600 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                View Portfolio
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-zaffre-700 mb-4">
              What We Do
            </h2>
            <p className="font-body text-xl text-gray-600">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Hospitality Design", desc: "Create memorable hospitality experiences through architecture that delights guests and drives business.", icon: Building2 },
              { title: "Educational Spaces", desc: "Professional educational spaces services delivered with expertise and attention to detail.", icon: Users },
              { title: "Landscape Architecture", desc: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.", icon: CheckCircle },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <service.icon className="w-12 h-12 text-zaffre-600 mb-4" />
                <h3 className="font-heading text-2xl font-bold text-zaffre-700 mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-gray-600 leading-relaxed">
                  {service.desc}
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
              className="inline-block px-8 py-3 bg-zaffre-600 text-white rounded-full font-body font-semibold hover:bg-zaffre-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Explore All Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Team Section with Animated Tooltips */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-zaffre-700 mb-4">
              Our Expert Team
            </h2>
            <p className="font-body text-xl text-gray-600 mb-8">
              10 dedicated professionals including 3 licensed architects
            </p>
            <div className="flex justify-center">
              <AnimatedTooltip items={teamMembers} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tech Stack Section with Icon Cloud */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-zaffre-700 mb-4">
              Our Design Tools
            </h2>
            <p className="font-body text-xl text-gray-600">
              Leveraging cutting-edge technology for exceptional results
            </p>
          </motion.div>
          <div className="max-w-2xl mx-auto h-[400px]">
            <IconCloud iconSlugs={techSlugs} />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-r from-zaffre-700 to-zaffre-600 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "14+", label: "Years Experience" },
              { value: "36+", label: "Projects Completed" },
              { value: "2", label: "Industry Awards" },
              { value: "10", label: "Team Members" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="font-heading text-5xl md:text-6xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-lg text-white/90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-zaffre-700 mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="font-body text-xl text-gray-600 mb-8">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="inline-block px-10 py-4 bg-zaffre-600 text-white rounded-full font-body font-semibold text-lg hover:bg-zaffre-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Schedule a Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
