"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { Calendar, MapPin, Award } from "lucide-react";

const projects = [
  {
    title: "Commercial Excellence",
    category: "Commercial",
    year: "2024",
    location: "DLF Cyber City, Gurugram",
    description: "Modern commercial space with sustainable design principles, featuring open layouts and energy-efficient systems.",
    image: "/assets/images/project-1.png"
  },
  {
    title: "Residential Harmony",
    category: "Residential",
    year: "2024",
    location: "Golf Course Road, Gurugram",
    description: "Luxurious family home blending comfort with elegance, incorporating natural light and modern amenities.",
    image: "/assets/images/project-2.png"
  },
  {
    title: "Urban Innovation",
    category: "Mixed Use",
    year: "2023",
    location: "Sohna Road, Gurugram",
    description: "Contemporary urban development with smart integration, combining residential and commercial spaces seamlessly.",
    image: "/assets/images/project-3.png"
  },
  {
    title: "Corporate Landmark",
    category: "Commercial",
    year: "2023",
    location: "MG Road, Gurugram",
    description: "State-of-the-art office complex with modern amenities and eco-friendly design elements.",
    image: "/assets/images/project-4.png"
  }
];

export default function Portfolio() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-verdigris-50 via-white to-teal-50 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
          )}
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-verdigris-900 mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              Explore our collection of award-winning architectural designs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl border-2 border-verdigris-200 hover:border-verdigris-400 transition-all hover:shadow-xl overflow-hidden group"
              >
                {/* Image Container */}
                <div className="relative h-72 overflow-hidden bg-gradient-to-br from-verdigris-100 to-teal-100">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Award className="w-24 h-24 text-verdigris-300" />
                  </div>
                  <div className="absolute top-4 right-4 bg-verdigris-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-heading font-bold text-verdigris-900 mb-3 group-hover:text-verdigris-600 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4 text-verdigris-600" />
                      <span className="text-sm">{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4 text-verdigris-600" />
                      <span className="text-sm">{project.year}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-verdigris-900 via-verdigris-800 to-teal-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-verdigris-100">
              Building a legacy of excellence through innovative design
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { value: "28+", label: "Projects Delivered" },
              { value: "2M+", label: "Sq. Ft. Designed" },
              { value: "95%", label: "Client Satisfaction" },
              { value: "13", label: "Years Experience" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-heading font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-verdigris-200">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
