"use client";

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Home, Palette, Award, CheckCircle2, ArrowRight } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
      title: "Healthcare Architecture",
      description:
        "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Neha Bhatia Design Consultancy.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Regulatory compliance and approvals",
      ],
    },
    {
      icon: Home,
      title: "Commercial Spaces",
      description:
        "Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Neha Bhatia Design Consultancy.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Space optimization strategies",
      ],
    },
    {
      icon: Palette,
      title: "Interior Architecture",
      description:
        "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Neha Bhatia Design Consultancy.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Material selection and sourcing",
      ],
    },
    {
      icon: Award,
      title: "Heritage Conservation",
      description:
        "Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Neha Bhatia Design Consultancy.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Historical research and documentation",
      ],
    },
  ];

  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-plum-100 via-plum-50 to-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 font-vidaloka text-plum-950">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-plum-700 max-w-3xl mx-auto font-rubik">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-plum-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="bg-plum-700 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-plum-800 transition-colors">
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-3xl font-bold mb-4 font-vidaloka text-plum-950">
                  {service.title}
                </h3>

                <p className="text-plum-800 mb-6 font-rubik leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-3">
                  <h4 className="text-lg font-bold font-vidaloka text-plum-900 mb-3">
                    What We Deliver
                  </h4>
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-plum-700 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-plum-800 font-rubik">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-plum-50">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 font-vidaloka text-plum-950">
            Our Process
          </h2>
          <p className="text-center text-plum-700 mb-16 max-w-2xl mx-auto font-rubik text-lg">
            A proven methodology that ensures exceptional results
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "Understanding your vision, requirements, and project goals",
              },
              {
                step: "02",
                title: "Design",
                description: "Creating innovative concepts and detailed design solutions",
              },
              {
                step: "03",
                title: "Development",
                description: "Refining designs and preparing comprehensive documentation",
              },
              {
                step: "04",
                title: "Delivery",
                description: "Project supervision and successful implementation",
              },
            ].map((phase, index) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-6xl font-bold text-plum-200 mb-4 font-vidaloka">
                  {phase.step}
                </div>
                <h3 className="text-2xl font-bold mb-3 font-vidaloka text-plum-950">
                  {phase.title}
                </h3>
                <p className="text-plum-700 font-rubik">{phase.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-plum-900 to-berry-900 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-vidaloka">
              Start Your Project Today
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-plum-100 font-rubik">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="bg-white text-plum-900 px-8 py-4 rounded-lg hover:bg-plum-100 transition-all font-rubik font-medium text-lg shadow-lg hover:shadow-xl inline-flex items-center group"
            >
              Contact Us
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
