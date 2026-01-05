"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import { Button } from "@/components/ui/button";
import { IconCloud } from "@/components/ui/icon-cloud";
import { ArrowRight, Building2, Users, Award, CheckCircle } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Modern Family Residence",
    category: "Residential",
    location: "Green Park",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
  },
  {
    id: 2,
    title: "Corporate Headquarters",
    category: "Commercial",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
  },
  {
    id: 3,
    title: "Boutique Office",
    category: "Commercial",
    location: "Gurgaon",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
  },
  {
    id: 4,
    title: "Luxury Apartment",
    category: "Residential",
    location: "Noida",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="#1a1210"
          rangeY={800}
          particleCount={500}
          baseHue={353}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-sanchez text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
              Modern Design Associates
            </h1>
            <p className="font-ruda text-xl md:text-2xl text-white/90 mb-4">
              Shaping Spaces, Shaping Lives
            </p>
            <p className="font-ruda text-base md:text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              With 24 years of architectural excellence in Green Park, we transform visions into iconic structures. Specializing in Educational Spaces and Sustainable Architecture.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact">
                <Button className="bg-brick hover:bg-brick/90 text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-lg">
                  Start Your Project
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-dark px-8 py-6 text-lg font-semibold rounded-lg">
                  View Portfolio
                </Button>
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-sanchez text-4xl md:text-5xl font-bold text-dark mb-4">
              Our Latest Work
            </h2>
            <p className="font-ruda text-lg text-dark/70 max-w-2xl mx-auto">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="font-sanchez text-2xl font-bold mb-2">
                    {project.title}
                  </h3>
                  <p className="font-ruda text-sm text-white/90">
                    {project.category} • {project.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/portfolio">
              <Button className="bg-brick hover:bg-brick/90 text-white px-8 py-4 text-lg font-semibold rounded-lg">
                View All Projects
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section with Icon Cloud */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-brick/5 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-sanchez text-4xl md:text-5xl font-bold text-dark mb-4">
              What We Do
            </h2>
            <p className="font-ruda text-lg text-dark/70 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <IconCloud />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-brick/10"
            >
              <h3 className="font-sanchez text-2xl font-bold text-dark mb-3">
                Educational Spaces
              </h3>
              <p className="font-ruda text-dark/70 mb-6">
                Professional educational spaces services delivered with expertise and attention to detail.
              </p>
              <Link href="/services">
                <Button variant="outline" className="border-brick text-brick hover:bg-brick hover:text-white">
                  Learn More
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-brick/10"
            >
              <h3 className="font-sanchez text-2xl font-bold text-dark mb-3">
                Sustainable Architecture
              </h3>
              <p className="font-ruda text-dark/70 mb-6">
                Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.
              </p>
              <Link href="/services">
                <Button variant="outline" className="border-brick text-brick hover:bg-brick hover:text-white">
                  Learn More
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-sanchez text-4xl md:text-5xl font-bold text-dark mb-4">
              Why Modern Design Associates?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Building2 className="w-12 h-12" />,
                title: "24+ Years Experience",
                description: "Proven track record with 72+ successful projects across Green Park and beyond.",
              },
              {
                icon: <Award className="w-12 h-12" />,
                title: "Award-Winning Design",
                description: "Recognized with industry awards for design excellence and innovation.",
              },
              {
                icon: <Users className="w-12 h-12" />,
                title: "Expert Team",
                description: "14 dedicated professionals including 3 licensed architects working on your project.",
              },
              {
                icon: <CheckCircle className="w-12 h-12" />,
                title: "Client-Centric Approach",
                description: "Innovative solutions for modern living challenges.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-brick/10 text-brick mb-4">
                  {item.icon}
                </div>
                <h3 className="font-sanchez text-xl font-bold text-dark mb-3">
                  {item.title}
                </h3>
                <p className="font-ruda text-dark/70">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-brick to-terracotta">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <h2 className="font-sanchez text-3xl md:text-4xl font-bold mb-8">
              What Our Clients Say
            </h2>
            <blockquote className="font-ruda text-xl md:text-2xl mb-8 italic">
              "Working with Modern Design Associates was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations."
            </blockquote>
            <div className="font-ruda">
              <p className="font-semibold text-lg">Satisfied Client</p>
              <p className="text-white/80">Residential Project, Green Park</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-sanchez text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="font-ruda text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link href="/contact">
              <Button className="bg-brick hover:bg-brick/90 text-white px-10 py-6 text-lg font-semibold rounded-lg shadow-lg">
                Schedule a Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
