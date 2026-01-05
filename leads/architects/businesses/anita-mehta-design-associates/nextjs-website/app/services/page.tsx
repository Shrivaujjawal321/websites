"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { Home, School, Building2, Leaf, ArrowRight, CheckCircle2 } from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: Home,
      title: "Interior Architecture",
      description:
        "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Anita Mehta Design Associates.",
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Project coordination and supervision",
        "Material and finish specifications",
      ],
      color: "from-teal-500 to-cyan-600",
    },
    {
      icon: School,
      title: "Educational Spaces",
      description:
        "Creating inspiring learning environments that foster creativity, collaboration, and academic excellence through thoughtful spatial design.",
      deliverables: [
        "Campus master planning",
        "Classroom and laboratory design",
        "Library and resource center planning",
        "Outdoor learning space design",
      ],
      color: "from-cyan-500 to-blue-600",
    },
    {
      icon: Building2,
      title: "Urban Planning",
      description:
        "Comprehensive urban design solutions that balance aesthetics, functionality, and sustainability for thriving communities.",
      deliverables: [
        "Master plan development",
        "Zoning and land use planning",
        "Infrastructure coordination",
        "Public space design",
      ],
      color: "from-blue-500 to-indigo-600",
    },
    {
      icon: Leaf,
      title: "Sustainable Architecture",
      description:
        "Eco-conscious architectural designs that minimize environmental impact while maximizing energy efficiency and occupant comfort.",
      deliverables: [
        "Green building certification support",
        "Energy modeling and analysis",
        "Sustainable material selection",
        "Water conservation strategies",
      ],
      color: "from-emerald-500 to-teal-600",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/5 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "fill-primary/30 stroke-primary/30"
          )}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">Our Services</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={cn(
                  "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
                  index % 2 === 1 && "lg:grid-flow-dense"
                )}
              >
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div
                    className={cn(
                      "w-20 h-20 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-6 shadow-lg",
                      service.color
                    )}
                  >
                    <service.icon className="w-10 h-10 text-white" />
                  </div>

                  <h2 className="text-4xl font-bold mb-4 text-foreground">{service.title}</h2>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{service.description}</p>

                  <div className="space-y-3 mb-8">
                    <h3 className="text-xl font-semibold text-foreground mb-4">What We Deliver:</h3>
                    {service.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={cn(
                    "relative h-[400px] rounded-2xl overflow-hidden shadow-2xl",
                    index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""
                  )}
                >
                  <div className={cn("absolute inset-0 bg-gradient-to-br opacity-20", service.color)}></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <service.icon className="w-40 h-40 text-primary/20" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary via-teal-500 to-cyan-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Start Your Project Today</h2>
            <p className="text-xl text-white/90 mb-8">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 font-semibold shadow-lg"
            >
              Contact Us <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
