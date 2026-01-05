"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Vortex } from "@/components/ui/vortex";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { Building2, Users, Award, TrendingUp, ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function Home() {
  const stats = [
    { value: "148+", label: "Projects Completed" },
    { value: "14", label: "Years Experience" },
    { value: "8", label: "Team Members" },
    { value: "95%", label: "Client Satisfaction" },
  ];

  const services = [
    {
      title: "Residential Design",
      description: "Creating dream homes that reflect your lifestyle and aspirations.",
      icon: Building2,
    },
    {
      title: "Interior Architecture",
      description: "Transforming interiors into functional works of art.",
      icon: Users,
    },
    {
      title: "Urban Planning",
      description: "Strategic planning for sustainable urban development.",
      icon: TrendingUp,
    },
    {
      title: "Commercial Spaces",
      description: "Innovative commercial designs that drive business success.",
      icon: Award,
    },
  ];

  const projects = [
    {
      title: "Modern Family Residence",
      category: "Residential",
      location: "Kalkaji",
      image: "/images/project-1.png",
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      location: "Delhi",
      image: "/images/project-2.png",
    },
    {
      title: "Boutique Office",
      category: "Commercial",
      location: "Gurgaon",
      image: "/images/project-3.png",
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section with Vortex */}
      <section className="relative h-screen overflow-hidden">
        <Vortex
          backgroundColor="#0a0a0a"
          rangeY={800}
          particleCount={500}
          baseHue={35}
          className="flex items-center flex-col justify-center px-2 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 text-gradient"
            >
              Amit Bhatia Building Designers
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-neutral-300 mb-8 max-w-2xl mx-auto"
            >
              Transforming spaces with modern contemporary design. 14 years of architectural excellence.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/portfolio"
                className="bg-gradient-to-r from-primary-500 to-primary-600 text-neutral-950 px-8 py-4 rounded-full font-semibold hover:from-primary-400 hover:to-primary-500 transition-all hover:shadow-lg hover:shadow-primary-500/20 flex items-center gap-2"
              >
                View Projects
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/contact"
                className="border border-primary-500 text-primary-400 px-8 py-4 rounded-full font-semibold hover:bg-primary-500/10 transition-all"
              >
                Get In Touch
              </Link>
            </motion.div>
          </motion.div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-neutral-900 border-y border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-neutral-400 text-sm md:text-base">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative py-24 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%]"
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-gradient">
              Our Services
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-neutral-900 border border-neutral-800 rounded-2xl p-6 hover:border-primary-500/50 transition-all hover:shadow-lg hover:shadow-primary-500/10"
              >
                <div className="w-14 h-14 bg-primary-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-500/20 transition-colors">
                  <service.icon className="text-primary-500" size={28} />
                </div>
                <h3 className="text-xl font-display font-semibold mb-2 text-white">
                  {service.title}
                </h3>
                <p className="text-neutral-400 text-sm">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-primary-400 font-semibold hover:text-primary-300 transition-colors"
            >
              View All Services
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-gradient">
              Featured Projects
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl bg-neutral-800 hover:shadow-xl hover:shadow-primary-500/10 transition-all"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent opacity-80"></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-primary-400 bg-primary-500/10 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                    <span className="text-xs text-neutral-400">
                      {project.location}
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-semibold text-white">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-primary-600 text-neutral-950 px-8 py-4 rounded-full font-semibold hover:from-primary-400 hover:to-primary-500 transition-all hover:shadow-lg hover:shadow-primary-500/20"
            >
              View All Projects
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-primary-600/10"></div>
        <AnimatedGridPattern
          numSquares={20}
          maxOpacity={0.1}
          duration={3}
          className="absolute inset-0"
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-gradient">
              Ready to Start Your Project?
            </h2>
            <p className="text-neutral-300 text-lg mb-8 max-w-2xl mx-auto">
              Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="bg-gradient-to-r from-primary-500 to-primary-600 text-neutral-950 px-8 py-4 rounded-full font-semibold hover:from-primary-400 hover:to-primary-500 transition-all hover:shadow-lg hover:shadow-primary-500/20"
              >
                Schedule Consultation
              </Link>
              <a
                href="tel:+911125161749"
                className="border border-primary-500 text-primary-400 px-8 py-4 rounded-full font-semibold hover:bg-primary-500/10 transition-all"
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
