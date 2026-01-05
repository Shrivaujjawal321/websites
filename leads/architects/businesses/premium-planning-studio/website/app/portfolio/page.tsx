"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Building2, Home, Store, Hotel } from "lucide-react";

const projects = [
  {
    title: "Modern Villa Residence",
    category: "Residential",
    description:
      "A contemporary villa design blending traditional elements with modern aesthetics",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    icon: Home,
  },
  {
    title: "Corporate Office Complex",
    category: "Commercial",
    description:
      "Sustainable commercial space designed for productivity and collaboration",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    icon: Building2,
  },
  {
    title: "Boutique Hotel Design",
    category: "Hospitality",
    description: "Luxurious hospitality design creating memorable guest experiences",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    icon: Hotel,
  },
  {
    title: "Retail Showroom",
    category: "Commercial",
    description:
      "Contemporary retail space maximizing customer engagement and flow",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    icon: Store,
  },
  {
    title: "Eco-Friendly Residence",
    category: "Residential",
    description:
      "Sustainable residential design with green building principles",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    icon: Home,
  },
  {
    title: "Urban Mixed-Use Development",
    category: "Urban Planning",
    description: "Integrated mixed-use development promoting sustainable urban living",
    image: "https://images.unsplash.com/photo-1486718448742-163732cd1544?w=800&q=80",
    icon: Building2,
  },
];

export default function Portfolio() {
  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-xanadu-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-cardo font-bold text-xanadu-800 mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-gray-600 font-quicksand max-w-3xl mx-auto">
              Explore our collection of award-winning architectural designs and
              successful projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                  <div
                    className="h-64 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-500"
                    style={{ backgroundImage: `url(${project.image})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center gap-2 mb-2">
                      <project.icon className="h-5 w-5 text-white" />
                      <span className="text-white/90 font-quicksand text-sm">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-cardo font-bold text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-white/90 font-quicksand text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {project.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-xanadu-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "150+", label: "Projects Completed" },
              { number: "40+", label: "Awards Won" },
              { number: "95%", label: "Client Satisfaction" },
              { number: "17+", label: "Years of Excellence" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-cardo font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-xanadu-200 font-quicksand">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-xanadu-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-cardo font-bold text-xanadu-800 mb-6">
            Let's Create Your Next Project
          </h2>
          <p className="text-lg text-gray-600 font-quicksand mb-8 max-w-2xl mx-auto">
            Ready to bring your architectural vision to life? Contact us today for a
            free consultation.
          </p>
          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-3 bg-xanadu-600 text-white rounded-md hover:bg-xanadu-700 transition-colors font-quicksand font-semibold shadow-lg"
          >
            Start Your Project
          </motion.a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
