"use client";

import { motion } from "framer-motion";
import { Award, Users, Briefcase, Target } from "lucide-react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function About() {
  const values = [
    {
      icon: <Target className="w-10 h-10" />,
      title: "Innovation",
      description: "Pushing boundaries with creative architectural solutions",
    },
    {
      icon: <Award className="w-10 h-10" />,
      title: "Excellence",
      description: "Delivering superior quality in every project we undertake",
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: "Collaboration",
      description: "Working closely with clients to realize their vision",
    },
    {
      icon: <Briefcase className="w-10 h-10" />,
      title: "Professionalism",
      description: "Maintaining highest standards of service and integrity",
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-wenge-dark via-wenge to-wenge-light overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.2}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-wenge-light/20 stroke-wenge-light/20"
          )}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-heading font-bold text-white mb-6"
          >
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-200 max-w-3xl mx-auto"
          >
            Creating architectural excellence for over 19 years
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-heading font-bold text-wenge-dark mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-wenge">
                <p>
                  Ritu Gupta Design Workshop was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Rajouri Garden, Delhi NCR, we have spent 19 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach combines traditional architectural principles with modern design elements, creating spaces that are both timeless and contemporary. We believe that great architecture is not just about aesthetics, but about creating environments that enhance the quality of life for those who inhabit them.
                </p>
                <p>
                  With a team of 12 dedicated professionals and over 133 completed projects, we have established ourselves as a trusted name in architectural design, specializing in residential, hospitality, landscape, and sustainable architecture.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop"
                alt="Architecture studio"
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-wenge text-white p-6 rounded-lg shadow-xl">
                <div className="text-4xl font-heading font-bold">19+</div>
                <div className="text-sm text-gray-300">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-wenge-dark mb-4">
              Our Values
            </h2>
            <p className="text-lg text-wenge max-w-2xl mx-auto">
              The principles that guide our work and define our approach
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-wenge mb-4">{value.icon}</div>
                <h3 className="text-xl font-heading font-bold text-wenge-dark mb-3">
                  {value.title}
                </h3>
                <p className="text-wenge">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-wenge-dark mb-4">
              Our Credentials
            </h2>
            <p className="text-lg text-wenge max-w-2xl mx-auto">
              Numbers that speak to our experience and expertise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-wenge to-wenge-dark text-white rounded-lg p-8 text-center"
            >
              <div className="text-5xl font-heading font-bold mb-2">133+</div>
              <div className="text-xl text-gray-200">Completed Projects</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-wenge-dark to-wenge text-white rounded-lg p-8 text-center"
            >
              <div className="text-5xl font-heading font-bold mb-2">12</div>
              <div className="text-xl text-gray-200">Professional Team Members</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-wenge to-wenge-dark text-white rounded-lg p-8 text-center"
            >
              <div className="text-5xl font-heading font-bold mb-2">19</div>
              <div className="text-xl text-gray-200">Years of Experience</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-wenge-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              To deliver innovative architectural solutions that harmonize traditional wisdom with modern design, creating spaces that inspire, function beautifully, and stand the test of time. We are committed to excellence, sustainability, and exceeding our clients' expectations in every project we undertake.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
