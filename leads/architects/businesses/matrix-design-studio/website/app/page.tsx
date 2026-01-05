"use client";

import { BackgroundPaths } from "@/components/ui/background-paths";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Building2, Leaf, Home, Award, Users, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function HomePage() {
  const services = [
    {
      icon: Building2,
      title: "Hospitality Design",
      description:
        "Create memorable hospitality experiences through architecture that delights guests and drives business.",
    },
    {
      icon: Leaf,
      title: "Sustainable Architecture",
      description:
        "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
    },
    {
      icon: Home,
      title: "Residential Design",
      description:
        "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
    },
  ];

  const stats = [
    { value: "22+", label: "Years Experience" },
    { value: "47+", label: "Projects Completed" },
    { value: "4", label: "Expert Team" },
    { value: "2", label: "Industry Awards" },
  ];

  const projects = [
    {
      title: "Modern Villa",
      category: "Residential",
      location: "Mayur Vihar",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    },
    {
      title: "Boutique Hotel",
      category: "Hospitality",
      location: "Delhi NCR",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    },
    {
      title: "Eco Office",
      category: "Commercial",
      location: "Mayur Vihar",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    },
    {
      title: "Urban Residence",
      category: "Residential",
      location: "Delhi NCR",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    },
  ];

  return (
    <>
      {/* Hero Section with BackgroundPaths */}
      <BackgroundPaths
        title="Matrix Design Studio"
        subtitle="Modern Design, Timeless Value"
        ctaText="Start Your Project"
        ctaLink="/contact"
      />

      {/* Introduction Section */}
      <section className="py-20 px-4 md:px-6 bg-gradient-to-b from-white to-mint-50/30 dark:from-dark-950 dark:to-dark-900">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-righteous text-dark-900 dark:text-mint-300">
              22 Years of Architectural Excellence
            </h2>
            <p className="text-lg text-dark-700 dark:text-mint-100 leading-relaxed">
              With 22 years of architectural excellence in Mayur Vihar, Matrix
              Design Studio transforms visions into iconic structures.
              Specializing in Hospitality Design, Sustainable Architecture, and
              Residential Design, we create spaces that inspire, function
              flawlessly, and stand the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 md:px-6 bg-seafoam-600 dark:bg-dark-800">
        <div className="container mx-auto">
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
                <div className="text-4xl md:text-5xl font-bold mb-2 font-righteous text-white dark:text-mint-300">
                  {stat.value}
                </div>
                <div className="text-white/90 dark:text-mint-100 font-asap">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 md:px-6 bg-white dark:bg-dark-950">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-righteous text-dark-900 dark:text-mint-300">
              What We Do
            </h2>
            <p className="text-lg text-dark-700 dark:text-mint-100">
              Comprehensive architectural services tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-mint-50 to-seafoam-50 dark:from-dark-900 dark:to-dark-800 p-8 rounded-2xl border border-seafoam-200/30 dark:border-mint-300/20 hover:shadow-xl transition-shadow"
              >
                <service.icon className="w-12 h-12 mb-4 text-seafoam-600 dark:text-mint-300" />
                <h3 className="text-2xl font-bold mb-3 font-righteous text-dark-900 dark:text-mint-300">
                  {service.title}
                </h3>
                <p className="text-dark-700 dark:text-mint-100">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              className="bg-seafoam-600 hover:bg-seafoam-700 text-white dark:bg-mint-600 dark:hover:bg-mint-700 dark:text-dark-900 px-8 py-6 text-lg font-asap"
            >
              <Link href="/services">Explore All Services →</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 px-4 md:px-6 bg-gradient-to-b from-mint-50/30 to-white dark:from-dark-900 dark:to-dark-950">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-righteous text-dark-900 dark:text-mint-300">
              Our Latest Work
            </h2>
            <p className="text-lg text-dark-700 dark:text-mint-100">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className="relative h-80">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-dark-950/50 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <p className="text-mint-300 text-sm mb-1 font-asap">
                      {project.category}
                    </p>
                    <h3 className="text-xl font-bold mb-1 font-righteous">
                      {project.title}
                    </h3>
                    <p className="text-sm text-mint-100 font-asap">
                      {project.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              variant="outline"
              className="border-2 border-seafoam-600 text-seafoam-600 hover:bg-seafoam-600 hover:text-white dark:border-mint-300 dark:text-mint-300 dark:hover:bg-mint-300 dark:hover:text-dark-900 px-8 py-6 text-lg font-asap"
            >
              <Link href="/portfolio">View All Projects →</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 md:px-6 bg-dark-950 text-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-righteous text-mint-300">
              Why Matrix Design Studio?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "22+ Years Experience",
                desc: "Proven track record with 47+ successful projects across Mayur Vihar and beyond.",
              },
              {
                title: "Award-Winning Design",
                desc: "Recognized with 2 industry awards for design excellence and innovation.",
              },
              {
                title: "Expert Team",
                desc: "4 dedicated professionals including 4 licensed architects working on your project.",
              },
              {
                title: "Client-Centric Approach",
                desc: "Creating spaces that blend functionality with aesthetic appeal",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start space-x-4"
              >
                <CheckCircle2 className="w-6 h-6 text-mint-300 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold mb-2 font-righteous text-mint-300">
                    {item.title}
                  </h3>
                  <p className="text-mint-100/80 font-asap">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 px-4 md:px-6 bg-gradient-to-b from-seafoam-50 to-mint-50 dark:from-dark-900 dark:to-dark-800">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 font-righteous text-dark-900 dark:text-mint-300">
              What Our Clients Say
            </h2>
            <blockquote className="text-xl md:text-2xl text-dark-800 dark:text-mint-100 mb-6 leading-relaxed font-asap italic">
              &quot;Working with Matrix Design Studio was an exceptional experience.
              Their attention to detail and understanding of our vision resulted
              in a space that exceeded our expectations.&quot;
            </blockquote>
            <div className="text-dark-700 dark:text-mint-200 font-asap">
              <p className="font-semibold">Satisfied Client</p>
              <p className="text-sm">Residential Project, Mayur Vihar</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-6 bg-gradient-to-br from-seafoam-600 to-mint-600 dark:from-dark-950 dark:to-seafoam-900">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-righteous text-white dark:text-mint-300">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl mb-8 text-white/90 dark:text-mint-100 font-asap">
              Let&apos;s discuss your vision and bring it to life with exceptional
              architecture.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white text-seafoam-600 hover:bg-mint-50 dark:bg-mint-300 dark:text-dark-900 dark:hover:bg-mint-400 px-8 py-6 text-lg font-asap"
            >
              <Link href="/contact">Schedule a Consultation →</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
