"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Trees, Home, CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Services() {
  const services = [
    {
      icon: <Trees size={48} />,
      title: "Landscape Architecture",
      description: "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Premium Interior Architects.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Sustainable design solutions",
        "Site analysis and planning",
        "Material selection and specifications",
      ],
      color: "from-emerald-600 to-green-700",
    },
    {
      icon: <Home size={48} />,
      title: "Residential Design",
      description: "Professional residential design services delivered with expertise, innovation, and attention to detail that defines Premium Interior Architects.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Space planning and optimization",
        "Interior and exterior design",
        "Custom furniture design",
      ],
      color: "from-amber-600 to-orange-700",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-bistre via-bistre-dark to-bistre-light text-[#FBF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl md:text-7xl mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-bistre-light max-w-3xl mx-auto font-body">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-[#FBF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className={`bg-gradient-to-br ${service.color} p-12 rounded-2xl shadow-2xl text-white relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24" />
                    <div className="relative z-10">
                      <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-6 backdrop-blur-sm">
                        {service.icon}
                      </div>
                      <h2 className="font-heading text-4xl mb-4">{service.title}</h2>
                      <p className="text-lg text-white/90 font-body">{service.description}</p>
                    </div>
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h3 className="font-heading text-3xl text-bistre mb-6">What We Deliver</h3>
                  <ul className="space-y-4">
                    {service.deliverables.map((item, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: idx * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-start space-x-3"
                      >
                        <CheckCircle className="text-bistre-accent flex-shrink-0 mt-1" size={20} />
                        <span className="text-bistre-dark font-body text-lg">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-bistre-dark text-[#FBF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl mb-4">
              Our Process
            </h2>
            <p className="text-bistre-light text-lg max-w-2xl mx-auto font-body">
              A proven methodology for delivering exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "Understanding your vision, requirements, and site context",
              },
              {
                step: "02",
                title: "Design",
                description: "Creating innovative solutions tailored to your needs",
              },
              {
                step: "03",
                title: "Development",
                description: "Refining details and preparing comprehensive documentation",
              },
              {
                step: "04",
                title: "Delivery",
                description: "Overseeing execution to ensure quality and vision alignment",
              },
            ].map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-bistre p-8 rounded-lg hover:bg-bistre-light transition-colors h-full">
                  <div className="font-heading text-6xl text-bistre-accent/30 mb-4">{phase.step}</div>
                  <h3 className="font-heading text-2xl mb-3">{phase.title}</h3>
                  <p className="text-bistre-light font-body">{phase.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="text-bistre-accent" size={24} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-[#FBF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-bistre mb-4">
              Why Choose Premium Interior Architects
            </h2>
            <p className="text-bistre-light text-lg max-w-2xl mx-auto font-body">
              What sets us apart in the architectural landscape
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Contextual Sensitivity",
                description: "We design with deep respect for site, culture, and environment, creating spaces that feel naturally integrated.",
              },
              {
                title: "Timeless Design",
                description: "Our work transcends trends, focusing on enduring quality and relevance that stands the test of time.",
              },
              {
                title: "Client Partnership",
                description: "Your vision guides our process. We collaborate closely to ensure the final result exceeds expectations.",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg shadow-lg border border-bistre/10 hover:shadow-2xl transition-shadow"
              >
                <h3 className="font-heading text-2xl text-bistre mb-4">{feature.title}</h3>
                <p className="text-bistre-light font-body">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-bistre text-[#FBF8F3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl md:text-5xl mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl mb-8 text-bistre-light font-body">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-block bg-bistre-accent text-[#FBF8F3] px-8 py-4 rounded-full hover:bg-bistre-light transition-colors font-body text-lg"
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
