"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Trees,
  FileText,
  Eye,
  Ruler,
  Users,
  CheckCircle,
  BarChart3,
  Home,
  Building,
  School,
} from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      title: "Commercial Spaces",
      description: "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
      icon: <Building2 size={48} className="text-primary" />,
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
      title: "Landscape Architecture",
      description: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
      icon: <Trees size={48} className="text-primary" />,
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
  ];

  const approach = [
    {
      title: "Client-Centric Design",
      description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
      icon: <Users size={32} className="text-primary" />,
    },
    {
      title: "Technical Excellence",
      description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
      icon: <CheckCircle size={32} className="text-primary" />,
    },
    {
      title: "Collaborative Process",
      description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
      icon: <Users size={32} className="text-primary" />,
    },
    {
      title: "Quality Assurance",
      description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
      icon: <CheckCircle size={32} className="text-primary" />,
    },
  ];

  const stats = [
    { icon: <BarChart3 size={40} />, label: "Total Projects", value: "77+" },
    { icon: <Home size={40} />, label: "Residential", value: "30 projects" },
    { icon: <Building size={40} />, label: "Commercial", value: "23 projects" },
    { icon: <School size={40} />, label: "Institutional", value: "15 projects" },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-dark to-dark-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-metallic font-manrope">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <p className="text-lg text-dark/80 font-manrope leading-relaxed">
              At Greater Kailash Architectural Services, we offer a complete range of architectural
              services tailored to meet diverse project requirements. With 8 years of experience and
              77+ successful projects, our team delivers solutions that balance creativity,
              functionality, and sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-20 bg-metallic/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-xl overflow-hidden"
              >
                <div className="p-8 md:p-12">
                  <div className="flex items-center gap-4 mb-6">
                    {service.icon}
                    <h2 className="text-3xl md:text-4xl font-poppins font-bold text-dark">
                      {service.title}
                    </h2>
                  </div>
                  <p className="text-lg text-dark/80 font-manrope mb-8">
                    {service.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    {/* What We Deliver */}
                    <div>
                      <h3 className="text-xl font-poppins font-bold text-dark mb-4 flex items-center gap-2">
                        <FileText className="text-primary" size={24} />
                        What We Deliver
                      </h3>
                      <ul className="space-y-2">
                        {service.deliverables.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-dark/80 font-manrope">
                            <CheckCircle className="text-primary flex-shrink-0 mt-1" size={18} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Our Process */}
                    <div>
                      <h3 className="text-xl font-poppins font-bold text-dark mb-4 flex items-center gap-2">
                        <Ruler className="text-primary" size={24} />
                        Our Process
                      </h3>
                      <ol className="space-y-3">
                        {service.process.map((step, i) => (
                          <li key={i} className="flex items-start gap-3 text-dark/80 font-manrope">
                            <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                              {i + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  {/* Ideal For */}
                  <div className="bg-primary/5 p-6 rounded-lg border-l-4 border-primary">
                    <h3 className="text-lg font-poppins font-bold text-dark mb-2">Ideal For</h3>
                    <p className="text-dark/80 font-manrope">{service.idealFor}</p>
                  </div>

                  <div className="mt-8">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-md font-manrope font-semibold transition-colors duration-200"
                    >
                      Discuss Your {service.title} Project <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-dark mb-4">
              Our Approach
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {approach.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white border-2 border-dark/10 hover:border-primary/50 p-8 rounded-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-poppins font-bold text-dark mb-3">
                  {item.title}
                </h3>
                <p className="text-dark/70 font-manrope">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4">
              Project Statistics
            </h2>
            <p className="text-xl text-metallic font-manrope">
              Our track record speaks for itself
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-primary mb-4 flex justify-center">{stat.icon}</div>
                <div className="text-3xl font-poppins font-bold mb-2">{stat.value}</div>
                <div className="text-metallic font-manrope">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-2xl font-poppins font-bold text-primary">
              Total Area: 98,852 sq.ft
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6">
              Ready to Begin?
            </h2>
            <p className="text-xl text-white/90 font-manrope mb-8 max-w-3xl mx-auto">
              Tell us about your project and let's explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary hover:bg-metallic transition duration-200 rounded-md font-manrope font-semibold text-lg shadow-lg"
            >
              Get a Free Consultation <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
