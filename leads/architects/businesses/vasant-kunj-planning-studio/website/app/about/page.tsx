"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { Award, Users, Target, Lightbulb } from "lucide-react";

export default function AboutPage() {
  const credentials = [
    { icon: Award, label: "111+ Completed Projects" },
    { icon: Users, label: "10 Professional Team Members" },
    { icon: Target, label: "25 Years of Experience" },
  ];

  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Pushing boundaries with creative architectural solutions",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to the highest standards of quality and craftsmanship",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working closely with clients to bring their visions to life",
    },
    {
      icon: Target,
      title: "Precision",
      description: "Meticulous attention to detail in every project we undertake",
    },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-sage-900 to-sage-800 text-white">
        <BackgroundPaths />

        <div className="container mx-auto px-4 py-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              className="font-heading text-5xl md:text-7xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              About Vasant Kunj Planning Studio
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-sage-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              25 Years of Transforming Visions into Reality
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <DottedSurface className="opacity-20" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-sage-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  Vasant Kunj Planning Studio was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Lajpat Nagar, we have spent 25 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p className="text-primary font-semibold text-xl">
                  Innovative solutions for modern living challenges
                </p>
                <p>
                  Our approach combines timeless neo-classical principles with contemporary innovation, ensuring that every project we undertake is not just a structure, but a testament to enduring design excellence.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-96 bg-gradient-to-br from-sage-200 to-sage-300 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <Award className="w-32 h-32 text-sage-600/30" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-gradient-to-br from-sage-50 to-sage-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-sage-900 mb-4">
              Our Credentials
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {credentials.map((credential, index) => (
              <motion.div
                key={credential.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="bg-white p-8 rounded-2xl shadow-lg text-center"
              >
                <credential.icon className="w-16 h-16 text-primary mx-auto mb-4" />
                <p className="text-xl font-semibold text-sage-900">
                  {credential.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-sage-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="p-8 bg-gradient-to-br from-sage-50 to-white border-2 border-sage-200 rounded-2xl hover:border-primary hover:shadow-xl transition-all duration-300"
              >
                <value.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="font-heading text-2xl font-bold text-sage-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-lg">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Let's Create Something Amazing Together
            </h2>
            <p className="text-xl text-sage-100 mb-8 max-w-2xl mx-auto">
              Contact us to discuss your architectural needs and discover how we can bring your vision to life.
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-sage-100 transition-colors"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}
