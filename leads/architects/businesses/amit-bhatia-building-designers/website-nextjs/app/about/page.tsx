"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { Award, Users, Target, Heart, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function About() {
  const credentials = [
    { icon: Award, label: "148+ Completed Projects" },
    { icon: Users, label: "8 Professional Team Members" },
    { icon: Target, label: "14 Years of Experience" },
    { icon: Heart, label: "95% Client Satisfaction" },
  ];

  const values = [
    {
      title: "Innovation",
      description: "Pushing boundaries with creative architectural solutions",
    },
    {
      title: "Excellence",
      description: "Commitment to the highest quality in every project",
    },
    {
      title: "Sustainability",
      description: "Designing with environmental responsibility in mind",
    },
    {
      title: "Collaboration",
      description: "Working closely with clients to realize their vision",
    },
  ];

  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%]"
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-gradient">
              About Amit Bhatia Building Designers
            </h1>
            <p className="text-xl text-neutral-300 leading-relaxed">
              Founded with a singular vision: to create architecture that transcends the ordinary and enriches lives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-display font-bold mb-6 text-gradient">
                Our Story
              </h2>
              <div className="space-y-4 text-neutral-300 leading-relaxed">
                <p>
                  Amit Bhatia Building Designers was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Kalkaji, Delhi NCR, we have spent 14 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach centers on human-centric design focused on user experience. We believe that great architecture is not just about aesthetics, but about creating spaces that enhance the way people live, work, and interact.
                </p>
                <p>
                  With a dedicated team of 8 professionals and 148+ completed projects, we have established ourselves as leaders in residential design, interior architecture, urban planning, and commercial spaces throughout the Delhi NCR region.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-2xl overflow-hidden"
            >
              <Image
                src="/images/about-hero.png"
                alt="Amit Bhatia Building Designers Office"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/20 to-transparent"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4 text-gradient">
              Our Credentials
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              Building trust through proven excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {credentials.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 text-center hover:border-primary-500/50 transition-all"
              >
                <div className="w-16 h-16 bg-primary-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-primary-500" size={32} />
                </div>
                <p className="text-neutral-300 font-semibold">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold mb-4 text-gradient">
              Our Values
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-neutral-800 border border-neutral-700 rounded-2xl p-8 hover:border-primary-500/50 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="text-primary-500" size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-semibold mb-2 text-white">
                      {value.title}
                    </h3>
                    <p className="text-neutral-400">{value.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-primary-600/10"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-gradient">
              Let's Build Something Amazing Together
            </h2>
            <p className="text-neutral-300 text-lg mb-8">
              Ready to transform your space? Get in touch with our team today.
            </p>
            <a
              href="/contact"
              className="inline-block bg-gradient-to-r from-primary-500 to-primary-600 text-neutral-950 px-8 py-4 rounded-full font-semibold hover:from-primary-400 hover:to-primary-500 transition-all hover:shadow-lg hover:shadow-primary-500/20"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
