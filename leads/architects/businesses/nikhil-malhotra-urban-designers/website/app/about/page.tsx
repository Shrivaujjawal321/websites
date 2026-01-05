"use client";

import { motion } from "framer-motion";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { Award, Users, Building2, Target, Heart, Lightbulb } from "lucide-react";

export default function About() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary/10 to-primary/5">
        <AnimatedGrid className="absolute inset-0" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 font-heading">
              About <span className="text-primary">Us</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600">
              Creating spaces that blend functionality with aesthetic appeal
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Nikhil Malhotra Urban Designers was founded with a singular
                  vision: to create architecture that transcends the ordinary and
                  enriches lives. Based in Green Park, Delhi NCR, we have spent 15
                  years transforming this vision into reality through thoughtful
                  design and meticulous execution.
                </p>
                <p>
                  Our journey began with a commitment to excellence and innovation
                  in architectural design. Over the years, we've had the privilege
                  of working on diverse projects, from hospitality design to
                  heritage conservation, each one a testament to our dedication to
                  quality and craftsmanship.
                </p>
                <p>
                  Today, with a portfolio of over 89 completed projects and a team
                  of 3 dedicated professionals, we continue to push the boundaries
                  of architectural design, creating spaces that inspire and endure.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-primary/40 rounded-lg flex items-center justify-center">
                <Building2 className="w-32 h-32 text-primary opacity-50" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-primary/30 rounded-lg -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
              Our Values
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Target,
                title: "Excellence",
                description:
                  "We strive for perfection in every project, ensuring the highest standards of quality and craftsmanship.",
              },
              {
                icon: Lightbulb,
                title: "Innovation",
                description:
                  "We embrace cutting-edge design techniques and technologies to create spaces that are both timeless and contemporary.",
              },
              {
                icon: Heart,
                title: "Integrity",
                description:
                  "Honesty and transparency are at the core of our relationships with clients, partners, and team members.",
              },
              {
                icon: Users,
                title: "Collaboration",
                description:
                  "We believe in the power of teamwork and work closely with clients to bring their vision to life.",
              },
              {
                icon: Award,
                title: "Sustainability",
                description:
                  "We are committed to environmentally responsible design that minimizes impact and maximizes efficiency.",
              },
              {
                icon: Building2,
                title: "Client-Centric",
                description:
                  "Your satisfaction is our priority. We listen, understand, and deliver solutions tailored to your needs.",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-primary/10"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 font-heading">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Credentials */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
              Our Credentials
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              A track record of excellence and achievement
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                value: "89+",
                label: "Completed Projects",
                description: "Successfully delivered across various sectors",
              },
              {
                value: "3",
                label: "Professional Team Members",
                description: "Dedicated experts in their fields",
              },
              {
                value: "15",
                label: "Years of Experience",
                description: "Proven track record of excellence",
              },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center bg-gradient-to-br from-primary/5 to-primary/10 p-8 rounded-lg border border-primary/20"
              >
                <div className="text-5xl md:text-6xl font-bold text-primary mb-2 font-heading">
                  {stat.value}
                </div>
                <div className="text-xl font-bold mb-2 font-heading">
                  {stat.label}
                </div>
                <p className="text-gray-600 text-sm">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
                Our Location
              </h2>
              <p className="text-gray-600 text-lg">
                Based in the heart of Green Park, Delhi NCR
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-12 rounded-lg shadow-lg text-center"
            >
              <div className="space-y-4">
                <h3 className="text-2xl font-bold font-heading">
                  Nikhil Malhotra Urban Designers
                </h3>
                <p className="text-gray-600">
                  Green Park, Delhi NCR, India
                </p>
                <div className="pt-6 space-y-2">
                  <p className="text-gray-600">
                    <strong>Phone:</strong> +91-11-95985986, +91-8883206681
                  </p>
                  <p className="text-gray-600">
                    <strong>Email:</strong> contact@nikhilmalhotrau@rediffmail.com
                  </p>
                  <p className="text-gray-600">
                    <strong>Hours:</strong> Mon-Fri: 10AM - 6PM | Sat: 10AM - 2PM
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
