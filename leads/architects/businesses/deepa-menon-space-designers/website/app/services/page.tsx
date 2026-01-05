"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Leaf,
  Building2,
  Users,
  CheckCircle,
  ArrowRight,
  BarChart3,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Landscape Architecture",
      description:
        "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
      icon: Leaf,
      color: "moss",
      deliverables: [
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
      idealFor: "Clients seeking professional landscape architecture solutions",
    },
    {
      title: "Commercial Spaces",
      description:
        "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
      icon: Building2,
      color: "earth",
      deliverables: [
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
      idealFor: "Businesses seeking functional, brand-aligned workspaces",
    },
    {
      title: "Hospitality Design",
      description:
        "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      icon: Users,
      color: "moss",
      deliverables: [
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
      idealFor: "Clients seeking professional hospitality design solutions",
    },
  ];

  const stats = [
    { value: "113+", label: "Total Projects" },
    { value: "45", label: "Residential" },
    { value: "33", label: "Commercial" },
    { value: "22", label: "Institutional" },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-moss-50 to-cream">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-bitter text-5xl md:text-7xl font-bold text-moss-800 mb-6">
              Our Services
            </h1>
            <p className="font-karla text-xl md:text-2xl text-moss-600 max-w-3xl mx-auto">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <p className="font-karla text-lg text-moss-700">
              At Deepa Menon Space Designers, we offer a complete range of architectural
              services tailored to meet diverse project requirements. With 9 years of experience
              and 113+ successful projects, our team delivers solutions that balance creativity,
              functionality, and sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Detailed Services */}
      {services.map((service, index) => (
        <section
          key={index}
          className={`py-20 ${index % 2 === 0 ? "bg-moss-50" : "bg-cream"}`}
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <div className="flex items-center mb-6">
                  <div
                    className={`bg-${service.color}-100 w-16 h-16 rounded-xl flex items-center justify-center mr-4`}
                  >
                    <service.icon className={`text-${service.color}-700`} size={32} />
                  </div>
                  <h2 className="font-bitter text-4xl md:text-5xl font-bold text-moss-800">
                    {service.title}
                  </h2>
                </div>
                <p className="font-karla text-xl text-moss-600 mb-8">
                  {service.description}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* What We Deliver */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-white p-8 rounded-2xl border border-moss/10"
                >
                  <h3 className="font-bitter text-2xl font-bold text-moss-800 mb-6">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3">
                    {service.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start">
                        <CheckCircle
                          className="text-moss-600 mr-3 flex-shrink-0 mt-0.5"
                          size={20}
                        />
                        <span className="font-karla text-moss-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Our Process */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-white p-8 rounded-2xl border border-moss/10"
                >
                  <h3 className="font-bitter text-2xl font-bold text-moss-800 mb-6">
                    Our Process
                  </h3>
                  <ol className="space-y-4">
                    {service.process.map((step, i) => (
                      <li key={i} className="flex items-start">
                        <div className="bg-moss-600 text-cream w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mr-3 mt-0.5 text-sm font-bold">
                          {i + 1}
                        </div>
                        <span className="font-karla text-moss-700">{step}</span>
                      </li>
                    ))}
                  </ol>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-8 bg-earth-50 p-6 rounded-xl border border-earth/10"
              >
                <p className="font-karla text-earth-700">
                  <strong>Ideal For:</strong> {service.idealFor}
                </p>
                <Link href="/contact" className="inline-block mt-4">
                  <Button className="bg-moss hover:bg-moss-700 text-cream font-karla">
                    Discuss Your {service.title} Project
                    <ArrowRight className="ml-2" size={18} />
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* Our Approach */}
      <section className="py-20 bg-moss-700 text-cream">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-bitter text-4xl md:text-5xl font-bold mb-4">Our Approach</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Client-Centric Design",
                description:
                  "Every project begins with listening. We invest time understanding your needs, preferences, and constraints.",
              },
              {
                title: "Technical Excellence",
                description:
                  "Our team combines creative vision with technical rigor, ensuring designs are both inspiring and buildable.",
              },
              {
                title: "Collaborative Process",
                description:
                  "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
              },
              {
                title: "Quality Assurance",
                description:
                  "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h3 className="font-bitter text-xl font-bold mb-3">{item.title}</h3>
                <p className="font-karla text-cream/80">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <BarChart3 className="text-moss-600 mx-auto mb-6" size={48} />
            <h2 className="font-bitter text-4xl md:text-5xl font-bold text-moss-800 mb-4">
              Project Statistics
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-white p-6 rounded-xl border border-moss/10"
              >
                <div className="font-bitter text-4xl font-bold text-moss-700 mb-2">
                  {stat.value}
                </div>
                <div className="font-karla text-moss-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <p className="font-karla text-moss-700 text-lg">
              <strong>Total Area:</strong> 313,687 sq.ft
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-earth-700 text-cream">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-bitter text-4xl md:text-5xl font-bold mb-4">
              Ready to Begin?
            </h2>
            <p className="font-karla text-xl text-cream/90 mb-8 max-w-2xl mx-auto">
              Tell us about your project and let's explore how we can help bring your vision to
              life.
            </p>
            <Link href="/contact">
              <Button className="bg-cream hover:bg-cream/90 text-earth-800 font-karla text-lg px-8 py-6">
                Get a Free Consultation
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
