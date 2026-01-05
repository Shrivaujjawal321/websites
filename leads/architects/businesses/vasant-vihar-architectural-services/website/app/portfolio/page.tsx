"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Portfolio() {
  const projects = [{title: "Commercial Excellence", category: "Commercial", year: "2024", desc: "Modern commercial space with sustainable design principles", image: "/assets/images/project-1.png"}, {title: "Residential Harmony", category: "Residential", year: "2024", desc: "Luxurious family home blending comfort with elegance", image: "/assets/images/project-2.png"}, {title: "Urban Innovation", category: "Mixed Use", year: "2023", desc: "Contemporary urban development with smart integration", image: "/assets/images/project-3.png"}, {title: "Sustainable Living", category: "Residential", year: "2023", desc: "Eco-friendly home with natural materials", image: "/assets/images/project-4.png"}];
  return (
    <div className="min-h-screen">
      <section className="py-20 bg-gradient-to-br from-bole-50 via-clay-50 to-terracotta-50">
        <div className="container mx-auto px-4">
          <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} className="text-center mb-16">
            <h1 className="text-6xl font-cardo font-bold text-bole-800 mb-6">Featured Projects</h1>
            <p className="text-xl text-bole-600 font-fira">Explore our portfolio of award-winning architectural designs</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (<motion.div key={idx} initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}} transition={{delay: idx * 0.1}} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
              <div className="relative h-80 overflow-hidden">
                <Image src={project.image} alt={project.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-bole-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-3">
                  <span className="px-3 py-1 bg-bole-100 text-bole-700 rounded-full text-sm font-fira">{project.category}</span>
                  <span className="px-3 py-1 bg-terracotta-light/30 text-terracotta-dark rounded-full text-sm font-fira">{project.year}</span>
                </div>
                <h3 className="text-2xl font-cardo font-bold text-bole-800 mb-2">{project.title}</h3>
                <p className="text-bole-600 font-fira">{project.desc}</p>
              </div>
            </motion.div>))}
          </div>
        </div>
      </section>
    </div>
  );
}