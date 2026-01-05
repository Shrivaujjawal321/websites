"use client";

import { motion } from "framer-motion";
import { Building2, MapPin, Square } from "lucide-react";

export default function PortfolioPage() {
  const projects = [
    {
      id: 1,
      title: "Modern Residential Villa",
      category: "Residential",
      location: "Saket, Delhi",
      area: "3,500 sq.ft",
      year: "2024",
      description: "A contemporary residential design featuring clean lines, open spaces, and sustainable materials. This project showcases our commitment to modern living with thoughtful integration of indoor and outdoor spaces.",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    },
    {
      id: 2,
      title: "Healthcare Center Expansion",
      category: "Healthcare",
      location: "South Delhi",
      area: "12,000 sq.ft",
      year: "2023",
      description: "Complete renovation and expansion of a medical facility, incorporating advanced healthcare design principles while maintaining a welcoming, patient-centric environment.",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
    },
    {
      id: 3,
      title: "Eco-Friendly Office Complex",
      category: "Sustainable",
      location: "Gurugram",
      area: "25,000 sq.ft",
      year: "2023",
      description: "Award-winning sustainable office building featuring green roofs, solar panels, rainwater harvesting, and natural ventilation systems. IGBC Gold certified.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    },
    {
      id: 4,
      title: "Luxury Apartment Interiors",
      category: "Residential",
      location: "Greater Kailash",
      area: "2,800 sq.ft",
      year: "2024",
      description: "High-end residential interiors combining classical elegance with modern functionality. Custom millwork and curated materials throughout.",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
    },
    {
      id: 5,
      title: "Community Health Center",
      category: "Healthcare",
      location: "Noida",
      area: "8,500 sq.ft",
      year: "2022",
      description: "Accessible community healthcare facility designed with emphasis on patient flow, natural lighting, and healing environments.",
      image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&h=600&fit=crop",
    },
    {
      id: 6,
      title: "Sustainable Residence",
      category: "Sustainable",
      location: "Vasant Kunj",
      area: "4,200 sq.ft",
      year: "2022",
      description: "Net-zero energy residence featuring passive solar design, geothermal heating, and locally sourced materials. Winner of HUDCO Design Award 2020.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
    },
  ];

  const categories = ["All", "Residential", "Healthcare", "Sustainable"];

  return (
    <div className="w-full pt-20">
      {/* Hero Section */}
      <section className="relative py-32 bg-charcoal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-display text-5xl md:text-7xl text-white mb-6 tracking-wider">
              OUR PORTFOLIO
            </h1>
            <p className="font-sans text-xl md:text-2xl text-smoke max-w-3xl mx-auto">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-12 bg-charcoal-800 border-y border-smoke/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-3 font-sans text-sm font-semibold uppercase tracking-wider bg-charcoal text-white border border-smoke/20 hover:bg-white hover:text-charcoal transition-all duration-300"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-charcoal-800 border border-smoke/20 overflow-hidden hover:border-smoke/40 transition-all duration-300"
              >
                {/* Project Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-charcoal/90 px-4 py-2 border border-smoke/20">
                    <span className="font-sans text-xs font-semibold text-white uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-8">
                  <h3 className="font-display text-2xl md:text-3xl text-white mb-4 tracking-wide">
                    {project.title}
                  </h3>

                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="flex items-center gap-2 text-smoke/80">
                      <MapPin size={16} />
                      <span className="font-sans text-sm">{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-smoke/80">
                      <Square size={16} />
                      <span className="font-sans text-sm">{project.area}</span>
                    </div>
                    <div className="flex items-center gap-2 text-smoke/80">
                      <Building2 size={16} />
                      <span className="font-sans text-sm">{project.year}</span>
                    </div>
                  </div>

                  <p className="font-sans text-smoke/80 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-charcoal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4 tracking-wider">
              BY THE NUMBERS
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "118+", label: "Total Projects" },
              { number: "87,845", label: "Sq.ft Completed" },
              { number: "16+", label: "Years Experience" },
              { number: "3", label: "Awards Won" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-charcoal p-8 border border-smoke/20"
              >
                <div className="font-display text-4xl md:text-5xl text-white mb-2">
                  {stat.number}
                </div>
                <div className="font-sans text-sm text-smoke uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-charcoal-800 p-12 border border-smoke/20 text-center"
          >
            <div className="mb-8">
              <svg className="w-12 h-12 text-smoke/40 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            <p className="font-sans text-xl md:text-2xl text-white/90 leading-relaxed mb-8 italic">
              Working with Gaurav Kapoor Building Designers was an exceptional experience. Their attention to detail and understanding of our vision resulted in a space that exceeded our expectations.
            </p>
            <div className="border-t border-smoke/20 pt-6">
              <p className="font-sans font-semibold text-white mb-1">Satisfied Client</p>
              <p className="font-sans text-sm text-smoke/80">Residential Project, Saket</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-charcoal-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl text-white mb-6 tracking-wider">
              LET&apos;S CREATE YOUR PROJECT
            </h2>
            <p className="font-sans text-lg text-smoke mb-12">
              Ready to transform your vision into reality? Contact us to discuss your project.
            </p>
            <a
              href="/contact"
              className="inline-block px-10 py-5 bg-white text-charcoal font-sans font-bold rounded-sm hover:bg-smoke hover:text-white transition-all duration-300 text-lg uppercase tracking-wider"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
