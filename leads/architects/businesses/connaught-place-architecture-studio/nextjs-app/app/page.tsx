"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { ArrowRight, CheckCircle } from "lucide-react";

const services = [
  {
    title: "Educational Spaces",
    description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail.",
  },
  {
    title: "Heritage Conservation",
    description: "Professional heritage conservation services delivered with expertise, innovation, and attention to detail.",
  },
  {
    title: "Urban Planning",
    description: "Professional urban planning services delivered with expertise, innovation, and attention to detail.",
  },
];

const projects = [
  {
    title: "Modern Residence",
    category: "Residential",
    location: "Malviya Nagar",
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

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">
        <DottedSurface className="absolute inset-0" dotColor="rgba(94, 234, 212, 0.08)" />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/50 to-slate-950" />

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold font-josefin mb-6 text-transparent bg-clip-text bg-gradient-to-r from-mint-400 via-mint-300 to-mint-500">
              Connaught Place Architecture Studio
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-8 font-openSans max-w-3xl mx-auto">
              Designing Spaces That Inspire
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/portfolio">
                  View Portfolio
                  <ArrowRight className="ml-2" size={18} />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-mint-400 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-mint-400 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold font-josefin mb-6 text-mint-400">
                About Connaught Place Architecture Studio
              </h2>
              <p className="text-slate-300 mb-6 font-openSans leading-relaxed">
                With 23 years of architectural excellence in Malviya Nagar, we transform visions into iconic structures. Specializing in Educational Spaces, Heritage Conservation, Urban Planning, we create spaces that inspire, function flawlessly, and stand the test of time.
              </p>
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-mint-400" size={20} />
                  <span className="text-slate-300 font-openSans">113+ Completed Projects</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-mint-400" size={20} />
                  <span className="text-slate-300 font-openSans">6 Professional Team Members</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-mint-400" size={20} />
                  <span className="text-slate-300 font-openSans">23 Years of Experience</span>
                </div>
              </div>
              <Button asChild>
                <Link href="/about">Learn More</Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[400px] rounded-2xl overflow-hidden"
            >
              <Image
                src="/images/about-hero.png"
                alt="About Connaught Place Architecture Studio"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-slate-950 relative">
        <DottedSurface className="absolute inset-0 opacity-30" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-josefin mb-4 text-mint-400">
              Featured Projects
            </h2>
            <p className="text-slate-400 font-openSans max-w-2xl mx-auto">
              Explore our portfolio of exceptional architectural designs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {projects.map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-slate-900 rounded-xl overflow-hidden hover:transform hover:scale-[1.02] transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent opacity-60" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold font-josefin text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-mint-400 font-openSans text-sm">
                    {project.category} • {project.location}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="text-center">
            <Button asChild size="lg">
              <Link href="/portfolio">
                View All Projects
                <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-josefin mb-4 text-mint-400">
              Our Services
            </h2>
            <p className="text-slate-400 font-openSans max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-800 p-8 rounded-xl border border-slate-700 hover:border-mint-500/50 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold font-josefin text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-slate-400 font-openSans leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Button asChild>
              <Link href="/services">All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-mint-600 to-mint-500 relative overflow-hidden">
        <DottedSurface className="absolute inset-0" dotColor="rgba(15, 23, 42, 0.1)" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-josefin mb-6 text-slate-950">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-slate-800 mb-8 font-openSans max-w-2xl mx-auto">
              Let&apos;s discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Button asChild variant="secondary" size="lg">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
