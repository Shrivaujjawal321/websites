"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Building2, Users, Award } from 'lucide-react';

export default function About() {
  const credentials = [
    { icon: Building2, value: '43+', label: 'Completed Projects' },
    { icon: Users, value: '7', label: 'Professional Team Members' },
    { icon: Award, value: '13', label: 'Years of Experience' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-fuchsia-50 to-magenta-50">
      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 bg-gradient-to-r from-fuchsia-600 to-magenta-600 bg-clip-text text-transparent">
              About Arjun Malhotra Planning Consultants
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/about-hero.png"
                  alt="About Arjun Malhotra Planning Consultants"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
                Our Story
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Arjun Malhotra Planning Consultants was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Civil Lines, we have spent 13 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Creating spaces that blend functionality with aesthetic appeal
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h3 className="text-3xl font-display font-bold text-center mb-12 text-gray-900">
              Our Credentials
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {credentials.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center p-6 bg-gradient-to-br from-fuchsia-50 to-magenta-50 rounded-2xl"
                >
                  <item.icon className="w-12 h-12 mx-auto mb-4 text-fuchsia-600" />
                  <div className="text-4xl font-display font-bold text-fuchsia-600 mb-2">
                    {item.value}
                  </div>
                  <div className="text-gray-700 font-body">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h3 className="text-3xl font-display font-bold text-center mb-12 text-gray-900">
              Our Approach
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-white rounded-2xl shadow-lg border border-fuchsia-100">
                <h4 className="text-xl font-display font-bold mb-4 text-fuchsia-600">
                  Design Excellence
                </h4>
                <p className="text-gray-700">
                  We believe in creating designs that are not just visually stunning but also highly functional, sustainable, and tailored to our clients' unique needs.
                </p>
              </div>
              <div className="p-8 bg-white rounded-2xl shadow-lg border border-fuchsia-100">
                <h4 className="text-xl font-display font-bold mb-4 text-fuchsia-600">
                  Client Collaboration
                </h4>
                <p className="text-gray-700">
                  Every project is a partnership. We work closely with our clients to understand their vision and bring it to life with precision and care.
                </p>
              </div>
              <div className="p-8 bg-white rounded-2xl shadow-lg border border-fuchsia-100">
                <h4 className="text-xl font-display font-bold mb-4 text-fuchsia-600">
                  Innovation
                </h4>
                <p className="text-gray-700">
                  We embrace cutting-edge technology and innovative design solutions to deliver projects that stand the test of time.
                </p>
              </div>
              <div className="p-8 bg-white rounded-2xl shadow-lg border border-fuchsia-100">
                <h4 className="text-xl font-display font-bold mb-4 text-fuchsia-600">
                  Sustainability
                </h4>
                <p className="text-gray-700">
                  Environmental responsibility is at the core of our practice, ensuring every project contributes positively to its surroundings.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
