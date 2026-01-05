"use client";

import { BackgroundPaths } from "@/components/ui/background-paths";
import { motion } from "framer-motion";
import { Building2, Users, Award, TrendingUp } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const stats = [
    { icon: Building2, value: "106+", label: "Projects Completed" },
    { icon: Users, value: "10", label: "Team Members" },
    { icon: Award, value: "11", label: "Years Experience" },
    { icon: TrendingUp, value: "95%", label: "Client Satisfaction" },
  ];

  const services = [
    {
      title: "Hospitality Design",
      description:
        "Expert hospitality design solutions that create memorable experiences and enhance brand identity.",
      icon: "🏨",
    },
    {
      title: "Landscape Architecture",
      description:
        "Transforming outdoor spaces into harmonious environments that blend nature and design.",
      icon: "🌳",
    },
    {
      title: "Interior Architecture",
      description:
        "Crafting functional and aesthetic interior spaces that reflect your vision and lifestyle.",
      icon: "🏛️",
    },
  ];

  const projects = [
    {
      title: "Modern Family Residence",
      category: "Residential",
      location: "Hauz Khas",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      location: "Delhi",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    },
    {
      title: "Boutique Hotel",
      category: "Hospitality",
      location: "Gurgaon",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <BackgroundPaths
        title="Architectural Excellence Redefined"
        subtitle="Transforming spaces with innovative design solutions for 11 years"
        ctaText="Explore Our Work"
        ctaHref="/portfolio"
      />

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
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
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-4xl font-bold text-dark mb-2">{stat.value}</h3>
                <p className="text-dark-light font-body">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-aqua-light/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
              Our Services
            </h2>
            <p className="text-xl text-dark-light font-body max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-primary/10"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-dark mb-3">
                  {service.title}
                </h3>
                <p className="text-dark-light font-body mb-6">
                  {service.description}
                </p>
                <Link
                  href="/services"
                  className="text-primary hover:text-primary/80 font-semibold inline-flex items-center gap-2"
                >
                  Learn More
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-heading font-semibold text-lg"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-dark-light font-body max-w-2xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all"
              >
                <div className="relative h-80">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <span className="inline-block px-3 py-1 bg-primary rounded-full text-sm font-semibold mb-2">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold mb-1">{project.title}</h3>
                  <p className="text-primary-200">{project.location}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-block px-8 py-4 bg-dark text-white rounded-lg hover:bg-dark-light transition-colors font-heading font-semibold text-lg"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary/90 to-aqua text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90 font-body">
              Let's collaborate to bring your architectural vision to life. Contact us
              today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-block px-8 py-4 bg-white text-dark rounded-lg hover:bg-gray-100 transition-colors font-heading font-semibold text-lg"
              >
                Schedule Consultation
              </Link>
              <a
                href="tel:+911142485288"
                className="inline-block px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-dark transition-colors font-heading font-semibold text-lg"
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
