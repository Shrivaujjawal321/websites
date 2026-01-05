"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  { id: 1, title: "Modern Hospitality Resort", category: "Hospitality", location: "Pitampura", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
  { id: 2, title: "Educational Campus", category: "Educational", location: "Delhi NCR", image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800" },
  { id: 3, title: "Urban Landscape Park", category: "Landscape", location: "Pitampura", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800" },
  { id: 4, title: "Contemporary Office", category: "Commercial", location: "Delhi", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800" },
];

export default function PortfolioPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-4xl mx-auto">
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-zaffre-700 mb-6">Our Portfolio</h1>
            <p className="font-body text-xl text-gray-600">Explore our recent projects showcasing innovation and excellence</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-96 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-heading text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="font-body text-sm mb-1">{project.category}</p>
                  <p className="font-body text-sm opacity-80">{project.location}</p>
                </div>
                <div className="absolute top-4 right-4 bg-zaffre-600 text-white px-3 py-1 rounded-full text-sm font-body">
                  {project.category}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
