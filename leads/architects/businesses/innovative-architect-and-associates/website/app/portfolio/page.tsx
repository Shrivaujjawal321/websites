"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { Building2, Home, School, MapPin } from "lucide-react";
import Image from "next/image";

export default function PortfolioPage() {
  const projects = [
    {
      id: 1,
      title: "Modern Educational Campus",
      category: "Educational Spaces",
      location: "Shahdara, Delhi",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
      description: "A contemporary learning environment designed to inspire creativity and collaboration.",
      area: "25,000 sq.ft",
      year: "2023",
    },
    {
      id: 2,
      title: "Luxury Residential Interior",
      category: "Interior Architecture",
      location: "Delhi NCR",
      image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&h=600&fit=crop",
      description: "Sophisticated interiors blending traditional elements with modern aesthetics.",
      area: "4,500 sq.ft",
      year: "2023",
    },
    {
      id: 3,
      title: "Boutique Hotel Design",
      category: "Hospitality Design",
      location: "Delhi",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
      description: "Creating memorable guest experiences through thoughtful design and attention to detail.",
      area: "15,000 sq.ft",
      year: "2022",
    },
    {
      id: 4,
      title: "Corporate Office Space",
      category: "Interior Architecture",
      location: "Shahdara",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
      description: "A productive workspace designed to enhance collaboration and employee well-being.",
      area: "8,000 sq.ft",
      year: "2022",
    },
    {
      id: 5,
      title: "Private Residence",
      category: "Residential",
      location: "Delhi NCR",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
      description: "A family home that seamlessly integrates indoor and outdoor living spaces.",
      area: "3,200 sq.ft",
      year: "2021",
    },
    {
      id: 6,
      title: "Restaurant & Bar",
      category: "Hospitality Design",
      location: "Delhi",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
      description: "An inviting dining space that combines ambiance with functionality.",
      area: "6,500 sq.ft",
      year: "2021",
    },
    {
      id: 7,
      title: "School Renovation",
      category: "Educational Spaces",
      location: "Shahdara",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop",
      description: "Transforming an existing facility into a vibrant learning environment.",
      area: "18,000 sq.ft",
      year: "2020",
    },
    {
      id: 8,
      title: "Contemporary Villa",
      category: "Residential",
      location: "Delhi NCR",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
      description: "A modern architectural statement with sustainable design principles.",
      area: "5,800 sq.ft",
      year: "2020",
    },
  ];

  const categories = ["All", "Educational Spaces", "Interior Architecture", "Hospitality Design", "Residential"];

  return (
    <div className="bg-dark min-h-screen">
      {/* Hero Section with Animated Grid Pattern */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-dark z-0">
          <AnimatedGridPattern
            numSquares={30}
            maxOpacity={0.2}
            duration={3}
            repeatDelay={1}
            className={cn(
              "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
              "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-primary/30 stroke-primary/30"
            )}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-heading text-white mb-6">
              Our <span className="text-primary">Portfolio</span>
            </h1>
            <p className="text-xl text-gray-400 font-body max-w-3xl mx-auto">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-16 bg-dark-light border-y border-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Building2, label: "Total Projects", value: "49+" },
              { icon: Home, label: "Residential", value: "19" },
              { icon: Building2, label: "Commercial", value: "14" },
              { icon: School, label: "Institutional", value: "9" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <stat.icon className="w-10 h-10 text-primary mx-auto mb-3" />
                <div className="text-3xl font-heading text-chartreuse mb-1">{stat.value}</div>
                <div className="text-gray-400 font-body text-sm uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="relative h-64 mb-4 overflow-hidden bg-dark-light">
                  <div className="absolute inset-0">
                    <AnimatedGridPattern
                      numSquares={20}
                      maxOpacity={0.15}
                      duration={4}
                      repeatDelay={2}
                      className={cn(
                        "fill-primary/20 stroke-primary/20",
                        "opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      )}
                    />
                  </div>
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={800}
                    height={600}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-body text-sm uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span className="text-gray-500 font-body text-sm">{project.year}</span>
                  </div>

                  <h3 className="text-2xl font-heading text-white group-hover:text-chartreuse transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 font-body leading-relaxed line-clamp-2">{project.description}</p>

                  <div className="flex items-center gap-4 pt-2">
                    <div className="flex items-center gap-1 text-gray-500 font-body text-sm">
                      <MapPin size={16} className="text-primary" />
                      {project.location}
                    </div>
                    <div className="text-gray-500 font-body text-sm">{project.area}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-20 bg-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-heading text-white mb-4">
              Our <span className="text-chartreuse">Impact</span>
            </h2>
            <p className="text-xl text-gray-400 font-body mb-12">
              10 years of architectural excellence in numbers
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="border border-primary/20 p-8">
                <div className="text-5xl font-heading text-primary mb-2">49+</div>
                <div className="text-gray-400 font-body uppercase tracking-wider">Completed Projects</div>
              </div>
              <div className="border border-primary/20 p-8">
                <div className="text-5xl font-heading text-chartreuse mb-2">359,921</div>
                <div className="text-gray-400 font-body uppercase tracking-wider">Square Feet Designed</div>
              </div>
              <div className="border border-primary/20 p-8">
                <div className="text-5xl font-heading text-primary mb-2">4</div>
                <div className="text-gray-400 font-body uppercase tracking-wider">Industry Awards</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-dark via-dark-light to-dark border-t border-primary/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading text-white mb-6">
              Ready to Create Your <span className="text-primary">Masterpiece?</span>
            </h2>
            <p className="text-xl text-gray-400 font-body mb-8">
              Let's collaborate on your next architectural project
            </p>
            <a
              href="/contact"
              className="bg-primary text-dark px-8 py-4 rounded-none font-body font-semibold hover:bg-chartreuse transition-all duration-300 uppercase tracking-wider inline-block"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
