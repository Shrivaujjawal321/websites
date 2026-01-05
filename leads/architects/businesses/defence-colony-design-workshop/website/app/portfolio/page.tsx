"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, ArrowRight } from "lucide-react";

function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 bg-dark text-white overflow-hidden">
      <AnimatedGridPattern
        width={60}
        height={60}
        numSquares={40}
        maxOpacity={0.2}
        duration={3}
        className="text-primary"
      />
      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
            Our Portfolio
          </h1>
          <p className="text-xl text-gray-300">
            Explore our recent projects showcasing innovation and excellence
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const projects = [
    {
      title: "Modern Hospitality Complex",
      category: "Hospitality Design",
      location: "Shahdara, Delhi",
      year: "2023",
      description:
        "A contemporary hospitality space designed to create memorable guest experiences while maximizing operational efficiency.",
      image: "🏨",
      size: "15,000 sq.ft",
    },
    {
      title: "Educational Campus Development",
      category: "Educational Spaces",
      location: "Delhi NCR",
      year: "2022",
      description:
        "Comprehensive educational facility featuring innovative learning spaces that foster creativity and collaboration.",
      image: "🏫",
      size: "25,000 sq.ft",
    },
    {
      title: "Luxury Residential Villa",
      category: "Residential Design",
      location: "Shahdara",
      year: "2023",
      description:
        "An elegant residential design that seamlessly blends modern aesthetics with functional living spaces.",
      image: "🏡",
      size: "8,000 sq.ft",
    },
    {
      title: "Corporate Office Renovation",
      category: "Commercial",
      location: "Delhi",
      year: "2022",
      description:
        "Transformation of a traditional office space into a modern, collaborative work environment.",
      image: "🏢",
      size: "12,000 sq.ft",
    },
    {
      title: "Community Center Design",
      category: "Institutional",
      location: "Delhi NCR",
      year: "2021",
      description:
        "A welcoming community space designed to serve diverse functions while promoting social interaction.",
      image: "🏛️",
      size: "10,000 sq.ft",
    },
    {
      title: "Boutique Hotel Design",
      category: "Hospitality Design",
      location: "Shahdara",
      year: "2023",
      description:
        "Intimate boutique hotel design combining luxury amenities with personalized guest experiences.",
      image: "🏨",
      size: "18,000 sq.ft",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-gradient-to-br from-gray-50 to-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 bg-gradient-to-br from-primary/20 to-apricot/20 flex items-center justify-center overflow-hidden">
                <div className="text-8xl transform group-hover:scale-110 transition-transform duration-300">
                  {project.image}
                </div>
                <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {project.year}
                </div>
              </div>
              <div className="p-6">
                <div className="text-sm text-primary font-semibold mb-2">
                  {project.category}
                </div>
                <h3 className="text-2xl font-heading font-bold text-dark mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="space-y-2 text-sm text-gray-500">
                  <div className="flex items-center space-x-2">
                    <MapPin size={16} className="text-primary" />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar size={16} className="text-primary" />
                    <span>{project.size}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    {
      value: "128+",
      label: "Projects Completed",
      description: "Across diverse categories",
    },
    {
      value: "65,926",
      label: "Square Feet",
      description: "Of designed space",
    },
    {
      value: "12",
      label: "Years",
      description: "Of architectural excellence",
    },
    {
      value: "3",
      label: "Awards",
      description: "For design innovation",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary to-apricot text-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Our Impact
          </h2>
          <p className="text-xl text-white/90">
            Numbers that reflect our commitment to excellence
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-5xl font-heading font-bold mb-2">{stat.value}</div>
              <div className="text-lg font-semibold mb-1">{stat.label}</div>
              <div className="text-sm text-white/80">{stat.description}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoriesSection() {
  const categories = [
    { name: "Residential", count: 51, color: "from-primary/20 to-primary/5" },
    { name: "Commercial", count: 38, color: "from-apricot/20 to-apricot/5" },
    { name: "Institutional", count: 25, color: "from-primary/20 to-apricot/20" },
    { name: "Hospitality", count: 14, color: "from-apricot/20 to-primary/5" },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark mb-4">
            Project Categories
          </h2>
          <p className="text-lg text-gray-600">
            Diverse expertise across multiple architectural domains
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gradient-to-br ${category.color} p-6 rounded-lg text-center`}
            >
              <div className="text-4xl font-heading font-bold text-primary mb-2">
                {category.count}
              </div>
              <div className="text-lg font-semibold text-dark">{category.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 bg-dark text-white">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
            Let's collaborate to create something exceptional that stands the test of time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white font-semibold text-lg px-8 py-6"
            >
              <Link href="/contact">
                Get Started
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-apricot text-apricot hover:bg-apricot/10 font-semibold text-lg px-8 py-6"
            >
              <Link href="/services">View Services</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function PortfolioPage() {
  return (
    <>
      <HeroSection />
      <ProjectsSection />
      <StatsSection />
      <CategoriesSection />
      <CTASection />
    </>
  );
}
