"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Building2,
  TreePine,
  GraduationCap,
  Leaf,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Interior Architecture",
    description: "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Priya Kapoor Design Consultancy.",
    features: [
      "Space planning and optimization",
      "Custom furniture and fixture design",
      "Material selection and sourcing",
      "Lighting design and integration",
      "3D visualization and renderings",
      "Project coordination and supervision"
    ],
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80",
  },
  {
    icon: TreePine,
    title: "Landscape Architecture",
    description: "Creating harmonious outdoor spaces that blend natural beauty with functional design excellence, enhancing the relationship between built and natural environments.",
    features: [
      "Site analysis and planning",
      "Garden and courtyard design",
      "Sustainable landscape solutions",
      "Hardscape and softscape integration",
      "Water feature design",
      "Maintenance planning"
    ],
    image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=80",
  },
  {
    icon: GraduationCap,
    title: "Educational Spaces",
    description: "Designing inspiring learning environments that foster creativity, collaboration, and academic excellence for students of all ages.",
    features: [
      "Classroom and laboratory design",
      "Library and resource center planning",
      "Flexible learning space solutions",
      "Technology integration",
      "Safety and accessibility compliance",
      "Sustainable campus development"
    ],
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
  },
  {
    icon: Leaf,
    title: "Sustainable Architecture",
    description: "Eco-friendly architectural solutions that minimize environmental impact while maximizing aesthetics, efficiency, and long-term value.",
    features: [
      "Green building certification support",
      "Energy-efficient design strategies",
      "Renewable energy integration",
      "Water conservation systems",
      "Sustainable material selection",
      "Carbon footprint reduction"
    ],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
];

const process = [
  {
    step: "01",
    title: "Consultation",
    description: "Initial meeting to understand your vision, requirements, and project goals.",
  },
  {
    step: "02",
    title: "Concept Design",
    description: "Development of creative concepts and preliminary design solutions.",
  },
  {
    step: "03",
    title: "Design Development",
    description: "Detailed design refinement with technical specifications and 3D visualizations.",
  },
  {
    step: "04",
    title: "Documentation",
    description: "Comprehensive construction documents and project specifications.",
  },
  {
    step: "05",
    title: "Implementation",
    description: "Project coordination, supervision, and quality assurance throughout construction.",
  },
];

export default function Services() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-rifle-dark via-rifle to-rifle-light text-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="mb-6">Our Services</h1>
            <p className="text-xl md:text-2xl text-stone-200 max-w-3xl mx-auto">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-16 h-16 bg-rifle-light/10 rounded-lg flex items-center justify-center mb-6">
                    <service.icon size={32} className="text-rifle" />
                  </div>
                  <h2 className="text-rifle-dark mb-4">{service.title}</h2>
                  <p className="text-rifle-light text-lg mb-6">
                    {service.description}
                  </p>
                  <div className="space-y-3">
                    <h3 className="text-xl font-heading text-rifle-dark mb-4">
                      What We Deliver
                    </h3>
                    <ul className="space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckCircle2 size={20} className="text-rifle mt-1 flex-shrink-0" />
                          <span className="text-rifle-light">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-rifle-dark/30 to-transparent" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-rifle-dark mb-4">Our Process</h2>
            <p className="text-lg text-rifle-light max-w-2xl mx-auto">
              A streamlined approach to bringing your architectural vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-center">
                  <div className="w-20 h-20 bg-rifle text-stone-50 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-heading">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-heading text-rifle-dark mb-3">
                    {item.title}
                  </h3>
                  <p className="text-rifle-light text-sm">
                    {item.description}
                  </p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-full h-0.5 bg-rifle-light/30" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-rifle-dark text-stone-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6">Start Your Project Today</h2>
            <p className="text-xl text-stone-200 mb-8 max-w-2xl mx-auto">
              Contact us to discuss your requirements and get a free consultation.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-rifle-light text-stone-50 rounded-md font-medium hover:bg-rifle transition-colors text-lg flex items-center gap-2 mx-auto"
              >
                Contact Us
                <ArrowRight size={20} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
