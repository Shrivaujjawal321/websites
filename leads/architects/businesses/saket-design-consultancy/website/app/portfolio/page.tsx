"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Calendar, Maximize2 } from "lucide-react";

const categories = ["All", "Commercial", "Residential", "Heritage", "Urban Planning"];

const projects = [
  {
    title: "Modern Corporate Headquarters",
    category: "Commercial",
    location: "South Extension, Delhi",
    year: "2023",
    area: "15,000 sq.ft",
    description: "A contemporary office space designed to promote collaboration and productivity.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
  },
  {
    title: "Luxury Residential Villa",
    category: "Residential",
    location: "Vasant Vihar, Delhi",
    year: "2023",
    area: "8,500 sq.ft",
    description: "Elegant villa combining modern aesthetics with sustainable living principles.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
  },
  {
    title: "Historic Building Restoration",
    category: "Heritage",
    location: "Old Delhi",
    year: "2022",
    area: "12,000 sq.ft",
    description: "Careful restoration preserving architectural heritage while adding modern amenities.",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop",
  },
  {
    title: "Mixed-Use Urban Development",
    category: "Urban Planning",
    location: "Gurgaon",
    year: "2022",
    area: "45,000 sq.ft",
    description: "Integrated development combining residential, commercial, and public spaces.",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=600&fit=crop",
  },
  {
    title: "Boutique Retail Complex",
    category: "Commercial",
    location: "Connaught Place, Delhi",
    year: "2021",
    area: "10,000 sq.ft",
    description: "Premium retail space designed to enhance customer experience and brand presence.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
  },
  {
    title: "Contemporary Apartment Complex",
    category: "Residential",
    location: "Greater Kailash, Delhi",
    year: "2021",
    area: "25,000 sq.ft",
    description: "Modern residential tower offering luxury living with sustainable features.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
  },
  {
    title: "Heritage Museum Conversion",
    category: "Heritage",
    location: "Central Delhi",
    year: "2020",
    area: "18,000 sq.ft",
    description: "Transforming a historic structure into a contemporary cultural space.",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&h=600&fit=crop",
  },
  {
    title: "Smart City District Plan",
    category: "Urban Planning",
    location: "Noida",
    year: "2020",
    area: "100,000 sq.ft",
    description: "Comprehensive urban planning for a sustainable smart city neighborhood.",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
  },
  {
    title: "Tech Campus Design",
    category: "Commercial",
    location: "Cyber City, Gurgaon",
    year: "2019",
    area: "35,000 sq.ft",
    description: "Innovative workspace designed for technology companies and startups.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
  },
  {
    title: "Eco-Friendly Farmhouse",
    category: "Residential",
    location: "Delhi NCR",
    year: "2019",
    area: "6,000 sq.ft",
    description: "Sustainable farmhouse design integrating with natural landscape.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
  },
  {
    title: "Colonial Era Bungalow Restoration",
    category: "Heritage",
    location: "Lutyens Delhi",
    year: "2018",
    area: "9,000 sq.ft",
    description: "Meticulous restoration of a colonial-era bungalow to its former glory.",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop",
  },
  {
    title: "Waterfront Promenade Development",
    category: "Urban Planning",
    location: "Yamuna Riverfront, Delhi",
    year: "2018",
    area: "75,000 sq.ft",
    description: "Public space planning creating vibrant community waterfront area.",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=600&fit=crop",
  },
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter((project) => project.category === selectedCategory);

  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-raisin-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-lora font-bold text-cream mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-gold font-barlow max-w-3xl mx-auto">
              Explore our diverse range of architectural projects across commercial, residential, heritage, and urban planning sectors
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-raisin-dark sticky top-20 z-40 border-b border-raisin-light/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-barlow font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gold text-raisin-dark"
                    : "bg-raisin-black text-cream border border-raisin-light/20 hover:border-gold/50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-raisin-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group bg-raisin-dark border border-raisin-light/20 rounded-lg overflow-hidden hover:border-gold/50 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-raisin-black via-raisin-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-gold text-raisin-dark px-3 py-1 rounded-full text-sm font-barlow font-semibold">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-lora font-bold text-cream mb-3 group-hover:text-gold transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-cream/70 font-barlow mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-cream/60 text-sm font-barlow">
                      <MapPin size={16} className="mr-2 text-gold" />
                      {project.location}
                    </div>
                    <div className="flex items-center text-cream/60 text-sm font-barlow">
                      <Calendar size={16} className="mr-2 text-gold" />
                      {project.year}
                    </div>
                    <div className="flex items-center text-cream/60 text-sm font-barlow">
                      <Maximize2 size={16} className="mr-2 text-gold" />
                      {project.area}
                    </div>
                  </div>

                  <button className="w-full bg-raisin-black border border-raisin-light/20 text-cream px-4 py-2 rounded-md font-barlow font-medium hover:bg-gold hover:text-raisin-dark hover:border-gold transition-all duration-300">
                    View Details
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* No results message */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-cream/70 font-barlow text-lg">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-raisin-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-lora font-bold text-cream mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-cream/70 font-barlow">
              Numbers that reflect our commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Total Projects", value: "80+" },
              { label: "Years of Experience", value: "19" },
              { label: "Total Area Designed", value: "102,820 sq.ft" },
              { label: "Awards Won", value: "5" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-raisin-black border border-raisin-light/20 p-6 rounded-lg"
              >
                <div className="text-4xl md:text-5xl font-lora font-bold text-gold mb-2">
                  {stat.value}
                </div>
                <div className="text-cream/70 font-barlow">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-raisin-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-lora font-bold text-cream mb-6">
              Let's Build Your Vision
            </h2>
            <p className="text-xl text-cream/70 font-barlow mb-8">
              Ready to start your architectural journey? We're here to help transform your ideas into reality.
            </p>
            <a
              href="/contact"
              className="bg-gold text-raisin-dark px-10 py-5 rounded-md font-barlow font-semibold text-lg hover:bg-gold-light transition-all duration-300 inline-block"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
