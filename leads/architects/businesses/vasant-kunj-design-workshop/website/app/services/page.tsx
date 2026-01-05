"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Building2,
  Hotel,
  Palette,
  Cube,
  CheckCircle,
  ArrowRight
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Healthcare Architecture",
    description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Vasant Kunj Design Workshop.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Regulatory compliance management",
      "Sustainable design integration",
      "Patient-centered space planning",
    ],
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
  },
  {
    icon: Hotel,
    title: "Hospitality Design",
    description: "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Vasant Kunj Design Workshop.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Brand identity integration",
      "Guest experience optimization",
      "Functional layout planning",
    ],
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
  },
  {
    icon: Palette,
    title: "Industrial Chic Interiors",
    description: "Signature industrial chic interior design that combines raw materials, clean lines, and functional beauty to create stunning spaces.",
    features: [
      "Material selection and sourcing",
      "Custom furniture design",
      "Lighting design strategies",
      "Color palette development",
      "Texture and finish coordination",
      "Art and accessory curation",
    ],
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&h=600&fit=crop",
  },
  {
    icon: Cube,
    title: "3D Visualization",
    description: "Photorealistic 3D renderings and walkthroughs that bring your architectural vision to life before construction begins.",
    features: [
      "Photorealistic renderings",
      "Virtual reality walkthroughs",
      "Animation and flythrough",
      "Material and lighting studies",
      "Multiple design iterations",
      "Client presentation packages",
    ],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
            Our Services
          </h1>
          <p className="font-body text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto">
            Comprehensive architectural services tailored to meet your unique requirements
          </p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-6 space-y-24">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
              index % 2 === 1 ? "lg:grid-flow-dense" : ""
            }`}
          >
            <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
              <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl group">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-celadon-900/70 to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <service.icon className="w-12 h-12 text-white" />
                </div>
              </div>
            </div>

            <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h2>
                <p className="font-body text-lg text-gray-600 mb-8 leading-relaxed">
                  {service.description}
                </p>

                <h3 className="font-heading text-xl font-bold text-gray-900 mb-4">
                  What We Deliver
                </h3>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-celadon-600 flex-shrink-0 mt-0.5" />
                      <span className="font-body text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Process Section */}
      <section className="mt-32 bg-celadon-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16"
          >
            Our Process
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "We listen to your vision, understand your needs, and analyze the project requirements.",
              },
              {
                step: "02",
                title: "Design",
                description: "Our team creates innovative design solutions that align with your goals and budget.",
              },
              {
                step: "03",
                title: "Development",
                description: "We refine the design through iterations and develop comprehensive documentation.",
              },
              {
                step: "04",
                title: "Delivery",
                description: "We coordinate execution and ensure the project is completed to perfection.",
              },
            ].map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="font-heading text-5xl font-bold text-celadon-200 mb-4">
                  {phase.step}
                </div>
                <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">
                  {phase.title}
                </h3>
                <p className="font-body text-gray-600 leading-relaxed">
                  {phase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mt-20 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-celadon-600 to-celadon-700 rounded-2xl p-12 text-white shadow-2xl"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Start Your Project Today
          </h2>
          <p className="font-body text-xl mb-8 text-celadon-50">
            Contact us to discuss your requirements and get a free consultation.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-celadon-700 hover:bg-celadon-50 rounded-lg font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Contact Us
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
