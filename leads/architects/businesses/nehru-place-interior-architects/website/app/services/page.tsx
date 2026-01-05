"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle, Building2, Heart, Home, GraduationCap } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: <Building2 className="w-16 h-16" />,
      title: "Urban Planning",
      description: "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      idealFor: "Government bodies, developers, and communities",
    },
    {
      icon: <Heart className="w-16 h-16" />,
      title: "Healthcare Architecture",
      description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Nehru Place Interior Architects.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      idealFor: "Clients seeking professional healthcare architecture solutions",
    },
    {
      icon: <Home className="w-16 h-16" />,
      title: "Hospitality Design",
      description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      idealFor: "Clients seeking professional hospitality design solutions",
    },
    {
      icon: <GraduationCap className="w-16 h-16" />,
      title: "Educational Spaces",
      description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Nehru Place Interior Architects.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Technical drawings and specifications",
        "Project coordination and supervision",
        "Post-completion support",
      ],
      idealFor: "Clients seeking professional educational spaces solutions",
    },
  ];

  const process = [
    {
      step: "01",
      title: "Consultation",
      description: "Understand your requirements, budget, and timeline",
    },
    {
      step: "02",
      title: "Concept Development",
      description: "Create initial designs and options",
    },
    {
      step: "03",
      title: "Design Development",
      description: "Refine selected concept with details",
    },
    {
      step: "04",
      title: "Documentation",
      description: "Prepare construction drawings and specs",
    },
    {
      step: "05",
      title: "Execution Support",
      description: "Coordinate with contractors and supervise",
    },
  ];

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-cream to-cream-dark">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold text-claret mb-6"
          >
            Comprehensive Architectural Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-wine"
          >
            From concept to completion, we deliver excellence at every stage
          </motion.p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-lg text-claret leading-relaxed text-center"
          >
            At Nehru Place Interior Architects, we offer a complete range of architectural services tailored to meet diverse project requirements. With 20 years of experience and 113+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 bg-cream-dark">
        <div className="max-w-7xl mx-auto space-y-20">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } gap-8 items-center bg-cream p-8 md:p-12 rounded-lg shadow-lg`}
            >
              <div className="flex-1">
                <div className="text-wine mb-6">{service.icon}</div>
                <h2 className="text-3xl md:text-4xl font-bold text-claret mb-4">
                  {service.title}
                </h2>
                <p className="text-lg text-wine mb-6">{service.description}</p>

                <h3 className="text-xl font-bold text-claret mb-3">What We Deliver</h3>
                <ul className="space-y-2 mb-6">
                  {service.deliverables.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-claret">
                      <CheckCircle className="w-5 h-5 text-wine mt-1 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-wine mb-6">
                  <strong>Ideal For:</strong> {service.idealFor}
                </p>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-claret text-cream rounded-lg font-semibold hover:bg-wine transition-all duration-300"
                >
                  Discuss Your {service.title} Project <ArrowRight size={20} />
                </Link>
              </div>

              <div className="flex-1">
                <img
                  src={`https://images.unsplash.com/photo-${
                    index === 0
                      ? "1486406146926-c627a92ad1ab"
                      : index === 1
                      ? "1519494026892-80bbd2d6fd0d"
                      : index === 2
                      ? "1566073771259-6a8506099945"
                      : "1562774053-701939374585"
                  }?w=800&h=600&fit=crop`}
                  alt={service.title}
                  className="w-full h-[400px] object-cover rounded-lg shadow-md"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 px-4 bg-claret">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-cream mb-12 text-center"
          >
            Our Process
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="bg-cream text-claret w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-cream mb-2">{item.title}</h3>
                <p className="text-cream-dark text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-claret mb-12 text-center"
          >
            Our Approach
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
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
            ].map((approach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-wine text-cream p-8 rounded-lg"
              >
                <h3 className="text-2xl font-bold mb-4">{approach.title}</h3>
                <p className="text-cream-dark">{approach.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 px-4 bg-wine">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-cream mb-12 text-center"
          >
            Project Statistics
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "113+", label: "Total Projects" },
              { value: "45", label: "Residential" },
              { value: "33", label: "Commercial" },
              { value: "22", label: "Institutional" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-bold text-cream mb-2">
                  {stat.value}
                </div>
                <div className="text-cream-dark text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <div className="text-4xl md:text-5xl font-bold text-cream mb-2">255,102 sq.ft</div>
            <div className="text-cream-dark text-lg">Total Area Completed</div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-claret mb-6"
          >
            Ready to Begin?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl text-wine mb-8"
          >
            Tell us about your project and let's explore how we can help bring your vision to life.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Link
              href="/contact"
              className="px-8 py-4 bg-claret text-cream rounded-lg font-semibold hover:bg-wine transition-all duration-300 inline-block"
            >
              Get a Free Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
