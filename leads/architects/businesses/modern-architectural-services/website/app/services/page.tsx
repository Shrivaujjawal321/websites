"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import Link from "next/link";
import { ArrowRight, Building2, Heart, Leaf, CheckCircle } from "lucide-react";

const ServiceCard = ({
  title,
  description,
  icon,
  colors,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  colors: number[][];
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border border-onyx/20 group/canvas-card flex items-center justify-center max-w-sm w-full mx-auto p-8 relative h-[30rem] rounded-xl bg-white hover:shadow-2xl transition-shadow duration-300"
    >
      <div className="absolute h-6 w-6 -top-3 -left-3 text-onyx">+</div>
      <div className="absolute h-6 w-6 -bottom-3 -left-3 text-onyx">+</div>
      <div className="absolute h-6 w-6 -top-3 -right-3 text-onyx">+</div>
      <div className="absolute h-6 w-6 -bottom-3 -right-3 text-onyx">+</div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full w-full absolute inset-0"
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-onyx"
              colors={colors}
              dotSize={2}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20">
        <div className="text-center group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0 transition duration-200 w-full mx-auto flex flex-col items-center justify-center">
          <div className="mb-4">{icon}</div>
          <h3 className="text-2xl font-heading font-bold text-onyx">
            {title}
          </h3>
        </div>
        <p className="text-center text-white text-lg opacity-0 group-hover/canvas-card:opacity-100 relative z-10 mt-4 font-body group-hover/canvas-card:-translate-y-2 transition duration-200">
          {description}
        </p>
      </div>
    </div>
  );
};

