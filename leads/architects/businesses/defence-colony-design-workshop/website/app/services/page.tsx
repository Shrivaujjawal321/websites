"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle,
  FileText,
  Eye,
  Wrench,
  Users,
  TrendingUp,
} from "lucide-react";

function HeroSection() {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-primary/10 via-white to-apricot/10">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-dark mb-6">
            Comprehensive Architectural Services
          </h1>
          <p className="text-xl text-gray-600">
            From concept to completion, we deliver excellence at every stage
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function OverviewSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-lg text-gray-700 leading-relaxed"
          >
            At Defence Colony Design Workshop, we offer a complete range of architectural services tailored to meet
            diverse project requirements. With 12 years of experience and 128+ successful projects, our team delivers
            solutions that balance creativity, functionality, and sustainability.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

function ServicesDetailSection() {
  const services = [
    {
      title: "Hospitality Design",
      description:
        "Create memorable hospitality experiences through architecture that delights guests and drives business.",
      icon: "🏨",
      color: "from-primary/20 to-primary/5",
    },
    {
      title: "Educational Spaces",
      description:
        "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Defence Colony Design Workshop.",
      icon: "🏫",
      color: "from-apricot/20 to-apricot/5",
    },
    {
      title: "Residential Design",
      description:
        "Transform your living spaces with thoughtful residential architecture that balances aesthetics, functionality, and your unique lifestyle needs.",
      icon: "🏡",
      color: "from-primary/20 to-apricot/20",
    },
  ];

  const deliverables = [
    "Comprehensive design documentation",
    "3D visualizations and renderings",
    "Technical drawings and specifications",
    "Project coordination and supervision",
    "Post-completion support",
  ];

  const process = [
    {
      step: "Consultation",
      description: "Understand your requirements, budget, and timeline",
    },
    {
      step: "Concept Development",
      description: "Create initial designs and options",
    },
    {
      step: "Design Development",
      description: "Refine selected concept with details",
    },
    {
      step: "Documentation",
      description: "Prepare construction drawings and specs",
    },
    {
      step: "Execution Support",
      description: "Coordinate with contractors and supervise",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-20">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`bg-gradient-to-br ${service.color} rounded-2xl p-8 md:p-12`}
            >
              <div className="max-w-4xl mx-auto">
                <div className="text-6xl mb-6">{service.icon}</div>
                <h2 className="text-4xl font-heading font-bold text-dark mb-4">
                  {service.title}
                </h2>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                  {service.description}
                </p>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="text-2xl font-heading font-bold text-dark mb-4">
                      What We Deliver
                    </h3>
                    <ul className="space-y-3">
                      {deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-2xl font-heading font-bold text-dark mb-4">
                      Our Process
                    </h3>
                    <ol className="space-y-3">
                      {process.map((item, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                            {idx + 1}
                          </span>
                          <div>
                            <span className="font-semibold text-dark">{item.step}:</span>{" "}
                            <span className="text-gray-700">{item.description}</span>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <Button
                  asChild
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white"
                >
                  <Link href="/contact">
                    Discuss Your {service.title} Project
                    <ArrowRight className="ml-2" size={20} />
                  </Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ApproachSection() {
  const approaches = [
    {
      icon: Users,
      title: "Client-Centric Design",
      description:
        "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
    },
    {
      icon: TrendingUp,
      title: "Technical Excellence",
      description:
        "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
    },
    {
      icon: Eye,
      title: "Collaborative Process",
      description:
        "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
    },
    {
      icon: CheckCircle,
      title: "Quality Assurance",
      description:
        "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark mb-4">
            Our Approach
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {approaches.map((approach, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-lg border border-gray-200"
            >
              <approach.icon className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-heading font-bold text-dark mb-3">
                {approach.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">{approach.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { label: "Total Projects", value: "128+" },
    { label: "Residential", value: "51" },
    { label: "Commercial", value: "38" },
    { label: "Institutional", value: "25" },
    { label: "Total Area", value: "65,926 sq.ft" },
  ];

  return (
    <section className="py-20 bg-dark text-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Project Statistics
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl font-heading font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary to-apricot text-white">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Ready to Begin?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Tell us about your project and let's explore how we can help bring your vision to life.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-dark hover:bg-dark/90 text-white font-semibold text-lg px-8 py-6"
          >
            <Link href="/contact">
              Get a Free Consultation
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <>
      <HeroSection />
      <OverviewSection />
      <ServicesDetailSection />
      <ApproachSection />
      <StatsSection />
      <CTASection />
    </>
  );
}
