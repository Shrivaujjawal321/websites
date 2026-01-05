"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle2, Leaf, Building2, ArrowRight } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      title: "Sustainable Architecture",
      icon: <Leaf size={40} />,
      description:
        "Professional sustainable architecture services delivered with expertise, innovation, and attention to detail that defines Vasant Kunj Urban Designers.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Energy-efficient solutions",
        "Green building certification support",
        "Sustainable material selection",
      ],
    },
    {
      title: "Healthcare Architecture",
      icon: <Building2 size={40} />,
      description:
        "Professional healthcare architecture services combining functionality with healing environments for optimal patient care and staff efficiency.",
      features: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Patient-centered design approach",
        "Infection control planning",
        "Medical equipment integration",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-secondary to-accent text-primary-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-2xl mx-auto">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-muted rounded-lg p-8 md:p-12 border-2 border-border hover:border-primary transition-all duration-300"
              >
                <div className="grid md:grid-cols-2 gap-8 items-start">
                  <div>
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                      {service.icon}
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                      {service.title}
                    </h2>
                    <p className="text-lg text-foreground/70 mb-6">
                      {service.description}
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors font-semibold"
                    >
                      Get Started
                      <ArrowRight size={20} />
                    </Link>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-6 text-foreground">
                      What We Deliver
                    </h3>
                    <ul className="space-y-4">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2
                            size={24}
                            className="text-primary flex-shrink-0 mt-1"
                          />
                          <span className="text-foreground/80">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Our Process
            </h2>
            <p className="text-xl text-foreground/70">
              A systematic approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                step: "01",
                title: "Consultation",
                description: "Understanding your vision and requirements",
              },
              {
                step: "02",
                title: "Design",
                description: "Creating innovative and functional solutions",
              },
              {
                step: "03",
                title: "Development",
                description: "Detailed planning and documentation",
              },
              {
                step: "04",
                title: "Execution",
                description: "Bringing the design to reality",
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-6xl font-bold text-primary/20 mb-4">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-foreground">
                  {item.title}
                </h3>
                <p className="text-foreground/70">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center bg-gradient-to-br from-primary via-secondary to-accent text-primary-foreground rounded-lg p-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-background text-foreground rounded-md hover:bg-background/90 transition-all duration-300 font-semibold shadow-lg"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
