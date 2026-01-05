"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Award, Users, Building2, Target } from "lucide-react";

export default function AboutPage() {
  const team = [
    {
      id: 1,
      name: "Vikram Iyer",
      designation: "Principal Architect",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
    },
    {
      id: 2,
      name: "Priya Sharma",
      designation: "Senior Designer",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    },
    {
      id: 3,
      name: "Rajesh Kumar",
      designation: "Project Manager",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    },
    {
      id: 4,
      name: "Anita Desai",
      designation: "Interior Specialist",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-prata text-5xl md:text-7xl font-bold mb-6">
              About Us
            </h1>
            <p className="font-mulish text-xl md:text-2xl opacity-90">
              Crafting architectural excellence since 2004
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-prata text-4xl md:text-5xl font-bold mb-6">
                Our Story
              </h2>
              <div className="space-y-4 font-mulish text-lg text-foreground/80">
                <p>
                  Vikram Iyer Design & Build was founded with a singular vision:
                  to create architecture that transcends the ordinary and
                  enriches lives. Based in Civil Lines, we have spent 21 years
                  transforming this vision into reality through thoughtful
                  design and meticulous execution.
                </p>
                <p>
                  Our approach is rooted in contextual sensitivity, ensuring
                  that every project we undertake respects its environment while
                  pushing the boundaries of innovation and sustainability.
                </p>
                <p className="font-semibold text-foreground">
                  Timeless architecture rooted in contextual sensitivity
                </p>
              </div>

              <div className="mt-12 grid grid-cols-2 gap-6">
                <div className="border-2 border-foreground p-6">
                  <div className="font-prata text-4xl font-bold text-primary mb-2">
                    119+
                  </div>
                  <div className="font-mulish text-sm text-foreground/70">
                    Completed Projects
                  </div>
                </div>
                <div className="border-2 border-foreground p-6">
                  <div className="font-prata text-4xl font-bold text-primary mb-2">
                    21
                  </div>
                  <div className="font-mulish text-sm text-foreground/70">
                    Years Experience
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[600px]"
            >
              <Image
                src="/assets/images/about-hero.png"
                alt="About Vikram Iyer Design & Build"
                fill
                className="object-cover border-2 border-foreground"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-prata text-4xl md:text-5xl font-bold mb-4">
              Our Values
            </h2>
            <p className="font-mulish text-lg opacity-80 max-w-2xl mx-auto">
              The principles that guide every project we undertake
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Target size={40} />,
                title: "Excellence",
                description:
                  "Unwavering commitment to quality in every detail",
              },
              {
                icon: <Users size={40} />,
                title: "Collaboration",
                description:
                  "Working closely with clients to realize their vision",
              },
              {
                icon: <Building2 size={40} />,
                title: "Innovation",
                description:
                  "Pushing boundaries while respecting tradition",
              },
              {
                icon: <Award size={40} />,
                title: "Sustainability",
                description:
                  "Designing with environmental responsibility",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center border-2 border-primary p-8 hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <div className="inline-block mb-4">{value.icon}</div>
                <h3 className="font-prata text-2xl font-bold mb-2">
                  {value.title}
                </h3>
                <p className="font-mulish text-sm opacity-80">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-prata text-4xl md:text-5xl font-bold mb-4">
              Our Team
            </h2>
            <p className="font-mulish text-lg text-foreground/70 max-w-2xl mx-auto mb-8">
              Meet the talented professionals behind our award-winning designs
            </p>
            <div className="flex justify-center">
              <AnimatedTooltip items={team} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="font-mulish text-lg text-foreground/80">
              Our team of 7 dedicated professionals brings together diverse
              expertise in architecture, design, and project management. Each
              member contributes unique perspectives and skills, united by a
              shared passion for creating exceptional spaces.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-prata text-4xl md:text-5xl font-bold mb-6">
              Let's Create Together
            </h2>
            <p className="font-mulish text-xl mb-12 max-w-2xl mx-auto opacity-90">
              Ready to bring your architectural vision to life? Get in touch
              with us today.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-secondary text-secondary-foreground font-mulish font-semibold rounded-none hover:bg-secondary/90 transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px]"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
