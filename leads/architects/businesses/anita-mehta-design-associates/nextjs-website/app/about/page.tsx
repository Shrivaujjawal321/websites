"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { CheckCircle2, Target, Eye, Award } from "lucide-react";

export default function AboutPage() {
  const credentials = [
    { icon: CheckCircle2, text: "44+ Completed Projects" },
    { icon: CheckCircle2, text: "6 Professional Team Members" },
    { icon: CheckCircle2, text: "20 Years of Experience" },
    { icon: CheckCircle2, text: "Sustainable Design Focus" },
  ];

  const values = [
    {
      icon: Target,
      title: "Innovation",
      description: "We constantly push boundaries to deliver cutting-edge architectural solutions.",
    },
    {
      icon: Eye,
      title: "Vision",
      description: "Every project begins with a clear vision that guides our design process.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We maintain the highest standards of quality in every aspect of our work.",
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
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
              About Anita Mehta Design Associates
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Creating spaces that blend functionality with aesthetic appeal for over two decades
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Our Story</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Anita Mehta Design Associates was founded with a singular vision: to create architecture that transcends
                the ordinary and enriches lives. Based in Chanakyapuri, we have spent 20 years transforming this vision
                into reality through thoughtful design and meticulous execution.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Our approach combines timeless design principles with contemporary innovation, ensuring that each project
                not only meets but exceeds our clients' expectations. We believe that great architecture is born from a
                deep understanding of space, context, and the human experience.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                {credentials.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <item.icon className="w-6 h-6 text-primary flex-shrink-0" />
                    <span className="text-foreground font-medium">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/images/about-hero.png"
                alt="About Anita Mehta Design Associates"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide every decision we make and every project we undertake
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border-2 border-transparent hover:border-primary"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Contact Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Visit Our Studio</h2>
              <p className="text-lg text-muted-foreground">
                Located in the heart of Chanakyapuri, Delhi NCR
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 md:p-12 border-2 border-primary/20"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Address</h3>
                  <p className="text-muted-foreground mb-6">
                    Chanakyapuri<br />
                    Delhi NCR, India
                  </p>

                  <h3 className="text-2xl font-bold mb-4 text-foreground">Contact</h3>
                  <p className="text-muted-foreground mb-2">
                    Phone: +91-11-53099039
                  </p>
                  <p className="text-muted-foreground mb-2">
                    Mobile: +91-9919332384
                  </p>
                  <p className="text-muted-foreground">
                    Email: contact@anitamehtadesig@gmail.com
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Office Hours</h3>
                  <p className="text-muted-foreground mb-2">
                    Monday - Friday: 10:00 AM - 6:00 PM
                  </p>
                  <p className="text-muted-foreground">
                    Saturday: 10:00 AM - 2:00 PM
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
