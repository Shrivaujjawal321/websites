"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { IconCloud } from "@/components/ui/interactive-icon-cloud";
import {
  ArrowRight,
  CheckCircle,
  Leaf,
  Home,
  Building2,
  Users,
  BarChart3
} from "lucide-react";

const architectureIcons = [
  "autocad",
  "sketchup",
  "revit",
  "archicad",
  "rhinoceros",
  "blender",
  "adobephotoshop",
  "adobeillustrator",
  "figma",
  "canva",
];

export const metadata = {
  title: "Architectural Services | Nehru Place Design Workshop - Noida Sector 18",
  description: "Nehru Place Design Workshop offers Sustainable Architecture, Interior Architecture services in Noida Sector 18. 13 years experience, 50+ projects. Free consultation available.",
};

export default function Services() {
  const services = [
    {
      icon: Leaf,
      title: "Sustainable Architecture",
      description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      process: [
        "Consultation: Understand your requirements, budget, and timeline",
        "Concept Development: Create initial designs and options",
        "Design Development: Refine selected concept with details",
        "Documentation: Prepare construction drawings and specs",
        "Execution Support: Coordinate with contractors and supervise",
      ],
      idealFor: "Organizations committed to environmental responsibility",
    },
    {
      icon: Home,
      title: "Interior Architecture",
      description: "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Nehru Place Design Workshop.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      process: [
        "Consultation: Understand your requirements, budget, and timeline",
        "Concept Development: Create initial designs and options",
        "Design Development: Refine selected concept with details",
        "Documentation: Prepare construction drawings and specs",
        "Execution Support: Coordinate with contractors and supervise",
      ],
      idealFor: "Clients wanting cohesive interior solutions for any space type",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 md:py-28 bg-rose-dark text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-cinzel text-4xl md:text-6xl font-bold mb-6">
              Comprehensive Architectural Services
            </h1>
            <p className="font-lato text-xl md:text-2xl text-rose-dusty">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-lato text-lg text-gray-700 leading-relaxed"
            >
              At Nehru Place Design Workshop, we offer a complete range of architectural services tailored to meet diverse project requirements. With 13 years of experience and 50+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </motion.p>
          </div>

          <div className="flex justify-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-lg h-96"
            >
              <IconCloud iconSlugs={architectureIcons} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 md:py-28 bg-rose-dark/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-3xl shadow-xl overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 p-8 lg:p-12">
                  <div>
                    <service.icon className="w-16 h-16 text-rose-primary mb-6" />
                    <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-rose-dark mb-4">
                      {service.title}
                    </h2>
                    <p className="font-lato text-lg text-gray-700 leading-relaxed mb-8">
                      {service.description}
                    </p>

                    <div className="mb-8">
                      <h3 className="font-cinzel text-xl font-bold text-rose-primary mb-4">
                        What We Deliver
                      </h3>
                      <ul className="space-y-3">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-rose-primary mt-1 flex-shrink-0" />
                            <span className="font-lato text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-rose-dark/5 p-6 rounded-2xl">
                      <h3 className="font-cinzel text-lg font-bold text-rose-dark mb-2">
                        Ideal For
                      </h3>
                      <p className="font-lato text-gray-700">{service.idealFor}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-cinzel text-2xl font-bold text-rose-dark mb-6">
                      Our Process
                    </h3>
                    <div className="space-y-4">
                      {service.process.map((step, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, delay: idx * 0.1 }}
                          className="flex gap-4"
                        >
                          <div className="flex-shrink-0 w-8 h-8 bg-rose-primary text-white rounded-full flex items-center justify-center font-cinzel font-bold">
                            {idx + 1}
                          </div>
                          <div className="flex-1">
                            <p className="font-lato text-gray-700 leading-relaxed">
                              {step}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      className="mt-8 bg-rose-primary text-white px-8 py-4 rounded-full font-lato text-base font-semibold hover:bg-rose-dusty transition-all duration-300 hover:shadow-xl inline-flex items-center gap-2"
                    >
                      Discuss Your {service.title} Project
                      <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold text-rose-dark mb-4">
              Our Approach
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Users,
                title: "Client-Centric Design",
                description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
              },
              {
                icon: CheckCircle,
                title: "Technical Excellence",
                description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
              },
              {
                icon: BarChart3,
                title: "Collaborative Process",
                description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
              },
              {
                icon: Building2,
                title: "Quality Assurance",
                description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-rose-dark/5 p-8 rounded-2xl hover:bg-rose-primary/10 transition-all duration-300"
              >
                <item.icon className="w-12 h-12 text-rose-primary mb-4" />
                <h3 className="font-cinzel text-xl font-bold text-rose-dark mb-3">
                  {item.title}
                </h3>
                <p className="font-lato text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 md:py-28 bg-rose-dark text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold mb-4">
              Project Statistics
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-5xl mx-auto">
            {[
              { label: "Total Projects", value: "50+" },
              { label: "Residential", value: "20" },
              { label: "Commercial", value: "15" },
              { label: "Institutional", value: "10" },
              { label: "Total Area", value: "460,773 sq.ft" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-cinzel text-4xl md:text-5xl font-bold text-rose-dusty mb-2">
                  {stat.value}
                </div>
                <div className="font-lato text-sm md:text-base text-white/80">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-rose-primary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold mb-6">
              Ready to Begin?
            </h2>
            <p className="font-lato text-lg md:text-xl mb-10 text-white/90">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="bg-white text-rose-primary px-10 py-5 rounded-full font-lato text-lg font-semibold hover:bg-rose-dark hover:text-white transition-all duration-300 hover:shadow-2xl inline-flex items-center gap-2"
            >
              Get a Free Consultation
              <ArrowRight size={24} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
