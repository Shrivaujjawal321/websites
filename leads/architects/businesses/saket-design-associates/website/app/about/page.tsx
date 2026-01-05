"use client";

import { motion } from "framer-motion";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Target, Eye, Award, Users, Building2, Lightbulb } from "lucide-react";

export default function About() {
  const teamMembers = [
    {
      id: 1,
      name: "Rajesh Kumar",
      designation: "Principal Architect",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=3540&q=80",
    },
    {
      id: 2,
      name: "Priya Sharma",
      designation: "Lead Designer",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    {
      id: 3,
      name: "Amit Patel",
      designation: "Urban Planner",
      image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=3387&q=80",
    },
    {
      id: 4,
      name: "Neha Gupta",
      designation: "Interior Specialist",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
    {
      id: 5,
      name: "Vikram Singh",
      designation: "Project Manager",
      image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60",
    },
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
      description: "Maintaining the highest standards in every project",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working closely with clients to realize their vision",
    },
    {
      icon: Target,
      title: "Precision",
      description: "Attention to detail in every aspect of design",
    },
  ];

  const credentials = [
    { label: "Completed Projects", value: "97+" },
    { label: "Professional Team Members", value: "11" },
    { label: "Years of Experience", value: "23" },
    { label: "Client Satisfaction", value: "95%" },
  ];

  return (
    <div className="page-transition pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gamboge-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gamboge-800 mb-6">
              About Saket Design Associates
            </h1>
            <p className="text-xl text-gamboge-600 leading-relaxed">
              Transforming architectural visions into reality for over two decades
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-gamboge-800 mb-6">Our Story</h2>
              <div className="space-y-4 text-gamboge-700 text-lg">
                <p>
                  Saket Design Associates was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Mayur Vihar, we have spent 23 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach combines innovative design thinking with practical solutions, ensuring that every project not only meets but exceeds our clients' expectations. We believe in creating spaces that inspire, function beautifully, and stand the test of time.
                </p>
                <p className="font-semibold text-primary">
                  Innovative solutions for modern living challenges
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
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
                  alt="About Saket Design Associates"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 rounded-xl shadow-xl">
                <div className="text-4xl font-bold">23+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Our Credentials</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {credentials.map((cred, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-bold mb-2">{cred.value}</div>
                <div className="text-gamboge-100">{cred.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gamboge-800 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-gamboge-600 max-w-2xl mx-auto">
              The principles that guide every project we undertake
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gamboge-50 to-white p-8 rounded-2xl border-2 border-gamboge-200 hover:border-primary transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
              >
                <div className="w-14 h-14 bg-primary text-white rounded-xl flex items-center justify-center mb-4">
                  <value.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gamboge-800 mb-3">
                  {value.title}
                </h3>
                <p className="text-gamboge-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-gamboge-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gamboge-800 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gamboge-600 max-w-2xl mx-auto mb-12">
              A diverse team of talented professionals dedicated to excellence
            </p>

            <div className="flex justify-center">
              <AnimatedTooltip items={teamMembers} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-lg text-gamboge-700">
              Our multidisciplinary team brings together expertise in architecture, urban planning, interior design, and project management to deliver comprehensive solutions for every project.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary to-primary-dark text-white p-10 rounded-2xl shadow-xl"
            >
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <Eye size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
              <p className="text-lg text-gamboge-50 leading-relaxed">
                To be the leading architectural firm that transforms urban landscapes through innovative, sustainable, and people-centric design solutions that stand the test of time.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-gamboge-100 to-white p-10 rounded-2xl shadow-xl border-2 border-primary"
            >
              <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-3xl font-bold text-gamboge-800 mb-4">Our Mission</h3>
              <p className="text-lg text-gamboge-700 leading-relaxed">
                To deliver exceptional architectural services that exceed client expectations through creative design, technical excellence, and unwavering commitment to quality and sustainability.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