export default function Services() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-onyx text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-white/80 font-body">
              From concept to completion, we deliver excellence at every stage
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-charcoal/80 font-body max-w-4xl">
            At Modern Architectural Services, we offer a complete range of architectural services tailored to meet diverse project requirements. With 12 years of experience and 106+ successful projects, our team delivers solutions that balance creativity, functionality, and sustainability.
          </p>
        </div>
      </section>

      {/* Interactive Service Cards */}
      <section className="py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-onyx mb-4">
              What We Offer
            </h2>
            <p className="text-lg text-charcoal/70 font-body">
              Hover over each service to learn more
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 mx-auto">
            <ServiceCard
              title="Commercial Spaces"
              description="Create dynamic commercial environments that inspire productivity and reflect corporate values."
              icon={<Building2 size={64} className="text-onyx" />}
              colors={[[53, 57, 53], [106, 114, 106]]}
            />
            <ServiceCard
              title="Healthcare Architecture"
              description="Professional healthcare architecture services delivered with expertise and attention to detail."
              icon={<Heart size={64} className="text-onyx" />}
              colors={[[26, 26, 26], [69, 69, 69]]}
            />
            <ServiceCard
              title="Sustainable Architecture"
              description="Build responsibly with green design principles that reduce environmental impact."
              icon={<Leaf size={64} className="text-onyx" />}
              colors={[[53, 57, 53], [106, 114, 106]]}
            />
          </div>
        </div>
      </section>

      {/* Detailed Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {/* Commercial Spaces */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <Building2 size={48} className="text-onyx mb-6" />
                <h2 className="text-4xl font-heading font-bold text-onyx mb-4">
                  Commercial Spaces
                </h2>
                <p className="text-lg text-charcoal/80 font-body mb-6">
                  Create dynamic commercial environments that inspire productivity and reflect corporate values.
                </p>

                <h3 className="text-2xl font-heading font-bold text-onyx mb-4">
                  What We Deliver
                </h3>
                <ul className="space-y-3 mb-6">
                  {[
                    "Comprehensive design documentation",
                    "3D visualizations and renderings",
                    "Technical drawings and specifications",
                    "Project coordination and supervision",
                    "Post-completion support"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3 font-body text-charcoal/80">
                      <CheckCircle size={20} className="text-onyx mt-1 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-onyx text-white rounded-lg font-body font-semibold hover:bg-onyx-light transition-all duration-300"
                >
                  Discuss Your Project
                  <ArrowRight size={20} />
                </Link>
              </div>

              <div className="bg-light p-12 rounded-2xl">
                <h3 className="text-2xl font-heading font-bold text-onyx mb-6">
                  Our Process
                </h3>
                <div className="space-y-6">
                  {[
                    { step: "1", title: "Consultation", desc: "Understand your requirements, budget, and timeline" },
                    { step: "2", title: "Concept Development", desc: "Create initial designs and options" },
                    { step: "3", title: "Design Development", desc: "Refine selected concept with details" },
                    { step: "4", title: "Documentation", desc: "Prepare construction drawings and specs" },
                    { step: "5", title: "Execution Support", desc: "Coordinate with contractors and supervise" }
                  ].map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-onyx text-white rounded-full flex items-center justify-center font-heading font-bold">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-onyx mb-1">{item.title}</h4>
                        <p className="text-sm text-charcoal/70 font-body">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Healthcare Architecture */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 bg-light p-12 rounded-2xl">
                <h3 className="text-2xl font-heading font-bold text-onyx mb-6">
                  Ideal For
                </h3>
                <ul className="space-y-4">
                  {[
                    "Hospitals and clinics",
                    "Medical centers",
                    "Diagnostic facilities",
                    "Wellness centers",
                    "Specialized healthcare facilities"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 font-body text-charcoal/80">
                      <div className="w-2 h-2 bg-onyx rounded-full"></div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="order-1 lg:order-2">
                <Heart size={48} className="text-onyx mb-6" />
                <h2 className="text-4xl font-heading font-bold text-onyx mb-4">
                  Healthcare Architecture
                </h2>
                <p className="text-lg text-charcoal/80 font-body mb-6">
                  Professional healthcare architecture services delivered with expertise, innovation, and attention to detail that defines Modern Architectural Services.
                </p>

                <h3 className="text-2xl font-heading font-bold text-onyx mb-4">
                  What We Deliver
                </h3>
                <ul className="space-y-3 mb-6">
                  {[
                    "Comprehensive design documentation",
                    "3D visualizations and renderings",
                    "Technical drawings and specifications",
                    "Project coordination and supervision",
                    "Post-completion support"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3 font-body text-charcoal/80">
                      <CheckCircle size={20} className="text-onyx mt-1 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-onyx text-white rounded-lg font-body font-semibold hover:bg-onyx-light transition-all duration-300"
                >
                  Discuss Your Project
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>

            {/* Sustainable Architecture */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <Leaf size={48} className="text-onyx mb-6" />
                <h2 className="text-4xl font-heading font-bold text-onyx mb-4">
                  Sustainable Architecture
                </h2>
                <p className="text-lg text-charcoal/80 font-body mb-6">
                  Build responsibly with green design principles that reduce environmental impact while maximizing efficiency.
                </p>

                <h3 className="text-2xl font-heading font-bold text-onyx mb-4">
                  What We Deliver
                </h3>
                <ul className="space-y-3 mb-6">
                  {[
                    "Comprehensive design documentation",
                    "3D visualizations and renderings",
                    "Technical drawings and specifications",
                    "Project coordination and supervision",
                    "Post-completion support"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3 font-body text-charcoal/80">
                      <CheckCircle size={20} className="text-onyx mt-1 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-onyx text-white rounded-lg font-body font-semibold hover:bg-onyx-light transition-all duration-300"
                >
                  Discuss Your Project
                  <ArrowRight size={20} />
                </Link>
              </div>

              <div className="bg-light p-12 rounded-2xl">
                <h3 className="text-2xl font-heading font-bold text-onyx mb-6">
                  Sustainability Features
                </h3>
                <ul className="space-y-4">
                  {[
                    "Energy-efficient design",
                    "Natural lighting optimization",
                    "Renewable energy integration",
                    "Water conservation systems",
                    "Sustainable material selection",
                    "Green building certifications"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 font-body text-charcoal/80">
                      <div className="w-2 h-2 bg-onyx rounded-full"></div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Statistics */}
      <section className="py-24 bg-onyx text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Project Statistics
            </h2>
            <p className="text-xl text-white/80 font-body">
              Our track record speaks for itself
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-heading font-bold mb-2">106+</div>
              <p className="text-white/70 font-body">Total Projects</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-heading font-bold mb-2">42</div>
              <p className="text-white/70 font-body">Residential</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-heading font-bold mb-2">31</div>
              <p className="text-white/70 font-body">Commercial</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-heading font-bold mb-2">21</div>
              <p className="text-white/70 font-body">Institutional</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-charcoal text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Ready to Begin?
          </h2>
          <p className="text-xl text-white/80 font-body mb-8">
            Tell us about your project and let's explore how we can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-onyx rounded-lg font-body font-semibold hover:bg-light-gray transition-all duration-300"
          >
            Get a Free Consultation
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
