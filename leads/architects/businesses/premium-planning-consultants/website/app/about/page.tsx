"use client";

import { motion } from "framer-motion";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { Target, Eye, Award, Users, Briefcase, TrendingUp } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for excellence in every project, ensuring the highest quality in design and execution.",
    },
    {
      icon: Eye,
      title: "Innovation",
      description: "Embracing cutting-edge design principles and sustainable practices in all our work.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working closely with clients to bring their unique vision to life through thoughtful design.",
    },
  ];

  const credentials = [
    { icon: Briefcase, value: "145+", label: "Completed Projects" },
    { icon: Users, value: "3", label: "Team Members" },
    { icon: Award, value: "24", label: "Years of Experience" },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section with Background Paths */}
      <BackgroundPaths title="About Us" subtitle="Creating spaces that blend functionality with aesthetic appeal" />

      {/* Our Story Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-cadet-800 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-cadet-700 leading-relaxed">
                <p>
                  Premium Planning Consultants was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Karol Bagh, we have spent 24 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our journey began in 2000 with a commitment to excellence and innovation. Over the years, we've grown into a trusted name in architectural planning, specializing in landscape architecture, healthcare architecture, and hospitality design.
                </p>
                <p>
                  Every project we undertake is a testament to our dedication to creating spaces that not only meet functional requirements but also inspire and uplift those who experience them.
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
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80"
                  alt="About Premium Planning Consultants"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-cadet-200 rounded-2xl -z-10" />
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-cadet-100 rounded-2xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-gradient-to-br from-cadet-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-cadet-800 mb-4">
              Our Credentials
            </h2>
            <p className="text-xl text-cadet-600 max-w-2xl mx-auto">
              Proven excellence in architectural design and planning
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {credentials.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center p-8 rounded-2xl bg-white border border-cadet-200 shadow-lg"
              >
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-cadet-600 text-white flex items-center justify-center">
                    <item.icon size={32} />
                  </div>
                </div>
                <div className="text-5xl font-bold text-cadet-700 mb-2">
                  {item.value}
                </div>
                <div className="text-cadet-600">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-cadet-800 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-cadet-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group p-8 rounded-2xl bg-gradient-to-br from-cadet-600 to-cadet-800 text-white hover:shadow-2xl transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <value.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">
                  {value.title}
                </h3>
                <p className="text-cadet-100 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-24 bg-gradient-to-br from-cadet-700 to-cadet-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center mb-6">
                <Target size={32} />
              </div>
              <h2 className="text-4xl font-bold">Our Mission</h2>
              <p className="text-xl text-cadet-100 leading-relaxed">
                To deliver exceptional architectural solutions that enhance the quality of life and create lasting value for our clients. We are committed to excellence, innovation, and sustainability in every project we undertake.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center mb-6">
                <Eye size={32} />
              </div>
              <h2 className="text-4xl font-bold">Our Vision</h2>
              <p className="text-xl text-cadet-100 leading-relaxed">
                To be recognized as a leading architectural consultancy that transforms spaces and enriches communities through innovative design, sustainable practices, and unwavering commitment to client satisfaction.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
