"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Landmark, ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Landscape Architecture",
    description:
      "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Skyline Design Studio.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Sustainable landscape solutions",
      "Site analysis and planning",
      "Material selection and specification",
    ],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
  },
  {
    icon: Landmark,
    title: "Heritage Conservation",
    description:
      "Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Skyline Design Studio.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Historical building restoration",
      "Conservation planning",
      "Documentation and research",
    ],
    image: "https://images.unsplash.com/photo-1464817739973-0128fe77aaa1?w=800&h=600&fit=crop",
  },
];

const process = [
  {
    step: "01",
    title: "Consultation",
    description: "We begin with a thorough understanding of your vision, requirements, and project goals.",
  },
  {
    step: "02",
    title: "Concept Development",
    description: "Our team creates innovative design concepts that align with your objectives and budget.",
  },
  {
    step: "03",
    title: "Design & Documentation",
    description: "Detailed plans, 3D visualizations, and comprehensive documentation are prepared.",
  },
  {
    step: "04",
    title: "Execution & Delivery",
    description: "We oversee project implementation ensuring quality and timely completion.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-accent mb-6">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="font-body text-xl text-accent-dark leading-relaxed">
              Comprehensive architectural services tailored to meet your unique requirements with expertise and innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20 bg-secondary-light">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <service.icon className="text-primary mb-6" size={56} />
                  <h2 className="font-heading text-4xl md:text-5xl font-bold text-accent mb-6">
                    {service.title}
                  </h2>
                  <p className="font-body text-accent-dark text-lg leading-relaxed mb-8">
                    {service.description}
                  </p>

                  <h3 className="font-heading text-2xl font-bold text-accent mb-4">
                    What We Deliver
                  </h3>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={20} />
                        <span className="font-body text-accent-dark">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <div className="relative h-[500px] rounded-2xl overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-accent mb-4">
              Our Process
            </h2>
            <p className="font-body text-accent-dark text-lg max-w-2xl mx-auto">
              A systematic approach to delivering exceptional results
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <div className="bg-secondary-light p-8 rounded-2xl border border-primary/20 hover:border-primary transition-all duration-300 h-full">
                  <div className="font-heading text-6xl font-bold text-primary/20 mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-accent mb-4">
                    {item.title}
                  </h3>
                  <p className="font-body text-accent-dark leading-relaxed">
                    {item.description}
                  </p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="text-primary/30" size={32} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-secondary-light">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-accent mb-6">
                Why Choose Skyline Design Studio?
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-heading text-2xl font-bold text-primary mb-2">
                    22 Years of Excellence
                  </h3>
                  <p className="font-body text-accent-dark leading-relaxed">
                    Over two decades of delivering exceptional architectural solutions in Nehru Place and beyond.
                  </p>
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold text-primary mb-2">
                    Expert Team
                  </h3>
                  <p className="font-body text-accent-dark leading-relaxed">
                    Our team of 4 professionals brings diverse expertise and unwavering commitment to every project.
                  </p>
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold text-primary mb-2">
                    Proven Track Record
                  </h3>
                  <p className="font-body text-accent-dark leading-relaxed">
                    110+ successfully completed projects across residential and commercial sectors.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] rounded-2xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=800&fit=crop"
                alt="Why Choose Us"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <motion.h2
            className="font-heading text-4xl md:text-5xl font-bold text-secondary mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Start Your Project Today
          </motion.h2>
          <motion.p
            className="font-body text-xl text-secondary/80 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Contact us to discuss your requirements and get a free consultation.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary-light text-accent px-8 py-4 rounded-lg font-body font-semibold transition-all duration-300 group"
            >
              Contact Us
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
