"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Building2,
  Trees,
  Landmark,
  GraduationCap,
  CheckCircle,
} from "lucide-react";

const services = [
  {
    title: "Interior Architecture",
    icon: Building2,
    description:
      "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Premium Construction Consultants.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Material selection and specification",
      "Space planning and optimization",
      "Custom furniture design",
    ],
  },
  {
    title: "Landscape Architecture",
    icon: Trees,
    description:
      "Professional landscape architecture services that harmonize outdoor spaces with natural beauty and functional design principles.",
    features: [
      "Site analysis and planning",
      "Sustainable landscape design",
      "Hardscape and softscape integration",
      "Water feature design",
      "Planting design and specifications",
      "Environmental impact assessment",
    ],
  },
  {
    title: "Heritage Conservation",
    icon: Landmark,
    description:
      "Expert heritage conservation solutions that preserve historical significance while adapting structures for modern use.",
    features: [
      "Historical building assessment",
      "Conservation planning",
      "Restoration techniques",
      "Adaptive reuse strategies",
      "Documentation and research",
      "Regulatory compliance",
    ],
  },
  {
    title: "Educational Spaces",
    icon: GraduationCap,
    description:
      "Innovative educational space design that creates inspiring learning environments for students of all ages.",
    features: [
      "Classroom design and layout",
      "Library and resource centers",
      "Laboratory planning",
      "Outdoor learning spaces",
      "Technology integration",
      "Flexible learning environments",
    ],
  },
];

export default function Services() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-indanthrone-50 to-white">
        <div className="container mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-center mb-6 text-indanthrone"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-center text-indanthrone-dark/70 max-w-3xl mx-auto"
          >
            Comprehensive architectural services tailored to meet your unique
            requirements
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-indanthrone-50">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-12 text-indanthrone"
          >
            Our Process
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <ProcessStep
              number="01"
              title="Discovery"
              description="Understanding your vision, requirements, and project goals"
              delay={0}
            />
            <ProcessStep
              number="02"
              title="Design"
              description="Creating innovative solutions tailored to your needs"
              delay={0.1}
            />
            <ProcessStep
              number="03"
              title="Development"
              description="Refining designs and preparing detailed documentation"
              delay={0.2}
            />
            <ProcessStep
              number="04"
              title="Delivery"
              description="Executing the project with precision and excellence"
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-indanthrone to-indanthrone-dark text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Start Your Project Today
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl mb-8 max-w-2xl mx-auto text-indanthrone-light"
          >
            Contact us to discuss your requirements and get a free consultation
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Link href="/contact">
              <Button size="lg" variant="secondary">
                Contact Us
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ service, index }: { service: any; index: number }) {
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-indanthrone/10 hover:border-indanthrone/30"
    >
      <Icon className="w-16 h-16 text-indanthrone mb-6" />
      <h3 className="text-2xl font-bold text-indanthrone mb-4">
        {service.title}
      </h3>
      <p className="text-indanthrone-dark/70 mb-6 leading-relaxed">
        {service.description}
      </p>

      <h4 className="text-lg font-bold text-indanthrone mb-4">
        What We Deliver
      </h4>
      <ul className="space-y-3">
        {service.features.map((feature: string) => (
          <li key={feature} className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-indanthrone-light flex-shrink-0 mt-0.5" />
            <span className="text-indanthrone-dark/80">{feature}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function ProcessStep({
  number,
  title,
  description,
  delay,
}: {
  number: string;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="text-5xl font-bold text-indanthrone mb-4">{number}</div>
      <h3 className="text-xl font-bold text-indanthrone-dark mb-2">{title}</h3>
      <p className="text-indanthrone-dark/70">{description}</p>
    </motion.div>
  );
}
