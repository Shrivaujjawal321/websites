"use client";
import { motion } from "framer-motion";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Building2, Home, Hotel, Trees, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
      title: "Commercial Spaces",
      description: "Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Deepa Malhotra Urban Designers.",
      features: [
        "Office Buildings & Corporate Headquarters",
        "Retail Spaces & Shopping Centers",
        "Mixed-Use Developments",
        "Industrial & Warehouse Facilities",
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Sustainability consulting",
      ],
    },
    {
      icon: Home,
      title: "Residential Design",
      description: "Professional residential design services delivered with expertise, innovation, and attention to detail that defines Deepa Malhotra Urban Designers.",
      features: [
        "Single-Family Homes",
        "Multi-Unit Residential Complexes",
        "Luxury Villas & Estates",
        "Residential Renovations",
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Interior design integration",
      ],
    },
    {
      icon: Hotel,
      title: "Hospitality Design",
      description: "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Deepa Malhotra Urban Designers.",
      features: [
        "Hotels & Resorts",
        "Restaurants & Cafes",
        "Event Venues",
        "Boutique Hotels",
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Brand identity integration",
      ],
    },
    {
      icon: Trees,
      title: "Landscape Architecture",
      description: "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Deepa Malhotra Urban Designers.",
      features: [
        "Site Planning & Analysis",
        "Garden & Park Design",
        "Urban Landscaping",
        "Sustainable Landscape Solutions",
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Ecological impact assessment",
      ],
    },
  ];

  const teamMembers = [
    {
      id: 1,
      name: "Deepa Malhotra",
      designation: "Principal Architect",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    },
    {
      id: 2,
      name: "Design Lead",
      designation: "Senior Designer",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    },
    {
      id: 3,
      name: "Project Manager",
      designation: "Operations Head",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    },
    {
      id: 4,
      name: "Technical Lead",
      designation: "CAD Specialist",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    },
  ];

  const process = [
    {
      step: "01",
      title: "Consultation",
      description: "Initial meeting to understand your vision, requirements, and project scope",
    },
    {
      step: "02",
      title: "Concept Development",
      description: "Creating initial design concepts and exploring various possibilities",
    },
    {
      step: "03",
      title: "Design Refinement",
      description: "Refining chosen concept with detailed drawings and 3D visualizations",
    },
    {
      step: "04",
      title: "Documentation",
      description: "Preparing comprehensive construction documents and specifications",
    },
    {
      step: "05",
      title: "Project Supervision",
      description: "Overseeing construction to ensure design intent is perfectly executed",
    },
  ];

  return (
    <div className="w-full pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-midnight-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="font-outfit font-bold text-5xl md:text-6xl text-white mb-6">
              Our Services
            </h1>
            <p className="font-source text-xl text-steel-300 max-w-3xl mx-auto">
              Comprehensive architectural services tailored to meet your unique requirements.
            </p>
          </motion.div>

          {/* Team Section with Animated Tooltip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <h3 className="font-outfit font-semibold text-2xl text-white mb-6">
              Meet Our Team
            </h3>
            <AnimatedTooltip items={teamMembers} className="mb-8" />
            <p className="font-source text-steel-400 text-center max-w-2xl">
              Hover over team members to learn more about our dedicated professionals
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-midnight-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-midnight-800 rounded-2xl p-8 md:p-12 border border-steel-800/30"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-xl bg-steel-700 flex items-center justify-center">
                        <service.icon className="w-8 h-8 text-white" />
                      </div>
                      <h2 className="font-outfit font-bold text-3xl text-white">
                        {service.title}
                      </h2>
                    </div>
                    <p className="font-source text-steel-300 text-lg mb-6">
                      {service.description}
                    </p>

                    <div className="mb-6">
                      <h3 className="font-outfit font-semibold text-xl text-white mb-4">
                        Service Areas
                      </h3>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-steel-400 mt-1 flex-shrink-0" />
                            <span className="font-source text-steel-300">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-outfit font-semibold text-xl text-white mb-4">
                      What We Deliver
                    </h3>
                    <ul className="space-y-3 mb-6">
                      {service.deliverables.map((deliverable, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <div className="w-2 h-2 rounded-full bg-steel-500 mt-2 flex-shrink-0" />
                          <span className="font-source text-steel-300">{deliverable}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="bg-midnight-900 rounded-xl p-6 border border-steel-800/30">
                      <h4 className="font-outfit font-semibold text-lg text-white mb-3">
                        Get Started
                      </h4>
                      <p className="font-source text-steel-400 mb-4">
                        Ready to discuss your {service.title.toLowerCase()} project?
                      </p>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 bg-steel-600 hover:bg-steel-500 text-white px-6 py-3 rounded-lg transition-all font-source font-semibold"
                      >
                        Contact Us <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-midnight-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-outfit font-bold text-4xl text-white mb-4">
              Our Process
            </h2>
            <p className="font-source text-steel-300 text-lg max-w-2xl mx-auto">
              A structured approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-midnight-800 rounded-xl p-6 border border-steel-800/30 hover:border-steel-600/50 transition-all hover:-translate-y-2"
              >
                <div className="font-outfit font-bold text-4xl text-steel-600 mb-4">
                  {item.step}
                </div>
                <h3 className="font-outfit font-semibold text-xl text-white mb-3">
                  {item.title}
                </h3>
                <p className="font-source text-steel-400 text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-steel-700">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-4 text-center"
        >
          <h2 className="font-outfit font-bold text-4xl text-midnight-900 mb-6">
            Start Your Project Today
          </h2>
          <p className="font-source text-xl text-midnight-800 mb-8">
            Contact us to discuss your requirements and get a free consultation.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-midnight-900 hover:bg-midnight-800 text-white px-8 py-4 rounded-lg transition-all font-source font-semibold text-lg"
          >
            Get Free Consultation <ArrowRight size={20} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
