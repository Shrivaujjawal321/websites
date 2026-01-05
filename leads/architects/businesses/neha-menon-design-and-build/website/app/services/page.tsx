"use client";
import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  const services = [
    {
      title: "Interior Architecture",
      description:
        "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Neha Menon Design & Build.",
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
      idealFor: "Clients wanting cohesive interior solutions for any space type",
    },
    {
      title: "Sustainable Architecture",
      description:
        "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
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
      title: "Heritage Conservation",
      description:
        "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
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

  return (
    <>
      {/* Hero Section with Animated Grid Pattern */}
      <section className="relative pt-32 pb-20 bg-dark-950 overflow-hidden">
        <AnimatedGridPattern
          width={60}
          height={60}
          numSquares={40}
          maxOpacity={0.3}
          duration={3}
          className="text-crimson"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-6">
              Our <span className="text-crimson">Services</span>
            </h1>
            <p className="font-body text-xl text-gray-400 max-w-3xl mx-auto">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-body text-lg text-gray-300 leading-relaxed text-center">
              At Neha Menon Design & Build, we offer a complete range of architectural services tailored to meet
              diverse project requirements. With 9 years of experience and 38+ successful projects, our team
              delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-dark-900 border border-crimson/20 rounded-lg p-8 md:p-12"
              >
                <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
                  {service.title}
                </h2>
                <p className="font-body text-lg text-gray-300 mb-8 leading-relaxed">{service.description}</p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                  {/* What We Deliver */}
                  <div>
                    <h3 className="font-heading text-2xl font-semibold text-crimson mb-4">What We Deliver</h3>
                    <ul className="space-y-3">
                      {service.deliverables.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="text-crimson flex-shrink-0 mt-1" size={20} />
                          <span className="font-body text-gray-300">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Our Process */}
                  <div>
                    <h3 className="font-heading text-2xl font-semibold text-crimson mb-4">Our Process</h3>
                    <ol className="space-y-3">
                      {service.process.map((step, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="font-heading text-crimson font-bold flex-shrink-0 mt-0.5">
                            {i + 1}.
                          </span>
                          <span className="font-body text-gray-300">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* Ideal For */}
                <div className="bg-dark-950 border border-crimson/20 rounded-lg p-6">
                  <h4 className="font-heading text-xl font-semibold text-white mb-2">Ideal For</h4>
                  <p className="font-body text-gray-300">{service.idealFor}</p>
                </div>

                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 font-body px-6 py-3 bg-crimson hover:bg-crimson-700 text-white rounded-md transition-colors duration-200 group"
                  >
                    Discuss Your {service.title} Project
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
              Our <span className="text-crimson">Approach</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Client-Centric Design",
                description:
                  "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
              },
              {
                title: "Technical Excellence",
                description:
                  "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
              },
              {
                title: "Collaborative Process",
                description:
                  "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
              },
              {
                title: "Quality Assurance",
                description:
                  "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
              },
            ].map((approach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-dark-950 border border-crimson/20 rounded-lg p-6 hover:border-crimson/50 transition-colors duration-300"
              >
                <h3 className="font-heading text-2xl font-semibold text-white mb-3">{approach.title}</h3>
                <p className="font-body text-gray-400">{approach.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
              By The <span className="text-crimson">Numbers</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Total Projects", value: "38+" },
              { label: "Residential", value: "15" },
              { label: "Commercial", value: "11" },
              { label: "Institutional", value: "7" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-dark-900 border border-crimson/20 rounded-lg p-6 text-center hover:border-crimson/50 transition-colors duration-300"
              >
                <div className="font-heading text-4xl md:text-5xl font-bold text-crimson mb-2">{stat.value}</div>
                <div className="font-body text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-8"
          >
            <p className="font-heading text-2xl text-gray-400">
              Total Area: <span className="text-crimson font-semibold">436,342 sq.ft</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-crimson via-crimson-700 to-scarlet">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">Ready to Begin?</h2>
            <p className="font-body text-xl text-white/90 mb-8">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="inline-block font-body px-8 py-4 bg-white text-crimson hover:bg-gray-100 rounded-md transition-all duration-200 font-semibold"
            >
              Get a Free Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
