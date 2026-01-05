"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function ServicesPage() {
  const services = [
    {
      title: "Hospitality Design",
      description:
        "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Greater Kailash Architect & Associates.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      features: [
        "Hotel and resort design",
        "Restaurant and café planning",
        "Guest experience optimization",
        "Brand identity integration",
        "Sustainable hospitality solutions",
      ],
    },
    {
      title: "Landscape Architecture",
      description:
        "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Greater Kailash Architect & Associates.",
      image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=80",
      features: [
        "Garden and park design",
        "Urban landscape planning",
        "Hardscape and softscape integration",
        "Sustainable landscape solutions",
        "Water feature design",
      ],
    },
    {
      title: "Interior Architecture",
      description:
        "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Greater Kailash Architect & Associates.",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
      features: [
        "Space planning and optimization",
        "Material and finish selection",
        "Furniture and fixture design",
        "Lighting design",
        "Custom millwork and detailing",
      ],
    },
  ];

  const process = [
    {
      step: "01",
      title: "Consultation",
      description:
        "We begin with a comprehensive consultation to understand your vision, requirements, and budget.",
    },
    {
      step: "02",
      title: "Concept Development",
      description:
        "Our team creates initial design concepts with sketches, mood boards, and preliminary plans.",
    },
    {
      step: "03",
      title: "Design Development",
      description:
        "We refine the chosen concept with detailed drawings, 3D visualizations, and material specifications.",
    },
    {
      step: "04",
      title: "Documentation",
      description:
        "Complete technical documentation including construction drawings and specifications.",
    },
    {
      step: "05",
      title: "Project Coordination",
      description:
        "We coordinate with contractors and supervise construction to ensure quality execution.",
    },
    {
      step: "06",
      title: "Completion",
      description:
        "Final walkthrough and handover with comprehensive documentation and support.",
    },
  ];

  const deliverables = [
    "Comprehensive design documentation",
    "3D visualizations and renderings",
    "Project coordination and supervision",
    "Material and finish specifications",
    "Construction drawings and details",
    "Post-completion support",
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-aqua-light/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-dark mb-6">
              Our Services
            </h1>
            <p className="text-xl text-dark-light font-body">
              Comprehensive architectural services tailored to meet your unique
              requirements and transform your vision into reality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <h2 className="text-4xl font-bold text-dark mb-4">
                    {service.title}
                  </h2>
                  <p className="text-dark-light font-body mb-6 text-lg">
                    {service.description}
                  </p>

                  <h3 className="text-xl font-semibold text-dark mb-4">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-dark-light font-body"
                      >
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-primary" />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-heading font-semibold"
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-aqua-light/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
              Our Process
            </h2>
            <p className="text-xl text-dark-light font-body max-w-2xl mx-auto">
              A systematic approach to ensure your project is delivered with
              excellence at every stage
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-lg relative"
              >
                <div className="text-6xl font-bold text-primary/10 absolute top-4 right-4">
                  {item.step}
                </div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-dark mb-3">
                    {item.title}
                  </h3>
                  <p className="text-dark-light font-body">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">
                What You Get
              </h2>
              <p className="text-xl text-dark-light font-body">
                Comprehensive deliverables for your architectural project
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {deliverables.map((deliverable, index) => (
                <motion.div
                  key={deliverable}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 p-6 bg-gradient-to-br from-primary-50 to-aqua-light/10 rounded-xl"
                >
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-dark font-body text-lg pt-1">
                    {deliverable}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
              Start Your Project Today
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-primary-200 font-body">
              Contact us to discuss your requirements and get a free consultation.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-heading font-semibold text-lg"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
