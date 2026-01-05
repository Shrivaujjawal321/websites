"use client";

import { BackgroundPaths } from "@/components/ui/background-paths";
import { Button } from "@/components/ui/button";
import { Building2, Users, Award, Leaf } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  const services = [
    {
      title: "Landscape Architecture",
      description:
        "Design outdoor spaces that harmonize with architecture and enhance the natural environment.",
      icon: Leaf,
    },
    {
      title: "Commercial Spaces",
      description:
        "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
      icon: Building2,
    },
    {
      title: "Hospitality Design",
      description:
        "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      icon: Users,
    },
  ];

  const stats = [
    { value: "9+", label: "Years Experience" },
    { value: "113+", label: "Projects Completed" },
    { value: "13", label: "Team Members" },
    { value: "2", label: "Awards Won" },
  ];

  return (
    <>
      {/* Hero Section with Background Paths */}
      <BackgroundPaths
        title="Architecture Beyond Imagination"
        subtitle="With 9 years of architectural excellence in Noida Sector 18, Deepa Menon Space Designers transforms visions into iconic structures."
        ctaText="Start Your Project"
        ctaLink="/contact"
      />

      {/* Stats Section */}
      <section className="py-20 bg-moss-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-bitter text-4xl md:text-5xl font-bold text-moss-700 mb-2">
                  {stat.value}
                </div>
                <div className="font-karla text-moss-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-bitter text-4xl md:text-5xl font-bold text-moss-800 mb-4">
              What We Do
            </h2>
            <p className="font-karla text-xl text-moss-600 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-moss/10"
              >
                <div className="bg-moss-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="text-moss-700" size={32} />
                </div>
                <h3 className="font-bitter text-2xl font-bold text-moss-800 mb-4">
                  {service.title}
                </h3>
                <p className="font-karla text-moss-600 mb-6">{service.description}</p>
                <Link
                  href="/services"
                  className="font-karla text-moss-700 hover:text-moss-900 font-semibold inline-flex items-center group"
                >
                  Learn More
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button className="bg-moss hover:bg-moss-700 text-cream font-karla text-lg px-8 py-6">
                Explore All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-moss-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-bitter text-4xl md:text-5xl font-bold text-moss-800 mb-4">
              Why Deepa Menon Space Designers?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "9+ Years Experience",
                description:
                  "Proven track record with 113+ successful projects across Noida Sector 18 and beyond.",
              },
              {
                title: "Award-Winning Design",
                description:
                  "Recognized with 2 industry awards for design excellence and innovation.",
              },
              {
                title: "Expert Team",
                description:
                  "13 dedicated professionals including 3 licensed architects working on your project.",
              },
              {
                title: "Client-Centric Approach",
                description:
                  "Sustainable design that respects environment and culture.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start"
              >
                <div className="bg-moss-700 text-cream w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 mr-4">
                  ✓
                </div>
                <div>
                  <h3 className="font-bitter text-xl font-bold text-moss-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="font-karla text-moss-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-earth-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <Award className="text-earth-600 mx-auto mb-6" size={48} />
            <blockquote className="font-karla text-xl md:text-2xl text-moss-700 mb-8 italic">
              "Working with Deepa Menon Space Designers was an exceptional experience. Their
              attention to detail and understanding of our vision resulted in a space that
              exceeded our expectations."
            </blockquote>
            <div className="font-bitter text-moss-800 font-semibold">
              Satisfied Client
            </div>
            <div className="font-karla text-moss-600">
              Residential Project, Noida Sector 18
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-moss-700 text-cream">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-bitter text-4xl md:text-5xl font-bold mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="font-karla text-xl text-cream/90 mb-8 max-w-2xl mx-auto">
              Let's discuss your vision and bring it to life with exceptional architecture.
            </p>
            <Link href="/contact">
              <Button className="bg-cream hover:bg-cream/90 text-moss-800 font-karla text-lg px-8 py-6">
                Schedule a Consultation
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
