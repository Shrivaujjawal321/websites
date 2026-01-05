"use client";

import { Vortex } from "@/components/ui/vortex";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Building2, Shield, Store } from "lucide-react";

export default function Home() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <>
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="#1a2e1a"
          rangeY={800}
          particleCount={500}
          baseHue={100}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-center mb-6"
          >
            Silhouette Associates
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-fern-100 text-lg md:text-2xl max-w-2xl text-center mb-8"
          >
            Designing Spaces That Inspire
          </motion.p>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Link href="/portfolio" className="btn btn-primary text-lg">
              View Portfolio
            </Link>
            <Link
              href="/contact"
              className="btn bg-white text-primary hover:bg-fern-50 text-lg"
            >
              Contact Us
            </Link>
          </motion.div>
        </Vortex>
      </section>

      {/* About Preview Section */}
      <section className="section bg-white noise-bg">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-primary mb-6">About Silhouette Associates</h2>
              <p className="text-lg text-fern-700 leading-relaxed mb-4">
                With 10 years of architectural excellence in Defence Colony, we
                transform visions into iconic structures. Specializing in
                Healthcare Architecture, Heritage Conservation, and Commercial
                Spaces, we create spaces that inspire, function flawlessly, and
                stand the test of time.
              </p>
              <p className="text-lg text-fern-700 leading-relaxed mb-6">
                Creating spaces that blend functionality with aesthetic appeal
              </p>
              <Link href="/about" className="btn btn-primary">
                Learn More
              </Link>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80"
                alt="Modern architectural design"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section bg-fern-50">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-primary mb-4">Our Services</h2>
            <p className="text-lg text-fern-700 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to meet your unique
              requirements
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Building2,
                title: "Healthcare Architecture",
                description:
                  "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail.",
              },
              {
                icon: Shield,
                title: "Heritage Conservation",
                description:
                  "Professional heritage conservation services delivered with expertise, innovation, and attention to detail.",
              },
              {
                icon: Store,
                title: "Commercial Spaces",
                description:
                  "Professional commercial spaces services delivered with expertise, innovation, and attention to detail.",
              },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card p-8 hover:border-2 hover:border-primary"
              >
                <service.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl mb-3 text-fern-900">{service.title}</h3>
                <p className="text-fern-700 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link href="/services" className="btn btn-primary">
              All Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="section bg-white">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-primary mb-4">Featured Projects</h2>
            <p className="text-lg text-fern-700 max-w-2xl mx-auto">
              Explore our portfolio of exceptional architectural designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                image:
                  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80",
                title: "Modern Residence",
                category: "Residential • Defence Colony",
              },
              {
                image:
                  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80",
                title: "Corporate Office",
                category: "Commercial • Delhi",
              },
              {
                image:
                  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80",
                title: "Luxury Villa",
                category: "Residential • Gurgaon",
              },
            ].map((project, index) => (
              <motion.div
                key={project.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card group cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl mb-2 text-fern-900">
                    {project.title}
                  </h3>
                  <p className="text-fern-600">{project.category}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link href="/portfolio" className="btn btn-primary">
              View All Projects
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-primary text-white noise-bg">
        <div className="container-custom text-center">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6 }}
            className="text-white mb-4"
          >
            Ready to Start Your Project?
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-fern-100 mb-8 max-w-2xl mx-auto"
          >
            Let's discuss your vision and bring it to life with exceptional
            architecture.
          </motion.p>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              href="/contact"
              className="btn bg-white text-primary hover:bg-fern-50"
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
