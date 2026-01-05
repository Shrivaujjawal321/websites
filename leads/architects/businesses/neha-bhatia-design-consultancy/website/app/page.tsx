"use client";

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Home, Palette, Award } from "lucide-react";
import Image from "next/image";

export default function Home() {
  const [hovered, setHovered] = useState(false);

  return (
    <main>
      <Navbar />

      {/* Hero Section with Canvas Reveal */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full w-full absolute inset-0"
            >
              <CanvasRevealEffect
                animationSpeed={3}
                containerClassName="bg-plum-900"
                colors={[
                  [142, 69, 133],
                  [145, 92, 131],
                ]}
                dotSize={2}
              />
            </motion.div>
          )}
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-plum-100 via-plum-50 to-white" />

        <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-vidaloka text-plum-950 mb-6 tracking-tight">
              Neha Bhatia
              <br />
              <span className="text-plum-700">Design Consultancy</span>
            </h1>
            <p className="text-xl md:text-2xl text-plum-800 mb-8 max-w-3xl mx-auto font-rubik">
              Transforming Spaces with Modern Contemporary Design
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/portfolio"
                className="bg-plum-700 text-white px-8 py-4 rounded-lg hover:bg-plum-800 transition-all font-rubik font-medium text-lg shadow-lg hover:shadow-xl inline-flex items-center justify-center group"
              >
                View Projects
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="border-2 border-plum-700 text-plum-700 px-8 py-4 rounded-lg hover:bg-plum-700 hover:text-white transition-all font-rubik font-medium text-lg"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 font-vidaloka text-plum-950">
            Our Services
          </h2>
          <p className="text-center text-plum-700 mb-16 max-w-2xl mx-auto font-rubik text-lg">
            Comprehensive architectural solutions tailored to your vision
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Building2,
                title: "Healthcare Architecture",
                description: "Expert healthcare architecture solutions for your project",
              },
              {
                icon: Home,
                title: "Commercial Spaces",
                description: "Expert commercial spaces solutions for your project",
              },
              {
                icon: Palette,
                title: "Interior Architecture",
                description: "Expert interior architecture solutions for your project",
              },
              {
                icon: Award,
                title: "Heritage Conservation",
                description: "Expert heritage conservation solutions for your project",
              },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-plum-50 p-8 rounded-xl hover:bg-plum-100 transition-all duration-300 group hover:shadow-lg"
              >
                <service.icon className="w-12 h-12 text-plum-700 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-3 font-vidaloka text-plum-950">
                  {service.title}
                </h3>
                <p className="text-plum-700 font-rubik">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center text-plum-700 hover:text-plum-900 font-rubik font-medium text-lg group"
            >
              View All Services
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-20 bg-plum-50">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 font-vidaloka text-plum-950">
            Featured Projects
          </h2>
          <p className="text-center text-plum-700 mb-16 max-w-2xl mx-auto font-rubik text-lg">
            Explore our portfolio of award-winning architectural designs
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Modern Family Residence",
                category: "Residential",
                location: "Civil Lines",
                image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
              },
              {
                title: "Corporate Headquarters",
                category: "Commercial",
                location: "Delhi",
                image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
              },
              {
                title: "Boutique Office",
                category: "Commercial",
                location: "Gurgaon",
                image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
              },
            ].map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-plum-950 via-plum-950/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-2 font-vidaloka">{project.title}</h3>
                  <p className="text-plum-100 font-rubik">
                    {project.category} • {project.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="bg-plum-700 text-white px-8 py-4 rounded-lg hover:bg-plum-800 transition-all font-rubik font-medium text-lg shadow-lg hover:shadow-xl inline-flex items-center group"
            >
              View All Projects
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-plum-900 text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "85+", label: "Projects Completed" },
              { value: "13", label: "Years Experience" },
              { value: "4", label: "Team Members" },
              { value: "95%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-5xl md:text-6xl font-bold mb-2 font-vidaloka text-berry-300">
                  {stat.value}
                </div>
                <div className="text-plum-200 font-rubik text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-plum-100 to-berry-100">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-vidaloka text-plum-950">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-plum-800 font-rubik">
            Let&apos;s collaborate to bring your architectural vision to life. Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-plum-700 text-white px-8 py-4 rounded-lg hover:bg-plum-800 transition-all font-rubik font-medium text-lg shadow-lg hover:shadow-xl inline-flex items-center justify-center group"
            >
              Schedule Consultation
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="tel:+911136014899"
              className="border-2 border-plum-700 text-plum-700 px-8 py-4 rounded-lg hover:bg-plum-700 hover:text-white transition-all font-rubik font-medium text-lg"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
