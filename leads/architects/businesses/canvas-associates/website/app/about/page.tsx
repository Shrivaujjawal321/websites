"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { Users, Award, Calendar } from "lucide-react";

export default function AboutPage() {
  const credentials = [
    { icon: Award, label: "Completed Projects", value: "93+" },
    { icon: Users, label: "Professional Team Members", value: "9" },
    { icon: Calendar, label: "Years of Experience", value: "17" },
  ];

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <BackgroundPaths className="py-16 md:py-24 bg-gradient-to-b from-zinc-50 to-zinc-100">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-display font-bold text-charcoal text-center mb-6"
          >
            About Canvas Associates
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-zinc-600 text-center max-w-3xl mx-auto"
          >
            Timeless architecture rooted in contextual sensitivity
          </motion.p>
        </div>
      </BackgroundPaths>

      {/* Our Story Section */}
      <section className="py-16 md:py-24 bg-zinc-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal mb-6">
                Our Story
              </h2>
              <p className="text-zinc-600 mb-6 leading-relaxed">
                Canvas Associates was founded with a singular vision: to create
                architecture that transcends the ordinary and enriches lives.
                Based in Vasant Vihar, we have spent 17 years transforming this
                vision into reality through thoughtful design and meticulous
                execution.
              </p>
              <p className="text-zinc-600 mb-6 leading-relaxed">
                Our approach is rooted in understanding the unique context of
                each project, whether it's preserving historical significance
                through heritage conservation or pioneering sustainable
                solutions that harmonize with the environment.
              </p>
              <p className="text-copper italic font-medium">
                Timeless architecture rooted in contextual sensitivity
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-lg overflow-hidden shadow-xl"
            >
              <Image
                src="/images/about-hero.png"
                alt="About Canvas Associates"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-16 md:py-24 bg-charcoal text-zinc-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-bold text-center mb-12"
          >
            Our Credentials
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {credentials.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-copper/20 mb-4">
                  <item.icon className="w-8 h-8 text-copper" />
                </div>
                <h3 className="text-4xl md:text-5xl font-display font-bold text-copper mb-2">
                  {item.value}
                </h3>
                <p className="text-zinc-300 text-lg">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 md:py-24 bg-zinc-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-display font-bold text-charcoal text-center mb-8"
            >
              Our Philosophy
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-lg text-zinc-600 text-center leading-relaxed mb-6"
            >
              We believe that great architecture is born from a deep
              understanding of place, purpose, and people. Every project we
              undertake is an opportunity to create something meaningful—spaces
              that not only serve their functional purpose but also enhance the
              quality of life for those who inhabit them.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-zinc-600 text-center leading-relaxed"
            >
              Our commitment to heritage conservation and sustainable
              architecture reflects our respect for the past and responsibility
              toward the future. We strive to create timeless designs that stand
              as testaments to thoughtful, contextually sensitive architecture.
            </motion.p>
          </div>
        </div>
      </section>
    </div>
  );
}
