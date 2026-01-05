"use client";

import { motion } from "framer-motion";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MapPin, Calendar, Ruler } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      title: "Modern Residential Complex",
      category: "Residential",
      location: "Noida Sector 18",
      year: "2024",
      area: "45,000 sq.ft",
      description:
        "A contemporary residential development featuring sustainable design principles and modern amenities.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
    },
    {
      title: "Corporate Office Tower",
      category: "Commercial",
      location: "Delhi NCR",
      year: "2023",
      area: "75,000 sq.ft",
      description:
        "State-of-the-art office space designed to foster collaboration and productivity in a modern work environment.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    },
    {
      title: "Boutique Hotel Design",
      category: "Hospitality",
      location: "Greater Noida",
      year: "2023",
      area: "35,000 sq.ft",
      description:
        "Luxury boutique hotel combining traditional aesthetics with contemporary hospitality standards.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    },
    {
      title: "Educational Institution",
      category: "Institutional",
      location: "Noida",
      year: "2022",
      area: "60,000 sq.ft",
      description:
        "Modern educational facility designed to enhance learning experiences through innovative spatial design.",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
    },
    {
      title: "Landscape Garden Project",
      category: "Landscape",
      location: "Noida Sector 18",
      year: "2024",
      area: "25,000 sq.ft",
      description:
        "Sustainable landscape design integrating native plants and water-efficient irrigation systems.",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&h=600&fit=crop",
    },
    {
      title: "Mixed-Use Development",
      category: "Commercial",
      location: "Delhi",
      year: "2022",
      area: "98,000 sq.ft",
      description:
        "Integrated development combining retail, office, and residential spaces in a cohesive design.",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
    },
  ];

  const categories = ["All", "Residential", "Commercial", "Hospitality", "Institutional", "Landscape"];

  return (
    <>
      {/* Hero Section with Dotted Surface */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-cream pt-16">
        <DottedSurface />
        <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-bitter text-5xl md:text-7xl font-bold text-moss-800 mb-6">
              Our Portfolio
            </h1>
            <p className="font-karla text-xl md:text-2xl text-moss-600 max-w-3xl mx-auto">
              Explore our diverse collection of architectural projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Introduction */}
      <section className="py-20 bg-moss-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <p className="font-karla text-lg text-moss-700 mb-8">
              With over 113 completed projects spanning 313,687 square feet, our portfolio
              showcases our commitment to design excellence across diverse typologies. Each
              project reflects our dedication to creating spaces that inspire, function
              flawlessly, and stand the test of time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-moss/10"
              >
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden bg-moss-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-moss-700 text-cream px-4 py-2 rounded-lg font-karla text-sm font-semibold">
                    {project.category}
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="font-bitter text-2xl font-bold text-moss-800 mb-3 group-hover:text-moss-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-karla text-moss-600 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-moss-600">
                      <MapPin size={16} className="mr-2 flex-shrink-0" />
                      <span className="font-karla">{project.location}</span>
                    </div>
                    <div className="flex items-center text-sm text-moss-600">
                      <Calendar size={16} className="mr-2 flex-shrink-0" />
                      <span className="font-karla">{project.year}</span>
                    </div>
                    <div className="flex items-center text-sm text-moss-600">
                      <Ruler size={16} className="mr-2 flex-shrink-0" />
                      <span className="font-karla">{project.area}</span>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    className="w-full font-karla text-moss-700 hover:text-moss-900 hover:bg-moss-50"
                  >
                    View Project Details →
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-20 bg-moss-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-bitter text-4xl md:text-5xl font-bold text-moss-800 mb-4">
              Our Impact
            </h2>
            <p className="font-karla text-xl text-moss-600">
              A decade of architectural excellence in numbers
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "113+", label: "Projects Completed" },
              { value: "313K", label: "Sq.Ft Designed" },
              { value: "45", label: "Residential Projects" },
              { value: "33", label: "Commercial Projects" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-white p-8 rounded-2xl border border-moss/10"
              >
                <div className="font-bitter text-4xl md:text-5xl font-bold text-moss-700 mb-2">
                  {stat.value}
                </div>
                <div className="font-karla text-moss-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-earth-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <blockquote className="font-karla text-xl md:text-2xl text-earth-800 mb-6 italic">
              "Each project in their portfolio demonstrates exceptional attention to detail and
              a deep understanding of spatial design. They truly transformed our vision into
              reality."
            </blockquote>
            <div className="font-bitter text-earth-700 font-semibold">Client Testimonial</div>
            <div className="font-karla text-earth-600">Commercial Project, 2023</div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-moss-700 text-cream">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-bitter text-4xl md:text-5xl font-bold mb-4">
              Let's Create Your Next Project
            </h2>
            <p className="font-karla text-xl text-cream/90 mb-8 max-w-2xl mx-auto">
              Ready to bring your architectural vision to life? Contact us to discuss your
              project.
            </p>
            <Link href="/contact">
              <Button className="bg-cream hover:bg-cream/90 text-moss-800 font-karla text-lg px-8 py-6">
                Start Your Project
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
