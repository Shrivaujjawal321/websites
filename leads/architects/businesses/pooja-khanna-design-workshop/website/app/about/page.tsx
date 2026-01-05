"use client";
import { motion } from "framer-motion";
import { Award, Users, Target, Lightbulb } from "lucide-react";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function About() {
  const teamMembers = [
    {
      id: 1,
      name: "Pooja Khanna",
      designation: "Principal Architect",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      designation: "Senior Designer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    },
    {
      id: 3,
      name: "Priya Sharma",
      designation: "Landscape Architect",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    },
    {
      id: 4,
      name: "Amit Singh",
      designation: "Project Manager",
      image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop",
    },
  ];

  const values = [
    {
      icon: <Target className="w-12 h-12" />,
      title: "Vision-Driven",
      description: "We transform architectural visions into tangible realities through innovative design solutions.",
    },
    {
      icon: <Lightbulb className="w-12 h-12" />,
      title: "Innovation",
      description: "Embracing cutting-edge design techniques and sustainable practices in every project.",
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: "Excellence",
      description: "Committed to delivering the highest quality in design, execution, and client satisfaction.",
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Collaboration",
      description: "Working closely with clients to ensure their needs and aspirations are met.",
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 bg-viridian-900 text-white overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
          )}
        />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              About Pooja Khanna Design Workshop
            </h1>
            <p className="text-xl text-viridian-100 leading-relaxed">
              Creating spaces that blend functionality with aesthetic appeal since 2010
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-heading font-bold text-viridian-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Pooja Khanna Design Workshop was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Rajouri Garden, Delhi NCR, we have spent 15 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach combines sustainable practices with innovative design solutions, creating spaces that are not only beautiful but also environmentally responsible. We believe that great architecture should enhance the quality of life while respecting our natural environment.
                </p>
                <p>
                  With a dedicated team of 7 professionals, we have successfully completed 68+ projects across hospitality and landscape architecture sectors, earning the trust and satisfaction of our clients.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] bg-viridian-200 rounded-lg overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-viridian-400 to-viridian-600" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Award className="w-32 h-32 text-white opacity-30" />
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-lg shadow-xl">
                <div className="text-4xl font-heading font-bold text-viridian-700">15+</div>
                <div className="text-gray-600">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-viridian-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide our work and define our approach to architecture
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="text-viridian-600 mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-heading font-bold text-viridian-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-viridian-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
              Talented professionals dedicated to bringing your vision to life
            </p>
            <div className="flex justify-center">
              <AnimatedTooltip items={teamMembers} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-16"
          >
            <div className="text-center p-6 bg-viridian-50 rounded-lg">
              <div className="text-4xl font-heading font-bold text-viridian-700 mb-2">68+</div>
              <div className="text-gray-700">Completed Projects</div>
            </div>
            <div className="text-center p-6 bg-viridian-50 rounded-lg">
              <div className="text-4xl font-heading font-bold text-viridian-700 mb-2">7</div>
              <div className="text-gray-700">Team Members</div>
            </div>
            <div className="text-center p-6 bg-viridian-50 rounded-lg">
              <div className="text-4xl font-heading font-bold text-viridian-700 mb-2">15</div>
              <div className="text-gray-700">Years of Experience</div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
