"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Users, Target, Award, Lightbulb } from "lucide-react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for perfection in every project, delivering designs that exceed expectations.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Embracing cutting-edge solutions and sustainable practices in modern architecture.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working closely with clients to understand their vision and bring it to life.",
    },
    {
      icon: Award,
      title: "Quality",
      description: "Uncompromising commitment to craftsmanship and attention to detail.",
    },
  ];

  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
          )}
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-display font-extrabold mb-6">
              About{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-indigo-600">
                Our Studio
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Creating architectural excellence through human-centric design for 9 years
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-display font-bold mb-6">
                Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-indigo-600">Story</span>
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Anita Singh Construction Consultants was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Shahdara, Delhi NCR, we have spent 9 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach is rooted in human-centric design principles, focusing on creating spaces that prioritize user experience and functionality. We believe that great architecture should not only be visually stunning but also enhance the quality of life for those who inhabit it.
                </p>
                <p>
                  With a dedicated team of 8 professionals, we have successfully completed over 72 projects across residential, commercial, and institutional sectors. Each project reflects our commitment to excellence, innovation, and sustainable design practices.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/images/about-hero.png"
                alt="About Anita Singh Construction Consultants"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-indigo-600">Values</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide our work and define our approach
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-orange-400 dark:hover:border-orange-400 hover:shadow-2xl transition-all duration-300"
              >
                <value.icon className="w-12 h-12 mb-6 text-orange-600 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-display font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-24 bg-gradient-to-br from-orange-600 via-orange-500 to-indigo-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Our Credentials
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Proven track record of delivering exceptional architectural solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-6xl font-display font-bold mb-4">72+</div>
              <div className="text-lg text-white/90">Completed Projects</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-6xl font-display font-bold mb-4">8</div>
              <div className="text-lg text-white/90">Professional Team Members</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-6xl font-display font-bold mb-4">9</div>
              <div className="text-lg text-white/90">Years of Experience</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-indigo-600">Approach</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Human-centric design focused on user experience
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="space-y-8">
              {[
                {
                  title: "Understanding Your Vision",
                  description: "We begin every project by deeply understanding your needs, aspirations, and constraints. Through collaborative discussions, we ensure that your vision becomes the foundation of our design.",
                },
                {
                  title: "Thoughtful Design Process",
                  description: "Our design process combines creativity with technical expertise. We explore multiple concepts, refine ideas, and develop solutions that balance aesthetics, functionality, and sustainability.",
                },
                {
                  title: "Meticulous Execution",
                  description: "From detailed documentation to project coordination, we ensure every aspect is executed with precision. Our hands-on supervision guarantees that the final result matches the design intent.",
                },
                {
                  title: "Lasting Relationships",
                  description: "We believe in building long-term relationships with our clients. Our commitment extends beyond project completion, providing ongoing support and expertise whenever needed.",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-orange-600 to-indigo-600 flex items-center justify-center text-white font-display font-bold text-lg">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
