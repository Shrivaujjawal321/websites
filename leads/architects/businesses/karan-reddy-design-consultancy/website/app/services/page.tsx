"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { Building, Trees, Sparkles, Stethoscope } from "lucide-react";

const Card = ({
  title,
  icon,
  children,
  description,
}: {
  title: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
  description: string;
}) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border border-ash-300 group/canvas-card flex items-center justify-center max-w-sm w-full mx-auto p-4 relative h-[30rem] rounded-lg overflow-hidden"
    >
      <div className="absolute h-10 w-10 -top-3 -left-3 text-ash">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
        </svg>
      </div>
      <div className="absolute h-10 w-10 -bottom-3 -left-3 text-ash">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
        </svg>
      </div>
      <div className="absolute h-10 w-10 -top-3 -right-3 text-ash">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
        </svg>
      </div>
      <div className="absolute h-10 w-10 -bottom-3 -right-3 text-ash">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
        </svg>
      </div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full w-full absolute inset-0"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20">
        <div className="text-center group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0 transition duration-200 w-full mx-auto flex items-center justify-center">
          <div className="text-ash">{icon}</div>
        </div>
        <h2 className="text-dark text-xl opacity-0 group-hover/canvas-card:opacity-100 relative z-10 mt-4 font-bold group-hover/canvas-card:text-white group-hover/canvas-card:-translate-y-2 transition duration-200 text-center">
          {title}
        </h2>
        <p className="text-pewter text-sm opacity-0 group-hover/canvas-card:opacity-100 relative z-10 mt-2 group-hover/canvas-card:text-ash-200 group-hover/canvas-card:-translate-y-2 transition duration-200 text-center">
          {description}
        </p>
      </div>
    </div>
  );
};

export default function ServicesPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-dark mb-6">
              Our Services
            </h1>
            <p className="text-pewter text-lg md:text-xl max-w-3xl mx-auto">
              Comprehensive architectural services tailored to meet your unique requirements.
              We specialize in creating spaces that inspire and endure.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Cards with Canvas Reveal */}
      <section className="py-20 bg-ash-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card
              title="Healthcare Architecture"
              icon={<Stethoscope size={80} />}
              description="Specialized healthcare facility design"
            >
              <CanvasRevealEffect
                animationSpeed={3}
                containerClassName="bg-emerald-900"
                colors={[[178, 190, 181]]}
                dotSize={2}
              />
            </Card>
            <Card
              title="Urban Planning"
              icon={<Building size={80} />}
              description="Smart city and urban development solutions"
            >
              <CanvasRevealEffect
                animationSpeed={3}
                containerClassName="bg-dark"
                colors={[[89, 89, 89]]}
                dotSize={2}
              />
              <div className="absolute inset-0 [mask-image:radial-gradient(400px_at_center,white,transparent)] bg-black/50" />
            </Card>
            <Card
              title="Landscape Architecture"
              icon={<Trees size={80} />}
              description="Harmonious outdoor space design"
            >
              <CanvasRevealEffect
                animationSpeed={3}
                containerClassName="bg-sky-600"
                colors={[[125, 211, 252]]}
                dotSize={2}
              />
            </Card>
            <Card
              title="Interior Architecture"
              icon={<Sparkles size={80} />}
              description="Elegant interior design solutions"
            >
              <CanvasRevealEffect
                animationSpeed={5.1}
                containerClassName="bg-rose-900"
                colors={[[178, 190, 181]]}
                dotSize={2}
              />
            </Card>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-16">
            {[
              {
                title: "Healthcare Architecture",
                description:
                  "Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Karan Reddy Design Consultancy.",
                features: [
                  "Comprehensive design documentation",
                  "3D visualizations and renderings",
                  "Project coordination and supervision",
                  "Regulatory compliance and approvals",
                ],
              },
              {
                title: "Urban Planning",
                description:
                  "Professional urban planning services delivered with expertise, innovation, and attention to detail that defines Karan Reddy Design Consultancy.",
                features: [
                  "Master planning and zoning",
                  "Infrastructure development",
                  "Sustainability integration",
                  "Community engagement strategies",
                ],
              },
              {
                title: "Landscape Architecture",
                description:
                  "Professional landscape architecture services delivered with expertise, innovation, and attention to detail that defines Karan Reddy Design Consultancy.",
                features: [
                  "Site analysis and planning",
                  "Sustainable landscape design",
                  "Plant selection and specification",
                  "Hardscape and irrigation design",
                ],
              },
              {
                title: "Interior Architecture",
                description:
                  "Professional interior architecture services delivered with expertise, innovation, and attention to detail that defines Karan Reddy Design Consultancy.",
                features: [
                  "Space planning and layout",
                  "Material and finish selection",
                  "Custom furniture design",
                  "Lighting design and specification",
                ],
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <h3 className="text-3xl font-bold text-dark mb-4">{service.title}</h3>
                  <p className="text-pewter text-lg mb-6">{service.description}</p>
                  <h4 className="text-xl font-semibold text-dark mb-4">What We Deliver</h4>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-ash mr-3 mt-1">✓</span>
                        <span className="text-pewter">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`h-80 bg-gradient-to-br from-ash-200 to-ash-400 rounded-lg ${index % 2 === 1 ? "md:order-1" : ""}`}></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Start Your Project Today</h2>
            <p className="text-ash-200 text-lg mb-8 max-w-2xl mx-auto">
              Contact us to discuss your requirements and get a free consultation.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-ash hover:bg-ash-400 transition duration-200 rounded-lg text-white font-semibold"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
