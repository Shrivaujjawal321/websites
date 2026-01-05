"use client";
import { motion } from "framer-motion";
import { Building2, Users, Award, CheckCircle, ArrowRight, FileText, Lightbulb, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 px-4 bg-gradient-to-br from-deep-plum-950 via-deep-plum-900 to-deep-plum-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-vollkorn font-bold text-gold-100 mb-6">
              Comprehensive Architectural Services
            </h1>
            <p className="text-xl md:text-2xl text-gold-300/80 font-inter">
              From concept to completion, we deliver excellence at every stage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 px-4 bg-deep-plum-900/30">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <p className="text-lg text-gold-200/80 font-inter leading-relaxed">
              At Creative Architecture Studio, we offer a complete range of architectural services tailored to meet
              diverse project requirements. With 11 years of experience and 96+ successful projects, our team delivers
              solutions that balance creativity, functionality, and sustainability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail Sections */}
      <ServiceDetail
        icon={Building2}
        title="Hospitality Design"
        description="Create memorable hospitality experiences through architecture that delights guests and drives business."
        link="/contact"
      />

      <ServiceDetail
        icon={Users}
        title="Educational Spaces"
        description="Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Creative Architecture Studio."
        link="/contact"
        reverse
      />

      <ServiceDetail
        icon={Award}
        title="Healthcare Architecture"
        description="Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Creative Architecture Studio."
        link="/contact"
      />

      {/* Our Approach */}
      <section className="py-24 px-4 bg-deep-plum-950">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-gold-100 mb-4">
              Our Approach
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Client-Centric Design",
                description: "Every project begins with listening. We invest time understanding your needs, preferences, and constraints to deliver solutions that truly work for you.",
                icon: Users,
              },
              {
                title: "Technical Excellence",
                description: "Our team combines creative vision with technical rigor, ensuring designs that are both inspiring and buildable within budget and timeline.",
                icon: Settings,
              },
              {
                title: "Collaborative Process",
                description: "We believe in transparent communication and collaborative decision-making throughout the project lifecycle.",
                icon: Lightbulb,
              },
              {
                title: "Quality Assurance",
                description: "Rigorous quality checks at every stage ensure the final outcome matches our exacting standards and your expectations.",
                icon: CheckCircle,
              },
            ].map((approach, index) => {
              const Icon = approach.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="bg-deep-plum-900/30 border-2 border-gold-600/20 rounded-2xl p-8 hover:border-gold-600/40 transition-all"
                >
                  <div className="w-14 h-14 bg-gold-600/20 rounded-xl flex items-center justify-center mb-6">
                    <Icon size={28} className="text-gold-400" />
                  </div>
                  <h3 className="text-2xl font-vollkorn font-bold text-gold-100 mb-4">
                    {approach.title}
                  </h3>
                  <p className="text-gold-200/70 font-inter leading-relaxed">
                    {approach.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-24 px-4 bg-deep-plum-900/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-gold-100 mb-4">
              Project Statistics
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { label: "Total Projects", value: "96+" },
              { label: "Residential", value: "38" },
              { label: "Commercial", value: "28" },
              { label: "Institutional", value: "19" },
              { label: "Total Area", value: "349K sq.ft" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center p-6 bg-deep-plum-950/50 border border-gold-600/20 rounded-xl"
              >
                <div className="text-4xl md:text-5xl font-vollkorn font-bold text-gold-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base font-inter text-gold-200/70">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-br from-deep-plum-900 to-deep-plum-950">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-gold-100 mb-6">
              Ready to Begin?
            </h2>
            <p className="text-xl text-gold-300/80 font-inter mb-10 max-w-2xl mx-auto">
              Tell us about your project and let&apos;s explore how we can help bring your vision to life.
            </p>
            <Link href="/contact">
              <Button size="lg" className="text-lg px-10 py-7 shadow-2xl shadow-gold-600/20">
                Get a Free Consultation
                <ArrowRight className="ml-2" size={22} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ServiceDetail({
  icon: Icon,
  title,
  description,
  link,
  reverse = false,
}: {
  icon: any;
  title: string;
  description: string;
  link: string;
  reverse?: boolean;
}) {
  const deliverables = [
    "Comprehensive design documentation",
    "3D visualizations and renderings",
    "Technical drawings and specifications",
    "Project coordination and supervision",
    "Post-completion support",
  ];

  const process = [
    { step: "Consultation", desc: "Understand your requirements, budget, and timeline" },
    { step: "Concept Development", desc: "Create initial designs and options" },
    { step: "Design Development", desc: "Refine selected concept with details" },
    { step: "Documentation", desc: "Prepare construction drawings and specs" },
    { step: "Execution Support", desc: "Coordinate with contractors and supervise" },
  ];

  return (
    <section className={`py-24 px-4 ${reverse ? "bg-deep-plum-950" : "bg-deep-plum-900/30"}`}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: reverse ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={reverse ? "lg:order-2" : ""}
          >
            <div className="w-16 h-16 bg-gold-600/20 rounded-2xl flex items-center justify-center mb-6">
              <Icon size={32} className="text-gold-400" />
            </div>
            <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-gold-100 mb-6">
              {title}
            </h2>
            <p className="text-lg text-gold-200/80 font-inter leading-relaxed mb-8">
              {description}
            </p>

            <div className="mb-8">
              <h3 className="text-2xl font-vollkorn font-bold text-gold-100 mb-4">
                What We Deliver
              </h3>
              <ul className="space-y-3">
                {deliverables.map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle size={20} className="text-gold-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gold-200/70 font-inter">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link href={link}>
              <Button size="lg" className="text-base">
                Discuss Your {title} Project
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: reverse ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={reverse ? "lg:order-1" : ""}
          >
            <div className="bg-deep-plum-950/50 border-2 border-gold-600/20 rounded-2xl p-8">
              <h3 className="text-2xl font-vollkorn font-bold text-gold-100 mb-6">
                Our Process
              </h3>
              <div className="space-y-6">
                {process.map((step, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-gold-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-inter font-bold text-sm">{index + 1}</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-vollkorn font-bold text-gold-100 mb-1">
                        {step.step}
                      </h4>
                      <p className="text-gold-200/70 font-inter text-sm">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
