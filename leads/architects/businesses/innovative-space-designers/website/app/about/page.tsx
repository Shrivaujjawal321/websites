"use client";

import { motion } from "framer-motion";
import { Users, Award, Lightbulb } from "lucide-react";

export default function About() {
  const credentials = [
    { label: "Completed Projects", value: "57+" },
    { label: "Team Members", value: "3" },
    { label: "Years of Experience", value: "9" },
  ];

  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We constantly push boundaries to deliver cutting-edge architectural solutions that redefine spaces.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Our commitment to quality ensures every project meets the highest standards of design and execution.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We work closely with clients to transform their vision into reality through partnership and trust.",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-espresso mb-6">
              About Innovative Space Designers
            </h1>
            <p className="font-body text-xl text-espresso-light max-w-3xl mx-auto leading-relaxed">
              Transforming visions into architectural masterpieces for nearly a decade
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="font-heading text-3xl font-bold text-espresso mb-6">Our Story</h2>
              <p className="font-body text-lg text-espresso-light leading-relaxed mb-4">
                Innovative Space Designers was founded with a singular vision: to create architecture that transcends the ordinary
                and enriches lives. Based in Connaught Place, we have spent 9 years transforming this vision into reality through
                thoughtful design and meticulous execution.
              </p>
              <p className="font-body text-lg text-espresso-light leading-relaxed mb-6">
                Innovative solutions for modern living challenges - this philosophy guides everything we do. From landscape
                architecture to healthcare facilities and urban planning, we approach each project with fresh perspective and
                unwavering dedication to excellence.
              </p>

              <h3 className="font-heading text-2xl font-bold text-espresso mb-4">Our Credentials</h3>
              <div className="grid grid-cols-3 gap-4">
                {credentials.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.4 + idx * 0.1 }}
                    className="bg-mocha-50 p-4 rounded-lg text-center"
                  >
                    <div className="font-heading text-3xl font-bold text-mocha mb-1">{item.value}</div>
                    <div className="font-body text-sm text-espresso-light">{item.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
                alt="Our Team"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-espresso text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">Our Values</h2>
            <p className="font-body text-lg text-cream-dark max-w-2xl mx-auto">
              The principles that drive our work and define our approach to architecture
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-mocha-900 p-8 rounded-2xl border border-mocha-700"
              >
                <value.icon className="w-12 h-12 text-mocha mb-4" />
                <h3 className="font-heading text-2xl font-bold mb-4">{value.title}</h3>
                <p className="font-body text-cream-dark leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-mocha-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-espresso mb-6">
              Let&apos;s Work Together
            </h2>
            <p className="font-body text-xl text-espresso-light mb-10 leading-relaxed">
              Ready to bring your architectural vision to life? Get in touch with our team today.
            </p>
            <a
              href="/contact"
              className="inline-block bg-espresso text-cream px-10 py-5 rounded-lg hover:bg-espresso-light transition-colors font-body font-medium text-lg"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
