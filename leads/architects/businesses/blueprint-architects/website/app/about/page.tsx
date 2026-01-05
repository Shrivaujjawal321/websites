"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { CheckCircle2, Users, Award, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const credentials = [
    {
      icon: <Award className="text-cobalt-500" size={32} />,
      value: "57+",
      label: "Completed Projects",
    },
    {
      icon: <Users className="text-cobalt-500" size={32} />,
      value: "13",
      label: "Professional Team Members",
    },
    {
      icon: <Calendar className="text-cobalt-500" size={32} />,
      value: "18",
      label: "Years of Experience",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-navy-50 to-cobalt-50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-navy-900 mb-6">
              About Blueprint Architects
            </h1>
            <p className="font-sans text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Creating architecture that transcends the ordinary and enriches
              lives through thoughtful design and meticulous execution
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-4xl font-bold text-navy-900 mb-6">
                Our Story
              </h2>
              <p className="font-sans text-lg text-gray-700 mb-6 leading-relaxed">
                Blueprint Architects was founded with a singular vision: to
                create architecture that transcends the ordinary and enriches
                lives. Based in Dwarka, we have spent 18 years transforming this
                vision into reality through thoughtful design and meticulous
                execution.
              </p>
              <p className="font-sans text-lg text-gray-700 mb-8 leading-relaxed">
                Sustainable design that respects environment and culture is at
                the core of everything we do. We believe that great architecture
                should not only be beautiful but also responsible and sustainable.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="text-cobalt-500 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-sans font-semibold text-lg text-navy-900 mb-1">
                      Innovation-Driven Design
                    </h3>
                    <p className="font-sans text-base text-gray-600">
                      We push boundaries while respecting timeless principles of
                      architecture
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="text-cobalt-500 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-sans font-semibold text-lg text-navy-900 mb-1">
                      Client-Centric Approach
                    </h3>
                    <p className="font-sans text-base text-gray-600">
                      Your vision is our blueprint for creating exceptional spaces
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="text-cobalt-500 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-sans font-semibold text-lg text-navy-900 mb-1">
                      Sustainable Excellence
                    </h3>
                    <p className="font-sans text-base text-gray-600">
                      Environmental responsibility integrated into every project
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/images/about-hero.png"
                alt="About Blueprint Architects"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-gradient-to-br from-navy-900 via-navy-800 to-cobalt-900 text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Our Credentials
            </h2>
            <p className="font-sans text-xl text-gray-300 max-w-2xl mx-auto">
              Numbers that reflect our commitment to architectural excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {credentials.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-xl text-center border border-white/20 hover:bg-white/20 transition-colors duration-300"
              >
                <div className="flex justify-center mb-4">{item.icon}</div>
                <div className="font-serif text-5xl font-bold mb-2">
                  {item.value}
                </div>
                <div className="font-sans text-lg text-gray-300">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy-900 mb-4">
              Our Values
            </h2>
            <p className="font-sans text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide our work and define our relationships
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Integrity",
                description: "Honest and transparent in all our dealings",
              },
              {
                title: "Excellence",
                description: "Striving for the highest quality in every project",
              },
              {
                title: "Innovation",
                description: "Embracing new ideas and creative solutions",
              },
              {
                title: "Sustainability",
                description: "Committed to environmental responsibility",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-navy-50 to-cobalt-50 p-6 rounded-xl border border-navy-200"
              >
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-3">
                  {value.title}
                </h3>
                <p className="font-sans text-base text-gray-700">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-navy-50 to-cobalt-50">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy-900 mb-6">
              Let's Build Something Amazing Together
            </h2>
            <p className="font-sans text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
              Ready to bring your architectural vision to life? Get in touch with
              our team today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-cobalt-500 hover:bg-cobalt-600 text-white font-semibold px-8 py-6 text-lg"
                >
                  Contact Us
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-navy-700 text-navy-700 hover:bg-navy-700 hover:text-white font-semibold px-8 py-6 text-lg"
                >
                  View Our Work
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
