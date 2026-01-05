"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Boxes } from "@/components/ui/background-boxes";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const projects = [
    {
      title: "Modern Residence",
      category: "Residential",
      location: "Dwarka",
      image: "/images/project-1.png",
    },
    {
      title: "Corporate Office",
      category: "Commercial",
      location: "Delhi",
      image: "/images/project-2.png",
    },
    {
      title: "Luxury Villa",
      category: "Residential",
      location: "Gurgaon",
      image: "/images/project-3.png",
    },
  ];

  const services = [
    {
      title: "Educational Spaces",
      description:
        "Professional educational spaces services delivered with expertise, innovation, and attention to detail.",
    },
    {
      title: "Healthcare Architecture",
      description:
        "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-navy-950">
        <div className="absolute inset-0 w-full h-full bg-navy-950 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-30 container mx-auto px-4 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6"
          >
            Blueprint Architects
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto"
          >
            Designing Spaces That Inspire
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/portfolio">
              <Button
                size="lg"
                className="bg-cobalt-500 hover:bg-cobalt-600 text-white font-semibold px-8 py-6 text-lg"
              >
                View Portfolio
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-navy-900 font-semibold px-8 py-6 text-lg"
              >
                Contact Us
              </Button>
            </Link>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white rounded-full" />
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy-900 mb-6">
                About Blueprint Architects
              </h2>
              <p className="font-sans text-lg text-gray-700 mb-6 leading-relaxed">
                With 18 years of architectural excellence in Dwarka, we transform
                visions into iconic structures. Specializing in Educational
                Spaces, Healthcare Architecture, we create spaces that inspire,
                function flawlessly, and stand the test of time.
              </p>
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-cobalt-500" size={24} />
                  <span className="font-sans text-base text-gray-700">
                    57+ Completed Projects
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-cobalt-500" size={24} />
                  <span className="font-sans text-base text-gray-700">
                    18 Years of Experience
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-cobalt-500" size={24} />
                  <span className="font-sans text-base text-gray-700">
                    13 Professional Team Members
                  </span>
                </div>
              </div>
              <Link href="/about">
                <Button
                  size="lg"
                  className="bg-navy-700 hover:bg-navy-800 text-white font-semibold"
                >
                  Learn More
                  <ArrowRight className="ml-2" size={18} />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/images/about-hero.png"
                alt="About Blueprint Architects"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy-900 mb-4">
              Featured Projects
            </h2>
            <p className="font-sans text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our portfolio of architectural excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {projects.map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-bold text-navy-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="font-sans text-base text-gray-600">
                    {project.category} • {project.location}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="text-center">
            <Link href="/portfolio">
              <Button
                size="lg"
                className="bg-cobalt-500 hover:bg-cobalt-600 text-white font-semibold"
              >
                View All Projects
                <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy-900 mb-4">
              Our Services
            </h2>
            <p className="font-sans text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to meet your unique
              requirements
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-navy-50 to-cobalt-50 p-8 rounded-xl border border-navy-200 hover:border-cobalt-400 transition-colors duration-300"
              >
                <h3 className="font-serif text-2xl font-bold text-navy-900 mb-4">
                  {service.title}
                </h3>
                <p className="font-sans text-base text-gray-700 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/services">
              <Button
                size="lg"
                className="bg-navy-700 hover:bg-navy-800 text-white font-semibold"
              >
                All Services
                <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-navy-900 via-navy-800 to-cobalt-900 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="font-sans text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's discuss your vision and bring it to life with exceptional
              architecture.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-white text-navy-900 hover:bg-gray-100 font-semibold px-8 py-6 text-lg"
              >
                Get in Touch
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
