"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Award, Building2, Leaf, Users } from "lucide-react";
import { Boxes } from "@/components/ui/background-boxes";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function Home() {
  const services = [
    {
      icon: <Building2 className="w-12 h-12" />,
      title: "Hospitality Design",
      description: "Expert hospitality design solutions for hotels, resorts, and commercial spaces with attention to detail.",
    },
    {
      icon: <Leaf className="w-12 h-12" />,
      title: "Landscape Architecture",
      description: "Sustainable landscape architecture that integrates nature with modern design principles.",
    },
  ];

  const stats = [
    { value: "68+", label: "Projects Completed" },
    { value: "15", label: "Years Experience" },
    { value: "7", label: "Team Members" },
    { value: "95%", label: "Client Satisfaction" },
  ];

  const projects = [
    {
      title: "Luxury Resort Design",
      category: "Hospitality",
      image: "/assets/images/project-1.png",
    },
    {
      title: "Urban Garden Landscape",
      category: "Landscape",
      image: "/assets/images/project-2.png",
    },
    {
      title: "Boutique Hotel Interiors",
      category: "Hospitality",
      image: "/assets/images/project-3.png",
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-viridian-900">
        <div className="absolute inset-0 w-full h-full bg-viridian-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="container mx-auto px-4 relative z-30">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6">
              Pooja Khanna Design Workshop
            </h1>
            <p className="text-xl md:text-2xl text-viridian-100 mb-8 max-w-3xl mx-auto">
              Transforming Spaces with Sustainable Green Architecture Design
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-viridian-500 text-white rounded-md hover:bg-viridian-600 transition-colors font-semibold inline-flex items-center gap-2 justify-center"
              >
                View Projects <ArrowRight size={20} />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-white text-viridian-900 rounded-md hover:bg-viridian-50 transition-colors font-semibold"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-viridian-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group p-8 bg-viridian-50 rounded-lg hover:bg-viridian-100 transition-all duration-300 hover:shadow-xl"
              >
                <div className="text-viridian-600 mb-4 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-heading font-bold text-viridian-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-700">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 bg-viridian-600 text-white rounded-md hover:bg-viridian-700 transition-colors font-semibold"
            >
              View All Services <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section with Animated Grid Pattern */}
      <section className="relative py-20 bg-viridian-700 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.2}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
          )}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center text-white"
              >
                <div className="text-5xl md:text-6xl font-heading font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-viridian-200 text-sm md:text-base">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-viridian-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-[4/3] bg-viridian-200 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-viridian-900 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Building2 className="w-24 h-24 text-viridian-300 opacity-50" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="text-sm text-viridian-200 mb-2">{project.category}</div>
                  <h3 className="text-2xl font-heading font-bold">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-6 py-3 bg-viridian-600 text-white rounded-md hover:bg-viridian-700 transition-colors font-semibold"
            >
              View All Projects <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-viridian-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-viridian-100 mb-8 max-w-2xl mx-auto">
              Let&apos;s collaborate to bring your architectural vision to life. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-viridian-500 text-white rounded-md hover:bg-viridian-600 transition-colors font-semibold"
              >
                Schedule Consultation
              </Link>
              <a
                href="tel:+911185522618"
                className="px-8 py-4 bg-white text-viridian-900 rounded-md hover:bg-viridian-50 transition-colors font-semibold"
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
