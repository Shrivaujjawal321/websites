"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Users, Home, Palette, ClipboardCheck, Ruler, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Home,
      title: "Residential Design",
      description: "Professional residential design services delivered with expertise, innovation, and attention to detail that defines Saket Design Associates.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Sustainable design solutions",
        "Custom furniture design",
      ],
      color: "from-gamboge-100 to-gamboge-50",
    },
    {
      icon: Users,
      title: "Urban Planning",
      description: "Professional urban planning services delivered with expertise, innovation, and attention to detail that defines Saket Design Associates.",
      features: [
        "Master planning and zoning",
        "Site analysis and feasibility studies",
        "Urban design guidelines",
        "Community consultation",
        "Regulatory compliance",
      ],
      color: "from-gamboge-50 to-white",
    },
    {
      icon: Building2,
      title: "Commercial Spaces",
      description: "Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Saket Design Associates.",
      features: [
        "Office and retail design",
        "Space planning and optimization",
        "Brand integration",
        "Tenant improvement",
        "LEED certification support",
      ],
      color: "from-white to-gamboge-50",
    },
    {
      icon: Palette,
      title: "Interior Design",
      description: "Transform your interiors with our expert design services that blend aesthetics with functionality.",
      features: [
        "Custom interior layouts",
        "Material and finish selection",
        "Lighting design",
        "Color consultation",
        "Furniture procurement",
      ],
      color: "from-gamboge-50 to-gamboge-100",
    },
    {
      icon: ClipboardCheck,
      title: "Project Management",
      description: "End-to-end project management ensuring timely delivery and quality control throughout the construction process.",
      features: [
        "Budget management",
        "Timeline coordination",
        "Contractor supervision",
        "Quality assurance",
        "Regular progress reporting",
      ],
      color: "from-white to-gamboge-100",
    },
    {
      icon: Ruler,
      title: "Architectural Consultation",
      description: "Expert architectural advice and consultation services for your specific project needs and requirements.",
      features: [
        "Feasibility studies",
        "Design review",
        "Code compliance",
        "Value engineering",
        "Renovation planning",
      ],
      color: "from-gamboge-100 to-white",
    },
  ];

  const process = [
    {
      step: "01",
      title: "Consultation",
      description: "Initial meeting to understand your vision, requirements, and budget",
    },
    {
      step: "02",
      title: "Concept Design",
      description: "Develop preliminary designs and 3D visualizations for your approval",
    },
    {
      step: "03",
      title: "Development",
      description: "Refine designs with detailed drawings and specifications",
    },
    {
      step: "04",
      title: "Execution",
      description: "Project management and supervision throughout construction",
    },
  ];

  return (
    <div className="page-transition pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gamboge-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gamboge-800 mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gamboge-600 leading-relaxed">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`bg-gradient-to-br ${service.color} p-8 rounded-2xl border-2 border-gamboge-200 hover:border-primary hover:shadow-xl transition-all duration-300 group`}
              >
                <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gamboge-800 mb-4">
                  {service.title}
                </h3>
                <p className="text-gamboge-600 mb-6">{service.description}</p>
                <div className="space-y-3">
                  <h4 className="font-semibold text-gamboge-700 text-sm uppercase tracking-wide">
                    What We Deliver
                  </h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gamboge-600">
                        <CheckCircle2 className="text-primary flex-shrink-0 mt-0.5" size={18} />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-gamboge-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gamboge-800 mb-4">
              Our Process
            </h2>
            <p className="text-lg text-gamboge-600 max-w-2xl mx-auto">
              A structured approach to bring your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white p-8 rounded-2xl border-2 border-gamboge-200 hover:border-primary transition-all duration-300 hover:shadow-xl h-full">
                  <div className="text-6xl font-bold text-primary/20 mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-gamboge-800 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gamboge-600">{item.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary/30"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-gamboge-800 mb-6">
                Why Choose Us
              </h2>
              <div className="space-y-4">
                {[
                  "23 years of industry experience",
                  "Award-winning design team",
                  "Sustainable and innovative solutions",
                  "On-time project delivery",
                  "Transparent pricing and communication",
                  "Personalized attention to every detail",
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="text-white" size={18} />
                    </div>
                    <span className="text-lg text-gamboge-700">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1200&q=80"
                  alt="Architecture Excellence"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-gamboge-100 mb-8">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center bg-white text-gamboge-800 hover:bg-gamboge-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-xl"
            >
              Contact Us
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
