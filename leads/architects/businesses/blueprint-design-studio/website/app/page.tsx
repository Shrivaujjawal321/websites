"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import { ArrowRight, Building2, Users, Award } from "lucide-react";

export default function Home() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const projects = [
    {
      title: "Modern Residence",
      category: "Residential",
      location: "Vasant Vihar",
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
      title: "Healthcare Architecture",
      description:
        "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail.",
    },
    {
      title: "Educational Spaces",
      description:
        "Professional educational spaces services delivered with expertise, innovation, and attention to detail.",
    },
  ];

  return (
    <>
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="#fafaf9"
          rangeY={800}
          particleCount={500}
          baseHue={30}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center z-10"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-cormorant font-bold text-stone-900 mb-6">
              Blueprint Design Studio
            </h1>
            <p className="text-xl md:text-2xl text-stone-700 font-karla mb-8 max-w-2xl mx-auto">
              Designing Spaces That Inspire
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-bronze-500 hover:bg-bronze-600 text-white rounded-lg font-karla font-semibold transition-all hover:scale-105 shadow-lg flex items-center gap-2"
              >
                View Portfolio
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-stone-800 hover:bg-stone-900 text-white rounded-lg font-karla font-semibold transition-all hover:scale-105 shadow-lg"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* About Preview Section */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-4xl md:text-5xl font-cormorant font-bold text-stone-900 mb-6">
                About Blueprint Design Studio
              </h2>
              <p className="text-lg text-stone-700 font-karla mb-6 leading-relaxed">
                With 19 years of architectural excellence in Vasant Vihar, we
                transform visions into iconic structures. Specializing in
                Healthcare Architecture and Educational Spaces, we create spaces
                that inspire, function flawlessly, and stand the test of time.
              </p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center">
                  <Building2 className="mx-auto mb-2 text-bronze-500" size={32} />
                  <p className="text-2xl font-cormorant font-bold text-stone-900">
                    35+
                  </p>
                  <p className="text-sm text-stone-600 font-karla">Projects</p>
                </div>
                <div className="text-center">
                  <Users className="mx-auto mb-2 text-bronze-500" size={32} />
                  <p className="text-2xl font-cormorant font-bold text-stone-900">
                    3
                  </p>
                  <p className="text-sm text-stone-600 font-karla">Team Members</p>
                </div>
                <div className="text-center">
                  <Award className="mx-auto mb-2 text-bronze-500" size={32} />
                  <p className="text-2xl font-cormorant font-bold text-stone-900">
                    19
                  </p>
                  <p className="text-sm text-stone-600 font-karla">Years</p>
                </div>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-bronze-500 hover:bg-bronze-600 text-white rounded-lg font-karla font-semibold transition-all"
              >
                Learn More
                <ArrowRight size={18} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl"
            >
              <Image
                src="/images/about-hero.png"
                alt="About Blueprint Design Studio"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20 px-6 bg-stone-100">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-cormorant font-bold text-stone-900 mb-4">
              Featured Projects
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow group"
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
                  <h3 className="text-2xl font-cormorant font-bold text-stone-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-stone-600 font-karla">
                    {project.category} • {project.location}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
          <motion.div {...fadeIn} className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 bg-bronze-500 hover:bg-bronze-600 text-white rounded-lg font-karla font-semibold transition-all hover:scale-105"
            >
              View All Projects
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-cormorant font-bold text-stone-900 mb-4">
              Our Services
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-8 bg-stone-50 rounded-lg border border-stone-200 hover:border-bronze-400 transition-colors"
              >
                <h3 className="text-2xl font-cormorant font-bold text-stone-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-stone-700 font-karla leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
          <motion.div {...fadeIn} className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-stone-800 hover:bg-stone-900 text-white rounded-lg font-karla font-semibold transition-all"
            >
              All Services
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-stone-800 to-stone-900 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div {...fadeIn}>
            <h2 className="text-4xl md:text-5xl font-cormorant font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-stone-300 font-karla mb-8 max-w-2xl mx-auto">
              Let&apos;s discuss your vision and bring it to life with
              exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-bronze-500 hover:bg-bronze-600 text-white rounded-lg font-karla font-semibold transition-all hover:scale-105 shadow-lg"
            >
              Get in Touch
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
