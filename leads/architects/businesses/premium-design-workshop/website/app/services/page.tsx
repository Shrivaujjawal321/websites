"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { Building, Leaf, Landmark, Users, ArrowRight, CheckCircle } from "lucide-react";

const services = [
  {
    title: "Sustainable Architecture",
    icon: Leaf,
    description: "Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support",
    ],
    process: [
      "Consultation: Understand your requirements, budget, and timeline",
      "Concept Development: Create initial designs and options",
      "Design Development: Refine selected concept with details",
      "Documentation: Prepare construction drawings and specs",
      "Execution Support: Coordinate with contractors and supervise",
    ],
    idealFor: "Organizations committed to environmental responsibility",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=600&fit=crop",
  },
  {
    title: "Commercial Spaces",
    icon: Building,
    description: "Create dynamic commercial environments that inspire productivity and reflect corporate values.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support",
    ],
    process: [
      "Consultation: Understand your requirements, budget, and timeline",
      "Concept Development: Create initial designs and options",
      "Design Development: Refine selected concept with details",
      "Documentation: Prepare construction drawings and specs",
      "Execution Support: Coordinate with contractors and supervise",
    ],
    idealFor: "Businesses seeking functional, brand-aligned workspaces",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
  },
  {
    title: "Urban Planning",
    icon: Users,
    description: "Shape communities through strategic urban design that promotes livability, connectivity, and sustainable growth.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support",
    ],
    process: [
      "Consultation: Understand your requirements, budget, and timeline",
      "Concept Development: Create initial designs and options",
      "Design Development: Refine selected concept with details",
      "Documentation: Prepare construction drawings and specs",
      "Execution Support: Coordinate with contractors and supervise",
    ],
    idealFor: "Government bodies, developers, and communities",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=600&fit=crop",
  },
  {
    title: "Heritage Conservation",
    icon: Landmark,
    description: "Preserve architectural heritage while adapting historic structures for contemporary use and relevance.",
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Technical drawings and specifications",
      "Project coordination and supervision",
      "Post-completion support",
    ],
    process: [
      "Consultation: Understand your requirements, budget, and timeline",
      "Concept Development: Create initial designs and options",
      "Design Development: Refine selected concept with details",
      "Documentation: Prepare construction drawings and specs",
      "Execution Support: Coordinate with contractors and supervise",
    ],
    idealFor: "Property owners of historic buildings and conservation bodies",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
  },
];

const beams = [
  {
    path: "M269 220.5H16.5C10.9772 220.5 6.5 224.977 6.5 230.5V398.5",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["0%", "0%", "200%"],
        x2: ["0%", "0%", "180%"],
        y1: ["80%", "0%", "0%"],
        y2: ["100%", "20%", "20%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 6.5, cy: 398.5, r: 6 },
      { cx: 269, cy: 220.5, r: 6 }
    ]
  },
  {
    path: "M568 200H841C846.523 200 851 195.523 851 190V40",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["20%", "100%", "100%"],
        x2: ["0%", "90%", "90%"],
        y1: ["80%", "80%", "-20%"],
        y2: ["100%", "100%", "0%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 851, cy: 34, r: 6.5 },
      { cx: 568, cy: 200, r: 6 }
    ]
  },
];

const gradientColors = {
  start: "#6082B6",
  middle: "#4A6FA5",
  end: "#3D5A8C"
};

const approachItems = [
  {
    title: "Client-Centric Design",
    description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
  },
  {
    title: "Technical Excellence",
    description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
  },
  {
    title: "Collaborative Process",
    description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
  },
  {
    title: "Quality Assurance",
    description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
  },
];

const stats = [
  { value: "74+", label: "Total Projects" },
  { value: "29", label: "Residential" },
  { value: "22", label: "Commercial" },
  { value: "14", label: "Institutional" },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section with Pulse Beams */}
      <PulseBeams
        beams={beams}
        gradientColors={gradientColors}
        className="bg-glaucous-dark min-h-[60vh] h-auto py-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center text-white"
        >
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            Our Services
          </h1>
          <p className="font-body text-xl md:text-2xl text-glaucous-100 max-w-3xl mx-auto">
            From concept to completion, we deliver excellence at every stage
          </p>
        </motion.div>
      </PulseBeams>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 max-w-4xl mx-auto"
          >
            <p className="font-body text-lg text-glaucous-600 leading-relaxed">
              At Premium Design Workshop, we offer a complete range of architectural services tailored to meet diverse project requirements. With 20 years of experience and 74+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Detailed Services */}
      {services.map((service, index) => (
        <section
          key={service.title}
          className={`py-20 ${index % 2 === 0 ? "bg-glaucous-50" : "bg-white"}`}
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
              index % 2 === 1 ? "lg:flex-row-reverse" : ""
            }`}>
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={index % 2 === 1 ? "lg:order-2" : ""}
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`space-y-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <div className="w-16 h-16 bg-glaucous-primary rounded-xl flex items-center justify-center mb-4">
                  <service.icon className="text-white" size={32} />
                </div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold text-glaucous-dark">
                  {service.title}
                </h2>
                <p className="font-body text-lg text-glaucous-600 leading-relaxed">
                  {service.description}
                </p>

                <div>
                  <h3 className="font-heading text-2xl font-bold text-glaucous-dark mb-4">
                    What We Deliver
                  </h3>
                  <ul className="space-y-2">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="text-glaucous-primary flex-shrink-0 mt-1" size={20} />
                        <span className="font-body text-glaucous-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-heading text-2xl font-bold text-glaucous-dark mb-4">
                    Our Process
                  </h3>
                  <ol className="space-y-2">
                    {service.process.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="font-heading font-bold text-glaucous-primary flex-shrink-0">
                          {idx + 1}.
                        </span>
                        <span className="font-body text-glaucous-600">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="p-6 bg-glaucous-100 rounded-xl">
                  <h4 className="font-heading text-lg font-bold text-glaucous-dark mb-2">
                    Ideal For
                  </h4>
                  <p className="font-body text-glaucous-600">{service.idealFor}</p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-glaucous-primary text-white rounded-lg hover:bg-glaucous-dark transition-all duration-300 font-body font-medium shadow-lg hover:shadow-xl hover:-translate-y-1"
                >
                  Discuss Your {service.title} Project
                  <ArrowRight size={20} />
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* Our Approach */}
      <section className="py-20 bg-glaucous-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Our Approach
            </h2>
            <p className="font-body text-lg text-glaucous-100 max-w-3xl mx-auto">
              How we ensure exceptional results on every project
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {approachItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-glaucous-600/30 backdrop-blur-sm rounded-2xl border border-glaucous-500/30"
              >
                <h3 className="font-heading text-2xl font-bold text-glaucous-light mb-3">
                  {item.title}
                </h3>
                <p className="font-body text-glaucous-100 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-glaucous-dark mb-4">
              Project Statistics
            </h2>
            <p className="font-body text-lg text-glaucous-600">
              Our experience across diverse project types
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 bg-glaucous-50 rounded-xl"
              >
                <div className="font-heading text-5xl font-bold text-glaucous-primary mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-glaucous-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="font-body text-lg text-glaucous-600">
              <span className="font-bold text-glaucous-dark">Total Area:</span> 80,022 sq.ft completed
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-glaucous-primary to-glaucous-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Ready to Begin?
            </h2>
            <p className="font-body text-xl text-glaucous-100 mb-8">
              Tell us about your project and let&apos;s explore how we can help bring your vision to life.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-5 bg-white text-glaucous-primary rounded-lg hover:bg-glaucous-50 transition-all duration-300 font-body font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1"
            >
              Get a Free Consultation
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
