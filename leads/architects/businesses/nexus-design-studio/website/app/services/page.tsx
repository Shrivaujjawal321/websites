"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, School, Hotel, Landmark, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: Building2,
    title: "Urban Planning",
    description: "Professional urban planning services delivered with expertise, innovation, and attention to detail that defines Nexus Design Studio.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Sustainable urban development",
      "Smart city integration",
      "Infrastructure planning",
    ],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
  {
    icon: School,
    title: "Educational Spaces",
    description: "Professional educational spaces services delivered with expertise, innovation, and attention to detail that defines Nexus Design Studio.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Learning environment optimization",
      "Safety and accessibility standards",
      "Future-ready facilities",
    ],
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
  },
  {
    icon: Hotel,
    title: "Hospitality Design",
    description: "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Nexus Design Studio.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Guest experience optimization",
      "Brand identity integration",
      "Operational efficiency design",
    ],
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
  },
  {
    icon: Landmark,
    title: "Heritage Conservation",
    description: "Professional heritage conservation services delivered with expertise, innovation, and attention to detail that defines Nexus Design Studio.",
    features: [
      "Comprehensive design documentation",
      "3D visualizations and renderings",
      "Project coordination and supervision",
      "Historical preservation methods",
      "Modern functionality integration",
      "Compliance with conservation guidelines",
    ],
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
  },
];

const process = [
  {
    step: "01",
    title: "Consultation",
    description: "We begin with a detailed consultation to understand your vision, requirements, and project goals.",
  },
  {
    step: "02",
    title: "Concept Development",
    description: "Our team develops initial concepts and design proposals tailored to your specific needs.",
  },
  {
    step: "03",
    title: "Design Refinement",
    description: "We refine the chosen concept through collaborative feedback and iterative improvements.",
  },
  {
    step: "04",
    title: "Documentation",
    description: "Comprehensive technical drawings and documentation are prepared for construction.",
  },
  {
    step: "05",
    title: "Project Supervision",
    description: "We provide ongoing support and supervision throughout the construction phase.",
  },
  {
    step: "06",
    title: "Completion",
    description: "Final inspections and handover ensure your project meets the highest standards.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-primary/10 via-background to-secondary/10 overflow-hidden">
        <div className="absolute inset-0">
          <AnimatedGridPattern
            numSquares={25}
            maxOpacity={0.1}
            duration={3}
            repeatDelay={1}
            className={cn(
              "[mask-image:radial-gradient(400px_circle_at_center,white,transparent)]",
            )}
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:grid-flow-dense" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    {service.description}
                  </p>

                  <h3 className="text-xl font-bold mb-4">What We Deliver</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link href="/contact">
                    <Button size="lg">
                      Get Started <ArrowRight className="ml-2" size={20} />
                    </Button>
                  </Link>
                </div>

                <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-2xl">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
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
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Process</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A systematic approach to bringing your architectural vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card p-6 rounded-lg border border-border hover:border-primary transition-all hover:shadow-lg group"
              >
                <div className="text-5xl font-bold text-primary/20 mb-4 group-hover:text-primary/40 transition-colors">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <AnimatedGridPattern
            numSquares={20}
            maxOpacity={0.3}
            duration={3}
            repeatDelay={1}
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                Contact Us <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
