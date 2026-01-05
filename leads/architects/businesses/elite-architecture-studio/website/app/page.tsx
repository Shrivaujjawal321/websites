"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Boxes } from "@/components/ui/background-boxes";
import { ArrowRight, Building2, Trees, Hotel, Landmark, Award, Users, Target } from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: Building2,
    title: "Commercial Spaces",
    description: "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
  },
  {
    icon: Trees,
    title: "Landscape Architecture",
    description: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
  },
  {
    icon: Hotel,
    title: "Hospitality Design",
    description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
  },
  {
    icon: Landmark,
    title: "Heritage Conservation",
    description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
  },
];

const stats = [
  { number: "21+", label: "Years Experience" },
  { number: "40+", label: "Projects Completed" },
  { number: "6", label: "Expert Team" },
  { number: "3", label: "Industry Awards" },
];

const projects = [
  {
    name: "Corporate Plaza",
    category: "Commercial",
    location: "Nehru Place",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
  {
    name: "Urban Garden Resort",
    category: "Hospitality",
    location: "Delhi NCR",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
  },
  {
    name: "Heritage Restoration",
    category: "Conservation",
    location: "Old Delhi",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&q=80",
  },
  {
    name: "Landscape Masterplan",
    category: "Landscape",
    location: "Gurgaon",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-screen w-full overflow-hidden bg-dark-950 flex flex-col items-center justify-center pt-20">
        <div className="absolute inset-0 w-full h-full bg-dark-950 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto"
          >
            <h1 className={cn(
              "font-fraunces font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight"
            )}>
              Elite Architecture Studio
            </h1>
            <p className="text-2xl md:text-3xl text-copper-300 font-fraunces mb-8">
              Innovation In Every Detail
            </p>
            <p className="text-lg md:text-xl text-dark-200 max-w-3xl mx-auto mb-12 leading-relaxed">
              With 21 years of architectural excellence in Nehru Place, Elite Architecture Studio transforms visions into iconic structures. Specializing in Commercial Spaces, Landscape Architecture, and Hospitality Design, we create spaces that inspire, function flawlessly, and stand the test of time.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-gradient-to-r from-copper to-bronze text-white rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-copper/40 transition-all duration-300 flex items-center gap-2 group"
              >
                Start Your Project
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-4 border-2 border-copper text-copper hover:bg-copper/10 rounded-lg font-semibold text-lg transition-all duration-300"
              >
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        >
          <div className="w-6 h-10 border-2 border-copper rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-copper rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-dark-950 to-dark-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-fraunces font-bold text-transparent bg-clip-text bg-gradient-to-r from-copper to-bronze mb-2">
                  {stat.number}
                </div>
                <div className="text-dark-300 font-sans">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white dark:bg-dark-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-fraunces font-bold text-4xl md:text-5xl text-dark-950 dark:text-white mb-4">
              What We Do
            </h2>
            <p className="text-lg text-dark-600 dark:text-dark-300 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group p-6 rounded-2xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 hover:border-copper dark:hover:border-copper transition-all duration-300 hover:shadow-xl hover:shadow-copper/10"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-copper to-bronze flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <service.icon className="text-white" size={28} />
                </div>
                <h3 className="font-fraunces font-bold text-xl text-dark-950 dark:text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-dark-600 dark:text-dark-300 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-copper hover:text-bronze font-semibold text-lg group"
            >
              Explore All Services
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-dark-50 dark:bg-dark-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-fraunces font-bold text-4xl md:text-5xl text-dark-950 dark:text-white mb-4">
              Our Latest Work
            </h2>
            <p className="text-lg text-dark-600 dark:text-dark-300 max-w-2xl mx-auto">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="text-sm text-copper-300 mb-2">{project.category}</div>
                  <h3 className="font-fraunces font-bold text-2xl mb-1">{project.name}</h3>
                  <p className="text-dark-200 text-sm">{project.location}</p>
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-copper-300 font-semibold flex items-center gap-2">
                      View Project <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="px-8 py-4 bg-gradient-to-r from-copper to-bronze text-white rounded-lg font-semibold text-lg hover:shadow-lg hover:shadow-copper/30 transition-all duration-300 inline-block"
            >
              View Full Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white dark:bg-dark-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-fraunces font-bold text-4xl md:text-5xl text-dark-950 dark:text-white mb-4">
              Why Elite Architecture Studio?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-copper/10 flex items-center justify-center">
                <Award className="text-copper" size={32} />
              </div>
              <h3 className="font-fraunces font-bold text-xl mb-2 text-dark-950 dark:text-white">
                21+ Years Experience
              </h3>
              <p className="text-dark-600 dark:text-dark-300">
                Proven track record with 40+ successful projects across Nehru Place and beyond.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-bronze/10 flex items-center justify-center">
                <Award className="text-bronze" size={32} />
              </div>
              <h3 className="font-fraunces font-bold text-xl mb-2 text-dark-950 dark:text-white">
                Award-Winning Design
              </h3>
              <p className="text-dark-600 dark:text-dark-300">
                Recognized with 3 industry awards for design excellence and innovation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-copper/10 flex items-center justify-center">
                <Users className="text-copper" size={32} />
              </div>
              <h3 className="font-fraunces font-bold text-xl mb-2 text-dark-950 dark:text-white">
                Expert Team
              </h3>
              <p className="text-dark-600 dark:text-dark-300">
                6 dedicated professionals including 5 licensed architects working on your project.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-bronze/10 flex items-center justify-center">
                <Target className="text-bronze" size={32} />
              </div>
              <h3 className="font-fraunces font-bold text-xl mb-2 text-dark-950 dark:text-white">
                Client-Centric Approach
              </h3>
              <p className="text-dark-600 dark:text-dark-300">
                Innovative solutions for modern living challenges
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 bg-gradient-to-br from-copper to-bronze text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="text-6xl mb-6 opacity-50">"</div>
            <p className="text-2xl md:text-3xl font-fraunces mb-8 leading-relaxed">
              Working with Elite Architecture Studio was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations.
            </p>
            <div className="text-lg">
              <p className="font-semibold">Satisfied Client</p>
              <p className="opacity-80">Residential Project, Nehru Place</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-dark-950 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="font-fraunces font-bold text-4xl md:text-5xl mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-dark-200 mb-8">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="px-8 py-4 bg-gradient-to-r from-copper to-bronze text-white rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-copper/40 transition-all duration-300 inline-flex items-center gap-2 group"
            >
              Schedule a Consultation
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
