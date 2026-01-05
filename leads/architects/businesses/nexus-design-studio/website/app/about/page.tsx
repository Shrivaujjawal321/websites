"use client";

import { motion } from "framer-motion";
import { Award, Users, Target, TrendingUp, CheckCircle2 } from "lucide-react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

const values = [
  {
    icon: Target,
    title: "Our Vision",
    description: "To create architecture that transcends the ordinary and enriches lives through thoughtful design and meticulous execution.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We are committed to delivering exceptional quality in every project, from concept to completion.",
  },
  {
    icon: Users,
    title: "Human-Centric",
    description: "Our designs prioritize user experience, creating spaces that enhance the lives of those who inhabit them.",
  },
  {
    icon: TrendingUp,
    title: "Innovation",
    description: "We combine traditional architectural principles with cutting-edge design solutions and sustainable practices.",
  },
];

const credentials = [
  { label: "Completed Projects", value: "96+" },
  { label: "Professional Team Members", value: "5" },
  { label: "Years of Experience", value: "20" },
  { label: "Client Satisfaction", value: "95%" },
];

const expertise = [
  "Urban Planning & Development",
  "Educational Space Design",
  "Hospitality Architecture",
  "Heritage Conservation",
  "Sustainable Design Solutions",
  "3D Visualization & Rendering",
  "Project Management",
  "Construction Supervision",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-primary/10 via-background to-secondary/10 overflow-hidden">
        <div className="absolute inset-0">
          <AnimatedGridPattern
            numSquares={25}
            maxOpacity={0.1}
            duration={3}
            repeatDelay={1}
            className={cn(
              "[mask-image:radial-gradient(400px_circle_at_center,white,transparent)]",
            )}
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              About Nexus Design Studio
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Creating architectural excellence for over two decades
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Nexus Design Studio was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Gurugram DLF Phase 1, we have spent 20 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p>
                  Our approach is deeply rooted in human-centric design, focusing on user experience and creating spaces that not only meet functional requirements but also inspire and uplift those who use them.
                </p>
                <p>
                  With a dedicated team of 5 professionals and over 96 completed projects, we have established ourselves as a trusted name in architectural design, specializing in urban planning, educational spaces, hospitality design, and heritage conservation.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80"
                alt="About Nexus Design Studio"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Credentials</h2>
            <p className="text-xl text-muted-foreground">
              Numbers that speak to our commitment and expertise
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {credentials.map((credential, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card p-8 rounded-lg shadow-lg text-center border border-border hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl font-bold text-primary mb-2">
                  {credential.value}
                </div>
                <div className="text-muted-foreground text-lg">
                  {credential.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Guiding principles that define how we work and what we stand for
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
                className="bg-card p-6 rounded-lg border border-border hover:border-primary transition-all hover:shadow-lg group"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all">
                  <value.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Expertise</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive architectural services delivered with precision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {expertise.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 bg-card p-4 rounded-lg border border-border hover:border-primary transition-all"
              >
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                <span className="text-lg">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Visit Our Studio</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Located in the heart of Gurugram DLF Phase 1, our studio is where ideas come to life. We welcome you to visit and discuss your architectural vision.
            </p>
            <div className="bg-card p-8 rounded-lg border border-border shadow-lg">
              <p className="text-lg mb-2">
                <strong className="text-primary">Address:</strong>
              </p>
              <p className="text-muted-foreground mb-6">
                Gurugram DLF Phase 1, Delhi NCR, India
              </p>
              <p className="text-lg mb-2">
                <strong className="text-primary">Office Hours:</strong>
              </p>
              <p className="text-muted-foreground">
                Monday - Friday: 10:00 AM - 6:00 PM<br />
                Saturday: 10:00 AM - 2:00 PM<br />
                Sunday: Closed
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
