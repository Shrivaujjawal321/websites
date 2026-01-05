"use client";
import { motion } from "framer-motion";
import { MapPin, Calendar, ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Modern Residence",
    category: "Residential",
    location: "Green Park",
    year: "2024",
    description:
      "A contemporary residential design blending sustainable materials with modern aesthetics.",
  },
  {
    title: "Corporate Office",
    category: "Commercial",
    location: "Delhi",
    year: "2023",
    description:
      "State-of-the-art office space designed for collaboration and productivity.",
  },
  {
    title: "Luxury Villa",
    category: "Residential",
    location: "Gurgaon",
    year: "2023",
    description:
      "An expansive villa featuring premium finishes and smart home technology.",
  },
  {
    title: "Healthcare Center",
    category: "Healthcare",
    location: "Delhi NCR",
    year: "2024",
    description:
      "Patient-centric healthcare facility with advanced medical infrastructure.",
  },
  {
    title: "Sustainable Campus",
    category: "Institutional",
    location: "Noida",
    year: "2022",
    description:
      "Eco-friendly educational campus with LEED certification and green technologies.",
  },
  {
    title: "Urban Housing",
    category: "Residential",
    location: "Delhi",
    year: "2023",
    description:
      "Mixed-use development combining residential and commercial spaces.",
  },
];

export default function Portfolio() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-malachite-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-playfair text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Explore our diverse collection of architectural projects across
              multiple sectors
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A showcase of our commitment to design excellence and innovation
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-xl shadow-lg bg-gradient-to-br from-malachite-500 to-malachite-700 hover:shadow-2xl transition-all duration-300"
              >
                {/* Image Placeholder */}
                <div className="aspect-[4/3] bg-gradient-to-br from-malachite-600 to-malachite-800 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 border-4 border-white/20 rounded-full flex items-center justify-center">
                      <span className="text-white/40 text-6xl font-playfair font-bold">
                        {index + 1}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 bg-white">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-malachite-100 text-malachite-700 text-xs font-semibold rounded-full">
                      {project.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <Calendar className="w-3 h-3" />
                      {project.year}
                    </span>
                  </div>

                  <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-2 group-hover:text-malachite-700 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <MapPin className="w-4 h-4" />
                    <span>{project.location}</span>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <button className="flex items-center gap-2 text-malachite-600 font-semibold text-sm group-hover:gap-3 transition-all">
                      View Details
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "145+", label: "Projects Completed" },
              { number: "95%", label: "Client Satisfaction" },
              { number: "30+", label: "Awards & Recognition" },
              { number: "19", label: "Years of Excellence" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-playfair text-4xl md:text-5xl font-bold text-malachite-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400 text-sm md:text-base">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-malachite">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Let's collaborate to bring your architectural vision to life.
            </p>
            <a
              href="/contact/"
              className="inline-block px-8 py-4 bg-white text-malachite-700 hover:bg-gray-100 rounded-lg font-semibold text-lg transition-colors shadow-xl"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
