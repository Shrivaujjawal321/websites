"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Building, Hotel, Landmark, Home } from "lucide-react";

const services = [
  {
    icon: Building,
    title: "Healthcare Architecture",
    description: "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail. We design medical facilities that prioritize patient care, operational efficiency, and healing environments.",
    features: ["Hospital Design", "Clinic Planning", "Medical Centers", "Research Facilities"]
  },
  {
    icon: Hotel,
    title: "Hospitality Design",
    description: "Professional hospitality design services delivered with expertise, innovation, and attention to detail. Creating memorable spaces that enhance guest experiences and operational success.",
    features: ["Hotel Design", "Restaurant Concepts", "Resort Planning", "Event Venues"]
  },
  {
    icon: Landmark,
    title: "Heritage Conservation",
    description: "Professional heritage conservation services delivered with expertise, innovation, and attention to detail. Preserving architectural legacy while adapting structures for modern use.",
    features: ["Restoration", "Adaptive Reuse", "Historical Research", "Conservation Planning"]
  },
  {
    icon: Home,
    title: "Residential Design",
    description: "Professional residential design services delivered with expertise, innovation, and attention to detail. Crafting homes that reflect your lifestyle and aspirations.",
    features: ["Custom Homes", "Villa Design", "Apartment Planning", "Interior Architecture"]
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="pt-16">
        {/* Hero */}
        <section className="bg-gradient-to-br from-sapphire-700 to-sapphire-900 text-white py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-lora text-5xl md:text-6xl font-bold mb-6">
                Our Services
              </h1>
              <p className="text-xl text-sapphire-100 max-w-2xl mx-auto">
                Comprehensive architectural solutions tailored to your needs
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 px-4 bg-white">
          <div className="max-w-7xl mx-auto space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
              >
                <div className="flex-1">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-sapphire-100 rounded-full mb-6">
                    <service.icon className="w-8 h-8 text-sapphire-600" />
                  </div>
                  <h2 className="font-lora text-3xl font-bold text-sapphire-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-gray-700 text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-sapphire-600 rounded-full" />
                        <span className="text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex-1 bg-sapphire-50 rounded-2xl h-80 flex items-center justify-center">
                  <service.icon className="w-32 h-32 text-sapphire-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 bg-sapphire-50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-lora text-4xl font-bold text-sapphire-900 mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-gray-700 text-lg mb-8">
              Let's discuss how our services can bring your vision to life
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-3 bg-sapphire-600 text-white rounded-lg font-semibold hover:bg-sapphire-700 transition-colors shadow-lg"
            >
              Contact Us
            </a>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
