"use client";

import { motion } from "framer-motion";
import { Award, Heart, Lightbulb, Target, Users, TrendingUp } from "lucide-react";

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-peach-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-dark-900 mb-6">
              About <span className="text-coral">Green Park Architects</span>
            </h1>
            <p className="text-xl text-dark-700 leading-relaxed">
              25+ years of architectural excellence, creating spaces that inspire and endure
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-dark-900 mb-6">Our Story</h2>
              <p className="text-lg text-dark-700 mb-4 leading-relaxed">
                Founded in 2000 and based in the heart of Janakpuri, Delhi NCR, Green Park Architects has established itself as a leader in neo-classical architecture. Our journey began with a simple vision: to create spaces that harmonize timeless design principles with modern functionality.
              </p>
              <p className="text-lg text-dark-700 mb-4 leading-relaxed">
                Over the past 25+ years, we've evolved from a small practice into a comprehensive architectural firm specializing in healthcare architecture, urban planning, hospitality design, and residential projects. Our commitment to excellence has earned us 40+ national and international awards.
              </p>
              <p className="text-lg text-dark-700 leading-relaxed">
                Today, we're proud to have completed over 150 projects, each one a testament to our dedication to human-centric design and architectural innovation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80"
                  alt="Architecture Studio"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-coral text-white p-6 rounded-2xl shadow-xl">
                <div className="text-4xl font-bold">25+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-gradient-to-br from-peach-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-dark-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-dark-700 max-w-2xl mx-auto">
              The principles that guide every project we undertake
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-coral to-peach rounded-2xl flex items-center justify-center mb-6">
                  <value.icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-dark-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-dark-700 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-24 bg-dark-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Design <span className="text-peach">Philosophy</span>
              </h2>
              <p className="text-xl text-white/80 leading-relaxed">
                At Green Park Architects, we believe in <span className="text-coral font-semibold">human-centric design focused on user experience</span>. Our neo-classical approach combines timeless architectural principles with contemporary innovation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
            >
              <h3 className="text-2xl font-bold text-peach mb-4">Our Approach</h3>
              <ul className="space-y-4 text-white/80">
                <li className="flex gap-3">
                  <span className="text-coral mt-1">●</span>
                  <span>Understanding the unique needs and aspirations of each client</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-coral mt-1">●</span>
                  <span>Integrating sustainability and functionality into every design</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-coral mt-1">●</span>
                  <span>Respecting the context and culture of each location</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-coral mt-1">●</span>
                  <span>Creating timeless spaces that evolve with their users</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-dark-900 mb-4">
              Our Achievements
            </h2>
            <p className="text-lg text-dark-700 max-w-2xl mx-auto">
              Recognition for excellence in architectural design
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl font-bold text-coral mb-2">
                  {achievement.value}
                </div>
                <div className="text-dark-700 font-medium">{achievement.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gradient-to-br from-peach-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-dark-900 mb-6">
                Our Expert Team
              </h2>
              <p className="text-lg text-dark-700 mb-8 leading-relaxed">
                Our team of highly skilled architects, designers, and planners brings together decades of collective experience in creating exceptional spaces. Each member is passionate about pushing the boundaries of architectural design while maintaining our commitment to client satisfaction.
              </p>
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <Users className="text-coral" size={48} />
                </div>
                <p className="text-dark-700 italic">
                  "Our strength lies in our collaborative approach, where every team member contributes their unique expertise to create architectural masterpieces that exceed expectations."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

const values = [
  {
    icon: Heart,
    title: "Client-Centric",
    description: "Every project begins and ends with understanding and exceeding our clients' expectations. Their vision drives our creativity.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We constantly explore new design methodologies and technologies while honoring timeless architectural principles.",
  },
  {
    icon: Target,
    title: "Excellence",
    description: "Uncompromising quality in every detail, from initial concept to final execution. Excellence is our standard.",
  },
  {
    icon: Award,
    title: "Integrity",
    description: "Transparent communication, honest timelines, and ethical practices form the foundation of our relationships.",
  },
  {
    icon: TrendingUp,
    title: "Sustainability",
    description: "Creating environmentally responsible designs that minimize impact while maximizing efficiency and beauty.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with clients, consultants, and contractors to ensure seamless project delivery.",
  },
];

const achievements = [
  { value: "150+", label: "Projects" },
  { value: "40+", label: "Awards" },
  { value: "25+", label: "Years" },
  { value: "95%", label: "Satisfaction" },
];
