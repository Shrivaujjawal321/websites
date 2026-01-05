"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Leaf, Heart, Home, Building2, Palette, Users, CheckCircle, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Leaf,
    title: "Sustainable Architecture",
    description:
      "Eco-friendly architectural solutions that harmonize with nature and reduce environmental impact through innovative green building practices.",
    features: [
      "LEED Certification Support",
      "Energy-efficient Design",
      "Renewable Material Selection",
      "Green Building Technologies",
      "Carbon Footprint Reduction",
    ],
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&q=80",
  },
  {
    icon: Heart,
    title: "Healthcare Architecture",
    description:
      "Specialized healthcare facilities designed for optimal patient comfort, operational efficiency, and healing environments.",
    features: [
      "Patient-Centric Design",
      "Medical Equipment Planning",
      "Infection Control Integration",
      "Accessibility Compliance",
      "Healing Environment Design",
    ],
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
  },
  {
    icon: Home,
    title: "Residential Design",
    description:
      "Custom home designs that reflect your lifestyle, combining comfort, functionality, and aesthetic excellence.",
    features: [
      "Custom Floor Plans",
      "Interior Space Optimization",
      "Landscape Integration",
      "Smart Home Integration",
      "Energy-Efficient Systems",
    ],
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    icon: Building2,
    title: "Commercial Projects",
    description:
      "Innovative commercial spaces that enhance productivity, brand identity, and customer experience.",
    features: [
      "Office Space Planning",
      "Retail Design",
      "Mixed-Use Developments",
      "Brand Identity Integration",
      "Flexible Workspace Design",
    ],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
  {
    icon: Palette,
    title: "Interior Design",
    description:
      "Comprehensive interior design services that transform spaces with style, functionality, and attention to detail.",
    features: [
      "Space Planning",
      "Material & Finish Selection",
      "Furniture Design",
      "Lighting Design",
      "Color Consultation",
    ],
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80",
  },
  {
    icon: Users,
    title: "Urban Planning",
    description:
      "Strategic urban planning solutions that create sustainable, livable communities for the future.",
    features: [
      "Master Planning",
      "Community Development",
      "Infrastructure Planning",
      "Zoning Analysis",
      "Environmental Assessment",
    ],
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80",
  },
];

const process = [
  {
    step: "01",
    title: "Consultation",
    description: "We begin with understanding your vision, requirements, and project goals.",
  },
  {
    step: "02",
    title: "Concept Design",
    description: "Our team develops initial design concepts and presents creative solutions.",
  },
  {
    step: "03",
    title: "Development",
    description: "We refine the design with detailed drawings, specifications, and 3D visualizations.",
  },
  {
    step: "04",
    title: "Execution",
    description: "We oversee construction, ensuring quality and adherence to design standards.",
  },
];

export default function Services() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-teal-dark to-teal text-white py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold font-spectral mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-teal-light font-assistant">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-teal/10 rounded-full mb-6">
                    <service.icon className="text-teal" size={32} />
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold text-teal-dark font-spectral mb-6">
                    {service.title}
                  </h2>
                  <p className="text-lg text-gray-600 font-assistant mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <CheckCircle className="text-teal flex-shrink-0 mt-1" size={20} />
                        <span className="text-gray-700 font-assistant">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center text-teal hover:text-teal-dark font-assistant font-semibold text-lg transition-colors"
                  >
                    Get Started
                    <ArrowRight className="ml-2" size={20} />
                  </Link>
                </div>
                <div className={`relative h-[500px] rounded-2xl overflow-hidden shadow-2xl ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-teal-dark font-spectral mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-assistant">
              A proven approach to delivering exceptional architectural projects
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white p-8 rounded-2xl shadow-lg h-full">
                  <div className="text-6xl font-bold text-teal/20 font-spectral mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-bold text-teal-dark font-spectral mb-4">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 font-assistant">{item.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="text-teal/30" size={32} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-teal to-teal-dark text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-spectral mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-xl text-teal-light max-w-2xl mx-auto mb-8 font-assistant">
              Let's discuss your project and explore how we can bring your vision to life
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-teal-dark hover:bg-teal-light px-8 py-4 rounded-full font-assistant font-semibold transition-all duration-300 hover:shadow-xl inline-flex items-center justify-center"
              >
                Schedule Consultation
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link
                href="/portfolio"
                className="border-2 border-white hover:bg-white hover:text-teal-dark px-8 py-4 rounded-full font-assistant font-semibold transition-all duration-300 inline-flex items-center justify-center"
              >
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
