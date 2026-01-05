"use client";

import { motion } from "framer-motion";
import { Award, Users, Calendar, Target } from "lucide-react";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function About() {
  const credentials = [
    { icon: Award, label: "Completed Projects", value: "74+" },
    { icon: Users, label: "Team Members", value: "5" },
    { icon: Calendar, label: "Years of Experience", value: "18" },
    { icon: Target, label: "Client Satisfaction", value: "95%" },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <BackgroundPaths>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 py-32 text-center"
        >
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-cordovan-600 mb-6">
            About Us
          </h1>
          <p className="font-body text-xl md:text-2xl text-burgundy-800 max-w-3xl mx-auto">
            Innovative solutions for modern living challenges
          </p>
        </motion.div>
      </BackgroundPaths>

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-cordovan-600 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 font-body text-lg text-burgundy-800">
                <p>
                  Vikram Khanna Architecture Studio was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Paschim Vihar, we have spent 18 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach combines traditional architectural principles with modern innovation, creating spaces that are both timeless and contemporary. We believe that great architecture should not only be aesthetically pleasing but also functional, sustainable, and deeply connected to the needs of those who inhabit it.
                </p>
                <p className="text-cordovan-700 font-semibold">
                  Innovative solutions for modern living challenges
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-cordovan-200 to-burgundy-200 rounded-2xl shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-cordovan-900/20 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-gradient-to-br from-wine-600 to-burgundy-700 rounded-2xl -z-10 opacity-20" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-24 bg-gradient-to-br from-burgundy-50 via-white to-cordovan-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-cordovan-600 mb-4">
              Our Credentials
            </h2>
            <p className="font-body text-lg text-burgundy-800 max-w-2xl mx-auto">
              Excellence backed by experience and dedication
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {credentials.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg text-center border border-cordovan-100 hover:border-cordovan-300 transition-all hover:shadow-xl"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-cordovan-600 to-burgundy-700 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-white" size={32} />
                </div>
                <div className="font-heading text-3xl font-bold text-cordovan-600 mb-2">
                  {item.value}
                </div>
                <div className="font-body text-burgundy-700">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gradient-to-br from-cordovan-600 via-burgundy-800 to-wine-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Our Values
            </h2>
            <p className="font-body text-lg text-burgundy-100 max-w-2xl mx-auto">
              The principles that guide every project we undertake
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Innovation",
                description: "Pushing boundaries with creative solutions while respecting architectural heritage",
              },
              {
                title: "Excellence",
                description: "Commitment to the highest standards in every aspect of design and execution",
              },
              {
                title: "Sustainability",
                description: "Creating environmentally responsible designs for a better tomorrow",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20"
              >
                <h3 className="font-heading text-2xl font-bold mb-4">
                  {value.title}
                </h3>
                <p className="font-body text-burgundy-100">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-cordovan-600 mb-6">
              Let's Work Together
            </h2>
            <p className="font-body text-xl text-burgundy-800 mb-8">
              Ready to transform your vision into reality? Get in touch with our team today.
            </p>
            <Button asChild size="lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
