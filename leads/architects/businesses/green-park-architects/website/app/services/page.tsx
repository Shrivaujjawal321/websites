"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Building2,
  HeartPulse,
  MapPin,
  Hotel,
  Home,
  CheckCircle,
  ArrowRight
} from "lucide-react";

export default function Services() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-coral to-peach text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Comprehensive architectural solutions across multiple specializations
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-24 bg-gradient-to-br from-peach-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-dark-900 mb-4">
              Our Design Process
            </h2>
            <p className="text-lg text-dark-700 max-w-2xl mx-auto">
              A structured approach to bringing your vision to life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {process.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white p-6 rounded-2xl shadow-lg">
                  <div className="w-12 h-12 bg-coral text-white rounded-full flex items-center justify-center font-bold text-xl mb-4">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-dark-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-dark-700">
                    {step.description}
                  </p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="text-coral" size={24} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-dark-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Why Choose Our Services
              </h2>
              <p className="text-xl text-white/80">
                What sets Green Park Architects apart
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-3"
                >
                  <CheckCircle className="text-coral flex-shrink-0 mt-1" size={24} />
                  <p className="text-white/80">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-peach-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-dark-900 mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-dark-700 mb-8">
              Let's discuss how we can bring your architectural vision to life
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-coral text-white px-8 py-4 rounded-full font-semibold hover:bg-coral/90 transition-all hover:shadow-lg inline-flex items-center justify-center gap-2"
              >
                Schedule Consultation
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/portfolio"
                className="bg-white border-2 border-coral text-coral px-8 py-4 rounded-full font-semibold hover:bg-coral hover:text-white transition-all"
              >
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

function ServiceCard({ service, index }: { service: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className={`grid md:grid-cols-2 gap-12 items-center ${
        index % 2 === 1 ? "md:flex-row-reverse" : ""
      }`}
    >
      <div className={index % 2 === 1 ? "md:order-2" : ""}>
        <div className="w-16 h-16 bg-gradient-to-br from-coral to-peach rounded-2xl flex items-center justify-center mb-6">
          <service.icon className="text-white" size={32} />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">
          {service.title}
        </h2>
        <p className="text-lg text-dark-700 mb-6 leading-relaxed">
          {service.description}
        </p>
        <div className="space-y-3">
          {service.features.map((feature: string) => (
            <div key={feature} className="flex gap-3">
              <CheckCircle className="text-coral flex-shrink-0 mt-1" size={20} />
              <span className="text-dark-700">{feature}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={index % 2 === 1 ? "md:order-1" : ""}>
        <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    </motion.div>
  );
}

const services = [
  {
    icon: HeartPulse,
    title: "Healthcare Architecture",
    description:
      "Specialized design solutions for healthcare facilities that prioritize patient care, operational efficiency, and healing environments. Our healthcare projects combine medical expertise with architectural excellence.",
    features: [
      "Hospitals and medical centers",
      "Diagnostic and treatment facilities",
      "Rehabilitation centers",
      "Patient-centric design approach",
      "Compliance with healthcare regulations",
      "Sustainable and hygienic environments",
    ],
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
  },
  {
    icon: MapPin,
    title: "Urban Planning",
    description:
      "Comprehensive urban design solutions that create sustainable, livable, and vibrant communities. We focus on smart city integration, public spaces, and infrastructure development.",
    features: [
      "Master planning and site analysis",
      "Mixed-use development",
      "Public space design",
      "Sustainable urban solutions",
      "Traffic and transportation planning",
      "Community-focused designs",
    ],
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80",
  },
  {
    icon: Hotel,
    title: "Hospitality Design",
    description:
      "Creating exceptional hospitality spaces that blend luxury, comfort, and functionality. From boutique hotels to resorts, we design experiences that guests remember.",
    features: [
      "Hotels and resorts",
      "Restaurants and cafes",
      "Spa and wellness centers",
      "Luxury and boutique properties",
      "Brand identity integration",
      "Guest experience optimization",
    ],
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
  },
  {
    icon: Home,
    title: "Residential Design",
    description:
      "Custom residential projects that reflect your unique lifestyle and aspirations. We create homes that are not just beautiful, but also functional and sustainable.",
    features: [
      "Luxury villas and estates",
      "Modern family homes",
      "Apartment complexes",
      "Renovation and remodeling",
      "Interior design integration",
      "Smart home technology",
    ],
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
];

const process = [
  {
    title: "Consultation",
    description:
      "We begin with understanding your vision, requirements, budget, and timeline through detailed discussions.",
  },
  {
    title: "Concept Design",
    description:
      "Our team develops initial concepts and design proposals that align with your goals and site context.",
  },
  {
    title: "Development",
    description:
      "We refine the design through detailed drawings, 3D visualizations, and technical specifications.",
  },
  {
    title: "Execution",
    description:
      "Project management and on-site supervision ensure quality delivery within agreed timelines.",
  },
];

const benefits = [
  "25+ years of proven expertise across multiple sectors",
  "Award-winning design team with national recognition",
  "Client satisfaction rate of 95% or higher",
  "Comprehensive project management from concept to completion",
  "Sustainable and eco-friendly design practices",
  "Transparent communication and honest timelines",
  "Competitive pricing without compromising quality",
  "Post-project support and maintenance guidance",
];
