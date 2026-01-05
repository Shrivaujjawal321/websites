"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Leaf, MapPin, Landmark, ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  {
    title: "Commercial Spaces",
    description: "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
    icon: Building2,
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
    title: "Sustainable Architecture",
    description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
    icon: Leaf,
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
    idealFor: "Organizations committed to environmental responsibility",
  },
  {
    title: "Urban Planning",
    description: "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
    icon: MapPin,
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
    idealFor: "Government bodies, developers, and communities",
  },
  {
    title: "Heritage Conservation",
    description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
    icon: Landmark,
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
    idealFor: "Property owners of historic buildings and conservation bodies",
  },
];

const approach = [
  {
    title: "Client-Centric Design",
    description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
  },
  {
    title: "Technical Excellence",
    description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
  },
  {
    title: "Collaborative Process",
    description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
  },
  {
    title: "Quality Assurance",
    description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
  },
];

export default function Services() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-raisin-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-lora font-bold text-cream mb-6">
              Comprehensive Architectural Services
            </h1>
            <p className="text-xl text-gold font-barlow max-w-3xl mx-auto">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-raisin-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-cream/80 font-barlow text-lg text-center leading-relaxed"
          >
            At Saket Design Consultancy, we offer a complete range of architectural services tailored to meet diverse project requirements. With 19 years of experience and 80+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
          </motion.p>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-24 bg-raisin-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-raisin-dark border border-raisin-light/20 rounded-lg overflow-hidden hover:border-gold/50 transition-all"
            >
              <div className="p-8 md:p-12">
                <div className="flex items-center mb-6">
                  <service.icon className="w-12 h-12 text-gold mr-4" />
                  <h2 className="text-3xl md:text-4xl font-lora font-bold text-cream">
                    {service.title}
                  </h2>
                </div>

                <p className="text-cream/80 font-barlow text-lg mb-8">
                  {service.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  {/* What We Deliver */}
                  <div>
                    <h3 className="text-xl font-lora font-semibold text-gold mb-4">
                      What We Deliver
                    </h3>
                    <ul className="space-y-2">
                      {service.deliverables.map((item, i) => (
                        <li key={i} className="flex items-start text-cream/70 font-barlow">
                          <CheckCircle2 className="w-5 h-5 text-gold mr-2 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Our Process */}
                  <div>
                    <h3 className="text-xl font-lora font-semibold text-gold mb-4">
                      Our Process
                    </h3>
                    <ol className="space-y-3">
                      {service.process.map((step, i) => (
                        <li key={i} className="text-cream/70 font-barlow">
                          <span className="text-gold font-semibold">{i + 1}.</span> {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="bg-raisin-black border border-raisin-light/20 rounded-lg p-6">
                  <h3 className="text-lg font-lora font-semibold text-gold mb-2">
                    Ideal For
                  </h3>
                  <p className="text-cream/70 font-barlow">{service.idealFor}</p>
                </div>

                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="inline-flex items-center text-gold hover:text-gold-light transition-colors font-barlow font-semibold"
                  >
                    Discuss Your {service.title} Project
                    <ArrowRight className="ml-2" size={18} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 bg-raisin-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-lora font-bold text-cream mb-4">
              Our Approach
            </h2>
            <p className="text-xl text-cream/70 font-barlow">
              How we work with you to achieve excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {approach.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-raisin-black border border-raisin-light/20 p-8 rounded-lg hover:border-gold/50 transition-all"
              >
                <h3 className="text-2xl font-lora font-bold text-gold mb-4">
                  {item.title}
                </h3>
                <p className="text-cream/70 font-barlow text-lg">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-24 bg-raisin-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-lora font-bold text-cream mb-4">
              Project Statistics
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {[
              { label: "Total Projects", value: "80+" },
              { label: "Residential", value: "32" },
              { label: "Commercial", value: "24" },
              { label: "Institutional", value: "16" },
              { label: "Total Area", value: "102820 sq.ft" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-lora font-bold text-gold mb-2">
                  {stat.value}
                </div>
                <div className="text-cream/70 font-barlow">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-raisin-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-lora font-bold text-cream mb-6">
              Ready to Begin?
            </h2>
            <p className="text-xl text-cream/70 font-barlow mb-8">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="bg-gold text-raisin-dark px-10 py-5 rounded-md font-barlow font-semibold text-lg hover:bg-gold-light transition-all duration-300 inline-block"
            >
              Get a Free Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
