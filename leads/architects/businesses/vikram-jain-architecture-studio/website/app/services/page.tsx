"use client";

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Heart, Palette, CheckCircle2, ArrowRight } from "lucide-react";

export default function Services() {
  const teamMembers = [
    {
      id: 1,
      name: "Chief Architect",
      designation: "Lead Designer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    },
    {
      id: 2,
      name: "Project Manager",
      designation: "Coordination",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    },
    {
      id: 3,
      name: "Interior Designer",
      designation: "Aesthetics",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&h=100&fit=crop",
    },
    {
      id: 4,
      name: "Structural Engineer",
      designation: "Engineering",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    },
    {
      id: 5,
      name: "Sustainability Expert",
      designation: "Green Design",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    },
  ];

  const services = [
    {
      title: "Residential Design",
      icon: Building2,
      description:
        "Professional residential design services delivered with expertise, innovation, and attention to detail that defines Vikram Jain Architecture Studio.",
      features: [
        "Custom home design",
        "Renovation and remodeling",
        "Space planning and optimization",
        "Interior and exterior design",
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
      ],
    },
    {
      title: "Healthcare Architecture",
      icon: Heart,
      description:
        "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Vikram Jain Architecture Studio.",
      features: [
        "Hospital and clinic design",
        "Patient-centered spaces",
        "Medical equipment integration",
        "Compliance and safety standards",
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
      ],
    },
    {
      title: "Interior Architecture",
      icon: Palette,
      description:
        "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Vikram Jain Architecture Studio.",
      features: [
        "Space transformation",
        "Furniture and fixture design",
        "Lighting and ambiance",
        "Material selection",
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
      ],
    },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-white via-amber-50 to-yellow-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
                Services
              </span>
            </h1>
            <p className="font-body text-xl text-gray-700 mb-8">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>

            {/* Team Members with Animated Tooltip */}
            <div className="flex justify-center items-center mb-8">
              <AnimatedTooltip items={teamMembers} />
            </div>
            <p className="font-body text-sm text-gray-600">
              Hover over our team members to learn more
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
              >
                {index % 2 === 0 ? (
                  <>
                    <div>
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-xl mb-6">
                        <service.icon size={32} className="text-primary-foreground" />
                      </div>
                      <h2 className="font-heading text-4xl font-bold mb-4 text-gray-900">
                        {service.title}
                      </h2>
                      <p className="font-body text-gray-700 text-lg leading-relaxed mb-6">
                        {service.description}
                      </p>

                      <h3 className="font-heading text-2xl font-bold mb-4 text-gray-900">
                        Key Features
                      </h3>
                      <ul className="space-y-3 mb-6">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start">
                            <CheckCircle2 size={20} className="text-primary mr-3 mt-0.5 flex-shrink-0" />
                            <span className="font-body text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <h3 className="font-heading text-2xl font-bold mb-4 text-gray-900">
                        What We Deliver
                      </h3>
                      <ul className="space-y-3">
                        {service.deliverables.map((item, idx) => (
                          <li key={idx} className="flex items-start">
                            <CheckCircle2 size={20} className="text-primary mr-3 mt-0.5 flex-shrink-0" />
                            <span className="font-body text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative h-96 lg:h-full rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary/20 to-secondary/20">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <service.icon size={96} className="text-gray-300" />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="relative h-96 lg:h-full rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary/20 to-secondary/20 order-2 lg:order-1">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <service.icon size={96} className="text-gray-300" />
                      </div>
                    </div>

                    <div className="order-1 lg:order-2">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-xl mb-6">
                        <service.icon size={32} className="text-primary-foreground" />
                      </div>
                      <h2 className="font-heading text-4xl font-bold mb-4 text-gray-900">
                        {service.title}
                      </h2>
                      <p className="font-body text-gray-700 text-lg leading-relaxed mb-6">
                        {service.description}
                      </p>

                      <h3 className="font-heading text-2xl font-bold mb-4 text-gray-900">
                        Key Features
                      </h3>
                      <ul className="space-y-3 mb-6">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start">
                            <CheckCircle2 size={20} className="text-primary mr-3 mt-0.5 flex-shrink-0" />
                            <span className="font-body text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <h3 className="font-heading text-2xl font-bold mb-4 text-gray-900">
                        What We Deliver
                      </h3>
                      <ul className="space-y-3">
                        {service.deliverables.map((item, idx) => (
                          <li key={idx} className="flex items-start">
                            <CheckCircle2 size={20} className="text-primary mr-3 mt-0.5 flex-shrink-0" />
                            <span className="font-body text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-yellow-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Start Your Project Today
            </h2>
            <p className="font-body text-xl text-gray-700 mb-8">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary/90 transition-all shadow-lg"
            >
              Contact Us
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}
