"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { Users, Award, Building, Target } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-coffee-900 text-coffee-100 overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
            "inset-x-0 h-full",
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About Vasant Kunj Architects
            </h1>
            <p className="text-xl text-coffee-300">
              Creating architecture that transcends the ordinary and enriches lives
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-coffee-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-coffee-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-coffee-700 font-work text-lg">
                <p>
                  Vasant Kunj Architects was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Defence Colony, we have spent 22 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach is rooted in human-centric design focused on user experience. We believe that great architecture is not just about aesthetics, but about creating spaces that enhance the quality of life for those who inhabit them.
                </p>
                <p>
                  From educational institutions to residential masterpieces, from commercial complexes to urban planning projects, our portfolio reflects our commitment to excellence and innovation.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square rounded-lg overflow-hidden shadow-2xl">
                <img
                  src="/images/about-hero.png"
                  alt="About Vasant Kunj Architects"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-coffee-800 text-coffee-100 p-8 rounded-lg shadow-xl max-w-xs">
                <div className="text-5xl font-bold mb-2">22</div>
                <div className="text-coffee-300 font-work">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-coffee-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-coffee-900 mb-4">
              Our Credentials
            </h2>
            <p className="text-lg text-coffee-700 max-w-2xl mx-auto">
              Numbers that speak to our experience and commitment
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Building className="w-12 h-12" />,
                number: "43+",
                label: "Completed Projects",
                description: "Successfully delivered across diverse sectors",
              },
              {
                icon: <Users className="w-12 h-12" />,
                number: "7",
                label: "Professional Team Members",
                description: "Experienced architects and designers",
              },
              {
                icon: <Award className="w-12 h-12" />,
                number: "22",
                label: "Years of Experience",
                description: "Two decades of architectural excellence",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-coffee-600 mb-4">{item.icon}</div>
                <div className="text-5xl font-bold text-coffee-900 mb-2">
                  {item.number}
                </div>
                <div className="text-xl font-semibold text-coffee-800 mb-2">
                  {item.label}
                </div>
                <p className="text-coffee-600 font-work text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-coffee-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-coffee-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-coffee-700 max-w-2xl mx-auto">
              Principles that guide every project we undertake
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Target className="w-10 h-10" />,
                title: "Client-Focused",
                description: "Your vision is our priority. We listen, understand, and deliver beyond expectations.",
              },
              {
                icon: <Award className="w-10 h-10" />,
                title: "Excellence",
                description: "We strive for perfection in every detail, from concept to completion.",
              },
              {
                icon: <Users className="w-10 h-10" />,
                title: "Collaboration",
                description: "Working closely with clients and stakeholders to achieve shared goals.",
              },
              {
                icon: <Building className="w-10 h-10" />,
                title: "Innovation",
                description: "Pushing boundaries while respecting tradition and sustainability.",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-coffee-700 text-coffee-100 rounded-full mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-coffee-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-coffee-700 font-work text-sm">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-coffee-900 text-coffee-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Let's Create Something Extraordinary
            </h2>
            <p className="text-xl text-coffee-300 mb-8">
              Ready to transform your vision into reality? Get in touch with our team.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-coffee-600 hover:bg-coffee-700 transition duration-200 rounded-lg text-white shadow-lg font-work text-sm uppercase tracking-wider"
            >
              Contact Us Today
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
