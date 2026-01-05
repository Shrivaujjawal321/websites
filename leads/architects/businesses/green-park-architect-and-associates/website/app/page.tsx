"use client";

import { Vortex } from "@/components/ui/vortex";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import Link from "next/link";
import { Building2, Award, Users, Lightbulb, ArrowRight, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Heritage Conservation",
    description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
    icon: Building2,
  },
  {
    title: "Residential Design",
    description: "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
    icon: Lightbulb,
  },
  {
    title: "Healthcare Architecture",
    description: "Professional healthcare architecture services delivered with expertise and attention to detail.",
    icon: Award,
  },
  {
    title: "Educational Spaces",
    description: "Professional educational spaces services delivered with expertise and attention to detail.",
    icon: Users,
  },
];

const stats = [
  { label: "Years Experience", value: "17+" },
  { label: "Projects Completed", value: "148+" },
  { label: "Industry Awards", value: "5" },
  { label: "Team Members", value: "8" },
];

const teamMembers = [
  {
    id: 1,
    name: "Principal Architect",
    designation: "Lead Designer",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Senior Architect",
    designation: "Heritage Specialist",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Project Manager",
    designation: "Operations Head",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Design Lead",
    designation: "Residential Expert",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop",
  },
];

const features = [
  "17+ Years Experience with proven track record",
  "Award-Winning Design recognized by industry",
  "Expert Team of 8 dedicated professionals",
  "Human-centric design focused on user experience",
];

export default function Home() {
  return (
    <>
      {/* Hero Section with Vortex */}
      <section className="relative h-screen w-full overflow-hidden">
        <Vortex
          backgroundColor="#01796f"
          rangeY={800}
          particleCount={500}
          baseHue={172}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 font-montserrat">
              Green Park Architect & Associates
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-4 font-source">
              Excellence In Every Blueprint
            </p>
            <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto mb-8 font-source">
              With 17 years of architectural excellence in Pitampura, we transform visions into iconic structures.
              Specializing in Heritage Conservation, Residential Design, Healthcare Architecture.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-3 bg-white text-primary hover:bg-white/90 transition duration-300 rounded-md font-semibold shadow-lg font-source"
              >
                Start Your Project
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-3 text-white border-2 border-white hover:bg-white hover:text-primary transition duration-300 rounded-md font-semibold font-source"
              >
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </Vortex>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2 font-montserrat">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-source">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 font-montserrat">
              What We Do
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-source">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-primary-light p-6 rounded-lg hover:shadow-xl transition-shadow duration-300"
              >
                <service.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3 font-montserrat">
                  {service.title}
                </h3>
                <p className="text-gray-600 font-source">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white hover:bg-primary/90 transition duration-300 rounded-md font-semibold font-source"
            >
              Explore All Services
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-forest text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6 font-montserrat">
                Why Green Park Architect & Associates?
              </h2>
              <p className="text-lg text-white/90 mb-8 font-source">
                We combine experience, innovation, and dedication to deliver architectural excellence
                that stands the test of time.
              </p>
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="h-6 w-6 text-white flex-shrink-0 mt-0.5" />
                    <span className="font-source">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-white/10 rounded-2xl backdrop-blur-sm p-8 flex flex-col justify-center items-center">
                <h3 className="text-2xl font-bold mb-6 font-montserrat">Our Expert Team</h3>
                <AnimatedTooltip items={teamMembers} />
                <p className="mt-8 text-white/80 text-center font-source">
                  8 dedicated professionals working on your project
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 font-montserrat">
              What Our Clients Say
            </h2>
            <blockquote className="text-xl md:text-2xl text-gray-600 italic mb-6 font-source">
              "Working with Green Park Architect & Associates was an exceptional experience. Their attention
              to detail and understanding of our vision resulted in a space that exceeded our expectations."
            </blockquote>
            <div className="text-gray-900 font-semibold font-source">Satisfied Client</div>
            <div className="text-gray-500 font-source">Residential Project, Pitampura</div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-light">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 font-montserrat">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg text-gray-600 mb-8 font-source">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-primary text-white hover:bg-primary/90 transition duration-300 rounded-md font-semibold text-lg shadow-lg font-source"
            >
              Schedule a Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
