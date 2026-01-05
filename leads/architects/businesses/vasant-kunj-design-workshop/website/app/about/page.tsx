"use client";
import { motion } from "framer-motion";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Target, Eye, Award, Users } from "lucide-react";

const team = [
  {
    id: 1,
    name: "Rajesh Kumar",
    designation: "Principal Architect",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Priya Sharma",
    designation: "Senior Designer",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Amit Patel",
    designation: "Project Manager",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Neha Gupta",
    designation: "Interior Specialist",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
  {
    id: 5,
    name: "Vikram Singh",
    designation: "3D Visualization Lead",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
];

export default function About() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
            About Vasant Kunj Design Workshop
          </h1>
          <p className="font-body text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto">
            Crafting exceptional spaces through innovative design and unwavering commitment to excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=1000&fit=crop"
                alt="Vasant Kunj Design Workshop"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-celadon-900/50 to-transparent"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900">
              Our Story
            </h2>
            <p className="font-body text-lg text-gray-600 leading-relaxed">
              Vasant Kunj Design Workshop was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Vasant Kunj, we have spent 18 years transforming this vision into reality through thoughtful design and meticulous execution.
            </p>
            <p className="font-body text-lg text-gray-600 leading-relaxed">
              Our approach centers on human-centric design focused on user experience. We believe that great architecture doesn't just house people—it enhances their daily lives, inspires creativity, and fosters well-being.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center">
                <div className="font-heading text-4xl font-bold text-celadon-600 mb-2">36+</div>
                <div className="font-body text-gray-600">Projects</div>
              </div>
              <div className="text-center">
                <div className="font-heading text-4xl font-bold text-celadon-600 mb-2">11</div>
                <div className="font-body text-gray-600">Team Members</div>
              </div>
              <div className="text-center">
                <div className="font-heading text-4xl font-bold text-celadon-600 mb-2">18</div>
                <div className="font-body text-gray-600">Years</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-celadon-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl font-bold text-gray-900 text-center mb-16"
          >
            Our Core Values
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Target,
                title: "Purpose-Driven",
                description: "Every design decision serves a clear purpose, enhancing functionality and aesthetics.",
              },
              {
                icon: Eye,
                title: "Detail-Oriented",
                description: "Meticulous attention to every element ensures exceptional quality and finish.",
              },
              {
                icon: Award,
                title: "Excellence",
                description: "Committed to delivering world-class architectural solutions that exceed expectations.",
              },
              {
                icon: Users,
                title: "Client-Centric",
                description: "Your vision guides our process, ensuring personalized and meaningful results.",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 group"
              >
                <value.icon className="w-12 h-12 text-celadon-600 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-heading text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="font-body text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Meet Our Team
            </h2>
            <p className="font-body text-xl text-gray-600 max-w-3xl mx-auto mb-12">
              A passionate group of professionals dedicated to transforming your architectural dreams into reality
            </p>

            <div className="flex justify-center">
              <AnimatedTooltip items={team} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-celadon-50 to-white border border-celadon-200 rounded-2xl p-12 text-center"
          >
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Our Philosophy
            </h3>
            <p className="font-body text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We specialize in <span className="font-bold text-celadon-700">Industrial Chic</span> aesthetics, combining raw materials, clean lines, and functional beauty. Our expertise in Healthcare Architecture and Hospitality Design sets us apart, allowing us to create spaces that are both stunning and purposeful.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
