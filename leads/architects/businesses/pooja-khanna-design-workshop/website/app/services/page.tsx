"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Leaf, CheckCircle2, ArrowRight } from "lucide-react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function Services() {
  const services = [
    {
      icon: <Building2 className="w-16 h-16" />,
      title: "Hospitality Design",
      description: "Professional hospitality design services delivered with expertise, innovation, and attention to detail that defines Pooja Khanna Design Workshop.",
      features: [
        "Hotel and Resort Design",
        "Restaurant and Cafe Interiors",
        "Guest Experience Optimization",
        "Brand Integration",
        "Functional Space Planning",
        "Luxury Amenities Design",
      ],
      deliverables: [
        "Comprehensive design documentation",
        "3D visualizations and renderings",
        "Material and finish specifications",
        "Project coordination and supervision",
      ],
    },
    {
      icon: <Leaf className="w-16 h-16" />,
      title: "Landscape Architecture",
      description: "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Pooja Khanna Design Workshop.",
      features: [
        "Sustainable Landscape Design",
        "Urban Green Spaces",
        "Garden and Park Planning",
        "Native Plant Integration",
        "Water Feature Design",
        "Hardscape and Softscape Balance",
      ],
      deliverables: [
        "Site analysis and planning",
        "Detailed landscape drawings",
        "Plant selection and specifications",
        "Implementation oversight",
      ],
    },
  ];

  const processSteps = [
    {
      step: "01",
      title: "Consultation",
      description: "Initial meeting to understand your vision, requirements, and project goals.",
    },
    {
      step: "02",
      title: "Concept Development",
      description: "Creating innovative design concepts that align with your vision and budget.",
    },
    {
      step: "03",
      title: "Design Refinement",
      description: "Collaborative refinement of designs based on your feedback and preferences.",
    },
    {
      step: "04",
      title: "Implementation",
      description: "Professional execution and project management ensuring quality delivery.",
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 bg-viridian-900 text-white overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
          )}
        />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl text-viridian-100 leading-relaxed">
              Comprehensive architectural services tailored to meet your unique requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="max-w-6xl mx-auto"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Content */}
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="text-viridian-600 mb-6">
                      {service.icon}
                    </div>
                    <h2 className="text-4xl font-heading font-bold text-viridian-900 mb-4">
                      {service.title}
                    </h2>
                    <p className="text-gray-700 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <h3 className="text-xl font-heading font-bold text-viridian-800 mb-4">
                      Key Features
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-viridian-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <h3 className="text-xl font-heading font-bold text-viridian-800 mb-4">
                      What We Deliver
                    </h3>
                    <ul className="space-y-2 mb-6">
                      {service.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <ArrowRight className="w-5 h-5 text-viridian-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Visual */}
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <div className="aspect-[4/3] bg-gradient-to-br from-viridian-300 to-viridian-600 rounded-lg overflow-hidden relative shadow-xl">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-white opacity-20">
                          {service.icon}
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-viridian-900/50 to-transparent" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-viridian-900 mb-4">
              Our Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A systematic approach to ensure project success from concept to completion
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {processSteps.map((process, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                  <div className="text-6xl font-heading font-bold text-viridian-200 mb-4">
                    {process.step}
                  </div>
                  <h3 className="text-xl font-heading font-bold text-viridian-900 mb-3">
                    {process.title}
                  </h3>
                  <p className="text-gray-600">
                    {process.description}
                  </p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-viridian-300" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-viridian-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-viridian-100 mb-8 max-w-2xl mx-auto">
              Contact us to discuss your requirements and get a free consultation
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-viridian-500 text-white rounded-md hover:bg-viridian-600 transition-colors font-semibold"
            >
              Contact Us <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
