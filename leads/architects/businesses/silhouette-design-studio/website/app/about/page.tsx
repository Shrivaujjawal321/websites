"use client";

import { motion } from "framer-motion";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { Building2, Users, Award, Target, Heart, Lightbulb } from "lucide-react";

const credentials = [
  { icon: Building2, value: "36+", label: "Completed Projects" },
  { icon: Users, value: "14", label: "Professional Team Members" },
  { icon: Award, value: "19", label: "Years of Experience" },
];

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "We pursue perfection in every detail, ensuring that each project exceeds expectations and stands as a testament to quality craftsmanship.",
  },
  {
    icon: Heart,
    title: "Sustainability",
    description: "Our designs respect the environment and culture, creating spaces that harmonize with their surroundings and contribute positively to communities.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We blend traditional architectural wisdom with cutting-edge technology and design thinking to create truly unique and functional spaces.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-br from-mauve-900 via-primary-dark to-mauve-800 text-white overflow-hidden">
        <AnimatedGrid
          pattern="dots"
          size={60}
          color="rgba(184, 137, 154, 0.2)"
          className="z-0"
        />
        <div className="absolute inset-0 grain" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl mb-6">
              About Silhouette Design Studio
            </h1>
            <p className="text-xl md:text-2xl text-mauve-100 leading-relaxed">
              Creating architecture that transcends the ordinary and enriches lives through thoughtful design and meticulous execution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-display text-4xl md:text-5xl text-primary-dark mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Silhouette Design Studio was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Punjabi Bagh, we have spent 19 years transforming this vision into reality through thoughtful design and meticulous execution.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our approach combines innovative design thinking with deep respect for heritage and sustainability. We believe that great architecture should not only serve its functional purpose but also inspire, uplift, and contribute positively to the communities it serves.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Every project we undertake is a collaboration—a journey where your vision meets our expertise to create spaces that are both beautiful and purposeful.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary-dark/20" />
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                alt="Silhouette Design Studio"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-mauve-50 to-white relative overflow-hidden">
        <AnimatedGrid
          pattern="grid"
          size={80}
          color="rgba(145, 95, 109, 0.05)"
          className="z-0"
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl text-primary-dark mb-6">
              Our Credentials
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Years of dedication and expertise reflected in our achievements
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {credentials.map((credential, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <credential.icon className="w-16 h-16 mx-auto mb-4 text-primary" />
                <div className="font-display text-5xl text-primary-dark mb-2">
                  {credential.value}
                </div>
                <div className="text-gray-600">{credential.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl text-primary-dark mb-6">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide every project we undertake
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 bg-gradient-to-br from-mauve-50 to-white rounded-2xl hover:from-mauve-100 hover:to-mauve-50 transition-all duration-300 hover:shadow-xl"
              >
                <value.icon className="w-12 h-12 mb-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-display text-2xl text-primary-dark mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary-dark via-primary to-primary-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 grain" />
        <AnimatedGrid
          pattern="dots"
          size={50}
          color="rgba(255, 255, 255, 0.1)"
          className="z-0"
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-8">
              Our Mission
            </h2>
            <p className="text-xl md:text-2xl text-mauve-100 leading-relaxed mb-8">
              To create sustainable, innovative architectural solutions that respect both environment and culture, while enriching the lives of those who inhabit and experience our spaces.
            </p>
            <p className="text-lg text-mauve-200 leading-relaxed">
              We are committed to designing spaces that inspire, function flawlessly, and stand the test of time—always with a focus on sustainability, beauty, and human connection.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
