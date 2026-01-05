"use client";

import { motion } from "framer-motion";
import { Boxes } from "@/components/ui/background-boxes";
import { Map, Heart, Building2, CheckCircle2 } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Map,
      title: "Landscape Architecture",
      description:
        "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Innovative Space Designers.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Sustainable design solutions",
        "Site analysis and planning",
      ],
    },
    {
      icon: Heart,
      title: "Healthcare Architecture",
      description:
        "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Innovative Space Designers.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Compliance with healthcare regulations",
        "Patient-centered design approach",
      ],
    },
    {
      icon: Building2,
      title: "Urban Planning",
      description:
        "Professional urban planning services delivered with expertise, innovation, and attention to detail that defines Innovative Space Designers.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Community engagement strategies",
        "Sustainable development planning",
      ],
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section with Background Boxes */}
      <section className="relative h-[500px] w-full overflow-hidden bg-mocha-900 flex flex-col items-center justify-center">
        <div className="absolute inset-0 w-full h-full bg-mocha-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-20 text-center px-4"
        >
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-cream mb-6">
            Our Services
          </h1>
          <p className="font-body text-xl text-cream-dark max-w-3xl mx-auto leading-relaxed">
            Comprehensive architectural services tailored to meet your unique requirements
          </p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, idx) => (
              <ServiceDetail key={idx} {...service} index={idx} reverse={idx % 2 !== 0} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-espresso text-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="font-body text-xl text-cream-dark mb-10 leading-relaxed">
              Contact us to discuss your requirements and get a free consultation.
            </p>
            <a
              href="/contact"
              className="inline-block bg-mocha text-cream px-10 py-5 rounded-lg hover:bg-mocha-600 transition-colors font-body font-medium text-lg"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ServiceDetail({ icon: Icon, title, description, deliverables, index, reverse }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`grid md:grid-cols-2 gap-12 items-center ${reverse ? "md:flex-row-reverse" : ""}`}
    >
      <div className={reverse ? "md:order-2" : ""}>
        <Icon className="w-16 h-16 text-mocha mb-6" />
        <h2 className="font-heading text-4xl font-bold text-espresso mb-4">{title}</h2>
        <p className="font-body text-lg text-espresso-light leading-relaxed mb-6">{description}</p>

        <h3 className="font-heading text-2xl font-bold text-espresso mb-4">What We Deliver</h3>
        <ul className="space-y-3">
          {deliverables.map((item: string, idx: number) => (
            <li key={idx} className="flex items-start gap-3 font-body text-espresso-light">
              <CheckCircle2 className="w-6 h-6 text-mocha flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={`relative h-96 rounded-2xl overflow-hidden shadow-2xl ${reverse ? "md:order-1" : ""}`}>
        <img
          src={`https://images.unsplash.com/photo-${
            index === 0 ? "1558618666-fcd25c85cd64" :
            index === 1 ? "1519494026892-80bbd2d6fd0d" :
            "1486406146926-c627a92ad1ab"
          }?w=800&q=80`}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
    </motion.div>
  );
}
