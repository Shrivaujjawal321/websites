"use client";

import { Vortex } from "@/components/ui/vortex";
import Link from "next/link";
import { motion } from "framer-motion";
import { Building2, Users, Award, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <div>
      {/* Hero Section with Vortex */}
      <section className="h-screen w-full">
        <Vortex
          backgroundColor="#1e1e1e"
          rangeY={800}
          particleCount={500}
          baseHue={150}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl"
          >
            <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
              Karan Reddy Design Consultancy
            </h1>
            <p className="text-ash-200 text-lg md:text-2xl max-w-2xl mx-auto mb-8">
              Transforming Spaces with Neo-Classical Design
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-ash hover:bg-ash-400 transition duration-200 rounded-lg text-white font-semibold shadow-lg"
              >
                View Projects
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 text-white border-2 border-white/30 hover:border-white/60 transition duration-200 rounded-lg font-semibold"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-ash text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Building2 size={48} className="mx-auto mb-4" />
              <div className="text-4xl md:text-5xl font-bold mb-2">119+</div>
              <div className="text-ash-200">Projects Completed</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <TrendingUp size={48} className="mx-auto mb-4" />
              <div className="text-4xl md:text-5xl font-bold mb-2">16</div>
              <div className="text-ash-200">Years Experience</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Users size={48} className="mx-auto mb-4" />
              <div className="text-4xl md:text-5xl font-bold mb-2">4</div>
              <div className="text-ash-200">Team Members</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Award size={48} className="mx-auto mb-4" />
              <div className="text-4xl md:text-5xl font-bold mb-2">95%</div>
              <div className="text-ash-200">Client Satisfaction</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
              Featured Projects
            </h2>
            <p className="text-pewter text-lg max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Commercial Excellence",
                description: "Modern commercial space with sustainable design principles",
                category: "Commercial",
                year: "2024",
              },
              {
                title: "Residential Harmony",
                description: "Luxurious family home blending comfort with elegance",
                category: "Residential",
                year: "2024",
              },
              {
                title: "Urban Innovation",
                description: "Contemporary urban development with smart integration",
                category: "Mixed Use",
                year: "2023",
              },
            ].map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-ash-50 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="h-64 bg-gradient-to-br from-ash-200 to-ash-400"></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-dark mb-2 group-hover:text-pewter transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-pewter mb-4">{project.description}</p>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-ash-200 text-dark text-sm rounded-full">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 bg-ash text-white text-sm rounded-full">
                      {project.year}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-block px-8 py-4 bg-dark text-white rounded-lg hover:bg-pewter transition-colors font-semibold"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-ash-200 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-ash hover:bg-ash-400 transition duration-200 rounded-lg text-white font-semibold"
              >
                Schedule Consultation
              </Link>
              <a
                href="tel:+911131129173"
                className="px-8 py-4 border-2 border-white/30 hover:border-white/60 transition duration-200 rounded-lg font-semibold"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
