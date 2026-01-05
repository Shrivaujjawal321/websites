"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { School, Landmark, Hotel, Home, CheckCircle2, BarChart3 } from "lucide-react";

const services = [
  {
    icon: School,
    title: "Educational Spaces",
    description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Nehru Place Architects.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support"
    ],
    idealFor: "Clients seeking professional educational spaces solutions"
  },
  {
    icon: Landmark,
    title: "Heritage Conservation",
    description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support"
    ],
    idealFor: "Property owners of historic buildings and conservation bodies"
  },
  {
    icon: Hotel,
    title: "Hospitality Design",
    description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support"
    ],
    idealFor: "Clients seeking professional hospitality design solutions"
  },
  {
    icon: Home,
    title: "Interior Architecture",
    description: "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Nehru Place Architects.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support"
    ],
    idealFor: "Clients wanting cohesive interior solutions for any space type"
  }
];

const process = [
  {
    step: "01",
    title: "Consultation",
    description: "Understand your requirements, budget, and timeline"
  },
  {
    step: "02",
    title: "Concept Development",
    description: "Create initial designs and options"
  },
  {
    step: "03",
    title: "Design Development",
    description: "Refine selected concept with details"
  },
  {
    step: "04",
    title: "Documentation",
    description: "Prepare construction drawings and specs"
  },
  {
    step: "05",
    title: "Execution Support",
    description: "Coordinate with contractors and supervise"
  }
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-ocean-800 to-ocean-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-philosopher mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-ocean-200">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="prose prose-lg max-w-none text-center mb-16"
          >
            <p className="text-lg text-ocean-800 leading-relaxed">
              At Nehru Place Architects, we offer a complete range of architectural services tailored to meet diverse project requirements. With 15 years of experience and 99+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Details */}
      <section className="py-20 bg-ocean-50">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 md:p-12">
                  <div>
                    <div className="w-16 h-16 bg-ocean-500 rounded-xl flex items-center justify-center mb-6">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold font-philosopher text-ocean-900 mb-4">
                      {service.title}
                    </h2>
                    <p className="text-lg text-ocean-700 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="bg-ocean-50 p-6 rounded-lg border border-ocean-200">
                      <h4 className="font-bold font-philosopher text-ocean-900 mb-2">Ideal For</h4>
                      <p className="text-ocean-700">{service.idealFor}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold font-philosopher text-ocean-900 mb-4">
                      What We Deliver
                    </h3>
                    <ul className="space-y-3">
                      {service.deliverables.map((deliverable, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle2 className="w-6 h-6 text-ocean-500 mr-3 flex-shrink-0 mt-0.5" />
                          <span className="text-ocean-700">{deliverable}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <Link
                        href="/contact"
                        className="inline-block px-6 py-3 bg-ocean-500 hover:bg-ocean-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5"
                      >
                        Discuss Your {service.title} Project
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-philosopher text-ocean-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-ocean-700 max-w-2xl mx-auto">
              A systematic approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-ocean-50 p-6 rounded-lg shadow-md border border-ocean-200 h-full">
                  <div className="text-4xl font-bold font-philosopher text-ocean-500 mb-3">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold font-philosopher text-ocean-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ocean-700">
                    {item.description}
                  </p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <div className="w-6 h-0.5 bg-ocean-300"></div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-ocean-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-philosopher mb-4">
              Project Statistics
            </h2>
            <p className="text-xl text-ocean-200">
              Numbers that speak to our experience
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-4xl mx-auto">
            {[
              { number: "99+", label: "Total Projects" },
              { number: "39", label: "Residential" },
              { number: "29", label: "Commercial" },
              { number: "19", label: "Institutional" },
              { number: "94,187", label: "sq.ft Total Area" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold font-philosopher text-ocean-300 mb-2">
                  {stat.number}
                </div>
                <div className="text-ocean-200">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-ocean-800 to-ocean-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-philosopher mb-6">
              Ready to Begin?
            </h2>
            <p className="text-xl text-ocean-200 mb-8 max-w-2xl mx-auto">
              Tell us about your project and let&apos;s explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="inline-block px-10 py-5 bg-white text-ocean-900 font-bold rounded-lg shadow-xl hover:shadow-2xl transition transform hover:-translate-y-1 hover:scale-105"
            >
              Get a Free Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
