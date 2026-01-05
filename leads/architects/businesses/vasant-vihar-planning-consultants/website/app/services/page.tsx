"use client";

import { motion } from "framer-motion";
import { Building2, Users, TreeDeciduous, CheckCircle } from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Hospitality Design",
    icon: Building2,
    description: "Create memorable hospitality experiences through architecture that delights guests and drives business.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support",
    ],
  },
  {
    title: "Educational Spaces",
    icon: Users,
    description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support",
    ],
  },
  {
    title: "Landscape Architecture",
    icon: TreeDeciduous,
    description: "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-4xl mx-auto">
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-zaffre-700 mb-6">Our Services</h1>
            <p className="font-body text-xl text-gray-600">From concept to completion, we deliver excellence at every stage</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <service.icon className="w-16 h-16 text-zaffre-600 mb-6" />
                  <h2 className="font-heading text-4xl font-bold text-zaffre-700 mb-4">{service.title}</h2>
                  <p className="font-body text-lg text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  <Link
                    href="/contact"
                    className="inline-block px-8 py-3 bg-zaffre-600 text-white rounded-full font-body font-semibold hover:bg-zaffre-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Discuss Your Project
                  </Link>
                </div>
                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl shadow-lg">
                    <h3 className="font-heading text-2xl font-bold text-zaffre-700 mb-6">What We Deliver</h3>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-zaffre-600 mr-3 flex-shrink-0 mt-0.5" />
                          <span className="font-body text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-zaffre-700 to-zaffre-600 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center max-w-5xl mx-auto">
            {[
              { value: "36+", label: "Total Projects" },
              { value: "14", label: "Residential" },
              { value: "10", label: "Commercial" },
              { value: "7", label: "Institutional" },
            ].map((stat, index) => (
              <motion.div key={index} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <div className="font-heading text-5xl font-bold mb-2">{stat.value}</div>
                <div className="font-body text-lg text-white/90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl mx-auto">
          <h2 className="font-heading text-4xl font-bold text-zaffre-700 mb-6">Ready to Begin?</h2>
          <p className="font-body text-xl text-gray-600 mb-8">Tell us about your project and let's explore how we can help bring your vision to life.</p>
          <Link href="/contact" className="inline-block px-10 py-4 bg-zaffre-600 text-white rounded-full font-body font-semibold text-lg hover:bg-zaffre-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1">
            Get a Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
