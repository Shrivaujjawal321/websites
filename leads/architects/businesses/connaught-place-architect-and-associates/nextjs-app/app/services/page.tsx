"use client";

import { motion } from "framer-motion";
import { Building2, Users, Award, Leaf, Home, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Services() {
  const services = [
    {
      icon: Building2,
      title: "Educational Spaces",
      description: "We design innovative learning environments that inspire creativity and foster growth. Our educational projects range from modern schools to state-of-the-art university campuses.",
      features: [
        "School and university buildings",
        "Libraries and learning centers",
        "Student accommodation",
        "Research facilities",
      ],
    },
    {
      icon: Users,
      title: "Healthcare Architecture",
      description: "Creating healing environments that prioritize patient well-being, operational efficiency, and staff comfort. Our healthcare designs blend functionality with compassionate care.",
      features: [
        "Hospitals and clinics",
        "Medical research centers",
        "Rehabilitation facilities",
        "Healthcare technology integration",
      ],
    },
    {
      icon: Award,
      title: "Hospitality Design",
      description: "Crafting memorable guest experiences through thoughtful design. We create hotels, resorts, and restaurants that blend luxury, comfort, and local character.",
      features: [
        "Hotels and resorts",
        "Restaurants and cafes",
        "Conference facilities",
        "Spa and wellness centers",
      ],
    },
    {
      icon: Home,
      title: "Residential Architecture",
      description: "Designing homes that reflect your lifestyle and aspirations. From luxury villas to sustainable housing communities, we create spaces that feel truly yours.",
      features: [
        "Luxury villas and estates",
        "Apartment complexes",
        "Sustainable housing",
        "Interior design services",
      ],
    },
    {
      icon: Briefcase,
      title: "Commercial Projects",
      description: "Building spaces that drive business success. Our commercial designs optimize workflow, enhance brand identity, and create productive environments.",
      features: [
        "Office buildings",
        "Retail spaces",
        "Mixed-use developments",
        "Corporate campuses",
      ],
    },
    {
      icon: Leaf,
      title: "Sustainable Design",
      description: "Leading the way in green architecture. We integrate sustainable practices into every project, from energy-efficient systems to eco-friendly materials.",
      features: [
        "LEED certification consulting",
        "Green building design",
        "Renewable energy integration",
        "Water conservation systems",
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] bg-gradient-to-br from-terracotta-600 to-clay-700">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl text-white"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Our Services</h1>
            <p className="text-xl md:text-2xl opacity-90">
              Comprehensive architectural solutions for every need
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="p-8 bg-gradient-to-br from-terracotta-50 to-clay-50 rounded-2xl border border-terracotta-200 hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-terracotta-600 text-white flex items-center justify-center flex-shrink-0">
                      <Icon size={32} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-terracotta-900 mb-2">
                        {service.title}
                      </h3>
                      <p className="text-clay-700 mb-4">{service.description}</p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center text-clay-700"
                      >
                        <span className="w-2 h-2 rounded-full bg-terracotta-600 mr-3"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-clay-100 to-terracotta-100">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-terracotta-900">
              Let's Discuss Your Project
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-clay-800">
              Ready to transform your vision into reality? Contact us for a consultation.
            </p>
            <Button size="lg" asChild>
              <Link href="/contact">Get In Touch</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
