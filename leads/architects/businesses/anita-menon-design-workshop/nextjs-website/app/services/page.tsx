"use client";

import { motion } from "framer-motion";
import { Building2, Home, Sparkles, Check, ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Building2,
    title: "Sustainable Architecture",
    description:
      "Professional sustainable architecture services delivered with expertise, innovation, and attention to detail that defines Anita Menon Design Workshop.",
    features: [
      "Eco-friendly design solutions",
      "Energy-efficient building systems",
      "Green building certifications",
      "Renewable material selection",
      "Climate-responsive design",
    ],
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Regulatory compliance management",
      "Sustainability assessments",
    ],
  },
  {
    icon: Sparkles,
    title: "Interior Architecture",
    description:
      "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Anita Menon Design Workshop.",
    features: [
      "Space planning and optimization",
      "Material and finish selection",
      "Custom furniture design",
      "Lighting design",
      "Color and texture consultation",
    ],
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Vendor coordination",
      "Site supervision",
    ],
  },
  {
    icon: Home,
    title: "Urban Planning",
    description:
      "Professional urban planning services delivered with expertise, innovation, and attention to detail that defines Anita Menon Design Workshop.",
    features: [
      "Master planning",
      "Land use planning",
      "Infrastructure development",
      "Community engagement",
      "Regulatory compliance",
    ],
    deliverables: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Stakeholder presentations",
      "Implementation strategies",
    ],
  },
];

export default function Services() {
  return (
    <main className="pt-20">
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center mb-20"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl text-foreground/70 leading-relaxed">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>

          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <service.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-display font-bold">
                      {service.title}
                    </h2>
                  </div>

                  <p className="text-lg text-foreground/70 leading-relaxed mb-8">
                    {service.description}
                  </p>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-display font-semibold mb-4">
                        Key Features
                      </h3>
                      <ul className="space-y-3">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3">
                            <Check className="w-5 h-5 text-primary shrink-0 mt-1" />
                            <span className="text-foreground/70">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div
                  className={`${
                    index % 2 === 1 ? "lg:order-1" : ""
                  } bg-muted/50 rounded-lg p-8 border border-border`}
                >
                  <h3 className="text-2xl font-display font-semibold mb-6">
                    What We Deliver
                  </h3>
                  <ul className="space-y-4">
                    {service.deliverables.map((deliverable, idx) => (
                      <motion.li
                        key={deliverable}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-1">
                          <div className="w-2 h-2 rounded-full bg-primary" />
                        </div>
                        <span className="text-foreground">{deliverable}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-8 border-t border-border">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
                    >
                      Discuss This Service <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
              Our Process
            </h2>
            <p className="text-xl text-secondary-foreground/80 mb-12">
              A collaborative approach from concept to completion
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12">
              {[
                { step: "01", title: "Discovery", description: "Understanding your vision and requirements" },
                { step: "02", title: "Design", description: "Creating innovative solutions" },
                { step: "03", title: "Development", description: "Detailed planning and documentation" },
                { step: "04", title: "Delivery", description: "Bringing your project to life" },
              ].map((phase, index) => (
                <motion.div
                  key={phase.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-left"
                >
                  <div className="text-6xl font-display font-bold text-primary/30 mb-2">
                    {phase.step}
                  </div>
                  <h3 className="text-xl font-display font-semibold mb-2">
                    {phase.title}
                  </h3>
                  <p className="text-secondary-foreground/70 text-sm">
                    {phase.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-10">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-md font-medium hover:bg-secondary/90 transition-all"
            >
              Get in Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
