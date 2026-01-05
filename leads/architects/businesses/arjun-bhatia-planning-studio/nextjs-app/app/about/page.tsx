"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { motion } from "framer-motion";
import Image from "next/image";
import { Target, Eye, Award, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AboutPage() {
  return (
    <main className="min-h-screen grain-texture">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-6",
          )}
        />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-foreground">
              About Us
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Crafting architectural excellence for over 14 years
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-foreground">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Arjun Bhatia Planning Studio was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Connaught Place, we have spent 14 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Creating spaces that blend functionality with aesthetic appeal, we believe that great architecture should not only serve its purpose but also inspire and uplift those who experience it.
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <h3 className="text-2xl font-serif font-bold text-foreground">
                  Our Credentials
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-center">
                    <div className="text-3xl font-bold text-primary mb-1">38+</div>
                    <div className="text-sm text-muted-foreground">Completed Projects</div>
                  </div>
                  <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-center">
                    <div className="text-3xl font-bold text-primary mb-1">4</div>
                    <div className="text-sm text-muted-foreground">Team Members</div>
                  </div>
                  <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-center">
                    <div className="text-3xl font-bold text-primary mb-1">14</div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative h-[500px] rounded-2xl overflow-hidden"
            >
              <Image
                src="/images/about-hero.png"
                alt="About Arjun Bhatia Planning Studio"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-foreground">
              Our Values
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The principles that guide our work and relationships
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Target,
                title: "Innovation",
                description: "Pushing boundaries with creative and sustainable design solutions",
              },
              {
                icon: Eye,
                title: "Vision",
                description: "Seeing beyond the present to create timeless architectural spaces",
              },
              {
                icon: Award,
                title: "Excellence",
                description: "Delivering superior quality in every project we undertake",
              },
              {
                icon: Users,
                title: "Collaboration",
                description: "Working closely with clients to bring their dreams to life",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-3 text-foreground">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
