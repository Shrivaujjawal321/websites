"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { School, Trees, Castle, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ServicesPage() {
  const services = [
    {
      icon: School,
      title: "Educational Spaces",
      description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Rohit Patel Design Consultancy.",
      features: [
        "Modern classroom and laboratory design",
        "Campus master planning and layout",
        "Library and learning resource centers",
        "Student activity and recreation areas",
        "Sustainable campus infrastructure",
        "Accessible and inclusive design solutions"
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Building information modeling (BIM)",
        "Cost estimation and budget planning",
        "Construction administration support"
      ]
    },
    {
      icon: Trees,
      title: "Landscape Architecture",
      description: "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Rohit Patel Design Consultancy.",
      features: [
        "Site analysis and master planning",
        "Garden and park design",
        "Urban green space development",
        "Water feature and irrigation systems",
        "Native plant selection and landscaping",
        "Outdoor recreation facilities"
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Plant selection and specification",
        "Hardscape and softscape detailing",
        "Maintenance and management plans"
      ]
    },
    {
      icon: Castle,
      title: "Heritage Conservation",
      description: "Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Rohit Patel Design Consultancy.",
      features: [
        "Historical building documentation",
        "Restoration and adaptive reuse",
        "Conservation planning and strategy",
        "Material analysis and preservation",
        "Compliance with heritage regulations",
        "Cultural significance assessment"
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Conservation reports and assessments",
        "Restoration methodology and techniques",
        "Heritage compliance documentation"
      ]
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-cormorant text-6xl md:text-7xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl text-primary-100 leading-relaxed">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="bg-gradient-to-br from-primary-600 to-primary-800 p-10 rounded-2xl text-white">
                    <service.icon className="w-16 h-16 mb-6" />
                    <h2 className="font-cormorant text-4xl md:text-5xl font-bold mb-4">
                      {service.title}
                    </h2>
                    <p className="text-lg text-primary-100 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="space-y-8">
                    {/* Features */}
                    <div>
                      <h3 className="font-cormorant text-3xl font-bold mb-4 text-primary-600">
                        Key Features
                      </h3>
                      <div className="space-y-3">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <CheckCircle2 className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Deliverables */}
                    <div>
                      <h3 className="font-cormorant text-3xl font-bold mb-4 text-primary-600">
                        What We Deliver
                      </h3>
                      <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-6 rounded-xl">
                        <ul className="space-y-2">
                          {service.deliverables.map((deliverable, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-700">
                              <span className="text-primary-600 font-bold">•</span>
                              {deliverable}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-cormorant text-5xl md:text-6xl font-bold mb-4 text-primary-600">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A streamlined approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Consultation",
                description: "Understanding your needs, vision, and project requirements"
              },
              {
                step: "02",
                title: "Concept Design",
                description: "Developing initial design concepts and exploring possibilities"
              },
              {
                step: "03",
                title: "Development",
                description: "Refining designs with detailed plans and specifications"
              },
              {
                step: "04",
                title: "Execution",
                description: "Supporting construction with supervision and coordination"
              },
            ].map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="font-cormorant text-5xl font-bold text-primary-600 mb-4">
                  {phase.step}
                </div>
                <h3 className="font-cormorant text-2xl font-bold mb-3 text-gray-800">
                  {phase.title}
                </h3>
                <p className="text-gray-600">{phase.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-900 to-primary-800 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-cormorant text-5xl md:text-6xl font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-primary-600 hover:bg-primary-50 text-lg px-8 py-6">
                Get in Touch
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
