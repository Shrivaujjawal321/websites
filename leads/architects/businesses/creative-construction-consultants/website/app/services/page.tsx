"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Building2, GraduationCap, Landmark, Trees, CheckCircle } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedGrid } from "@/components/ui/animated-grid";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const services = [
  {
    title: "Urban Planning",
    description: "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
    icon: Building2,
    idealFor: "Government bodies, developers, and communities",
    color: "coral"
  },
  {
    title: "Educational Spaces",
    description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Creative Construction Consultants.",
    icon: GraduationCap,
    idealFor: "Clients seeking professional educational spaces solutions",
    color: "coral"
  },
  {
    title: "Heritage Conservation",
    description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
    icon: Landmark,
    idealFor: "Property owners of historic buildings and conservation bodies",
    color: "coral"
  },
  {
    title: "Landscape Architecture",
    description: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
    icon: Trees,
    idealFor: "Clients seeking professional landscape architecture solutions",
    color: "coral"
  }
];

const processSteps = [
  "Consultation: Understand your requirements, budget, and timeline",
  "Concept Development: Create initial designs and options",
  "Design Development: Refine selected concept with details",
  "Documentation: Prepare construction drawings and specs",
  "Execution Support: Coordinate with contractors and supervise"
];

const deliverables = [
  "Comprehensive design documentation",
  "3D visualizations and renderings",
  "Technical drawings and specifications",
  "Project coordination and supervision",
  "Post-completion support"
];

export default function Services() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        <AnimatedGrid className="absolute inset-0 opacity-20" />

        <div className="container-custom px-6 md:px-12 relative z-20">
          <motion.div
            initial="initial"
            animate="animate"
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-cardo font-bold mb-6 text-white"
            >
              Our Services
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-charcoal-200"
            >
              From concept to completion, we deliver excellence at every stage
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <p className="text-lg text-charcoal-200 leading-relaxed">
              At Creative Construction Consultants, we offer a complete range of architectural services tailored to meet
              diverse project requirements. With 22 years of experience and 49+ successful projects, our team delivers
              solutions that balance creativity, functionality, and sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <service.icon className="text-coral-500 mb-6" size={64} />
                  <h2 className="text-4xl md:text-5xl font-cardo font-bold mb-6 text-white">
                    {service.title}
                  </h2>
                  <p className="text-lg text-charcoal-200 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="bg-charcoal-900 border border-charcoal-800 p-6 mb-6">
                    <h4 className="font-cardo font-bold text-white mb-2">Ideal For:</h4>
                    <p className="text-charcoal-300">{service.idealFor}</p>
                  </div>
                  <Link href="/contact/">
                    <button className="btn-secondary group">
                      Discuss Your {service.title} Project
                      <ArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                    </button>
                  </Link>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="card">
                    <h3 className="text-2xl font-cardo font-bold text-white mb-4">What We Deliver</h3>
                    <ul className="space-y-3">
                      {deliverables.map((item) => (
                        <li key={item} className="flex items-start space-x-3">
                          <CheckCircle className="text-coral-500 flex-shrink-0 mt-1" size={20} />
                          <span className="text-charcoal-200">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <h3 className="text-2xl font-cardo font-bold text-white mb-4 mt-8">Our Process</h3>
                    <ol className="space-y-3">
                      {processSteps.map((step, i) => (
                        <li key={step} className="flex items-start space-x-3">
                          <span className="text-coral-500 font-bold flex-shrink-0">{i + 1}.</span>
                          <span className="text-charcoal-200">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-cardo font-bold mb-4 text-white">Our Approach</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Client-Centric Design",
                description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you."
              },
              {
                title: "Technical Excellence",
                description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline."
              },
              {
                title: "Collaborative Process",
                description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle."
              },
              {
                title: "Quality Assurance",
                description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations."
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card"
              >
                <h3 className="text-xl font-cardo font-bold text-white mb-3">{item.title}</h3>
                <p className="text-charcoal-300">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-cardo font-bold mb-4 text-white">Project Statistics</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-5xl mx-auto">
            {[
              { stat: "49+", label: "Total Projects" },
              { stat: "19", label: "Residential" },
              { stat: "14", label: "Commercial" },
              { stat: "9", label: "Institutional" },
              { stat: "67,356", label: "Total Sq.Ft" }
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-cardo font-bold text-gradient mb-2">
                  {item.stat}
                </div>
                <p className="text-charcoal-300">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-cardo font-bold mb-6 text-white">Ready to Begin?</h2>
            <p className="text-xl text-charcoal-300 mb-8">
              Tell us about your project and let&apos;s explore how we can help bring your vision to life.
            </p>
            <Link href="/contact/">
              <button className="btn-primary group">
                Get a Free Consultation
                <ArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
