"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { Building2, Users, Target, Award } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-muted to-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
              About Vasant Kunj Urban Designers
            </h1>
            <p className="text-xl md:text-2xl text-foreground/70">
              24 years of architectural excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Canvas Reveal Cards Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            <Card
              title="Our Vision"
              icon={<Target className="h-10 w-10" />}
              description="Creating architecture that transcends the ordinary"
            >
              <CanvasRevealEffect
                animationSpeed={3}
                containerClassName="bg-primary"
                colors={[[210, 105, 30]]}
                dotSize={2}
              />
            </Card>

            <Card
              title="Our Team"
              icon={<Users className="h-10 w-10" />}
              description="8 dedicated professionals committed to excellence"
            >
              <CanvasRevealEffect
                animationSpeed={3}
                containerClassName="bg-secondary"
                colors={[
                  [139, 69, 19],
                  [205, 133, 63],
                ]}
                dotSize={2}
              />
            </Card>

            <Card
              title="Our Legacy"
              icon={<Award className="h-10 w-10" />}
              description="144+ projects delivered with precision"
            >
              <CanvasRevealEffect
                animationSpeed={3}
                containerClassName="bg-accent"
                colors={[[205, 133, 63]]}
                dotSize={2}
              />
            </Card>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-8 text-foreground">Our Story</h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-foreground/80 text-lg leading-relaxed mb-6">
                  Vasant Kunj Urban Designers was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Mayur Vihar, we have spent 24 years transforming this vision into reality through thoughtful design and meticulous execution.
                </p>
                <p className="text-foreground/80 text-lg leading-relaxed mb-6">
                  Our approach combines innovative solutions with timeless design principles, creating spaces that are not only beautiful but also functional and sustainable. We believe that great architecture should serve its community while pushing the boundaries of what's possible.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-12 text-foreground text-center">
                Our Credentials
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center p-8 bg-muted rounded-lg border-2 border-border hover:border-primary transition-all duration-300">
                  <div className="text-5xl font-bold text-primary mb-4">144+</div>
                  <div className="text-xl font-semibold text-foreground mb-2">
                    Completed Projects
                  </div>
                  <p className="text-foreground/70">
                    Successfully delivered across various sectors
                  </p>
                </div>

                <div className="text-center p-8 bg-muted rounded-lg border-2 border-border hover:border-primary transition-all duration-300">
                  <div className="text-5xl font-bold text-primary mb-4">8</div>
                  <div className="text-xl font-semibold text-foreground mb-2">
                    Team Members
                  </div>
                  <p className="text-foreground/70">
                    Experienced professionals dedicated to your project
                  </p>
                </div>

                <div className="text-center p-8 bg-muted rounded-lg border-2 border-border hover:border-primary transition-all duration-300">
                  <div className="text-5xl font-bold text-primary mb-4">24</div>
                  <div className="text-xl font-semibold text-foreground mb-2">
                    Years Experience
                  </div>
                  <p className="text-foreground/70">
                    Of architectural excellence and innovation
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-secondary to-accent text-primary-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl font-bold mb-6">Our Values</h2>
            <p className="text-xl mb-12 text-primary-foreground/90">
              The principles that guide every project we undertake
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6">
                <Building2 size={48} className="mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-3">Innovation</h3>
                <p className="text-primary-foreground/80">
                  Pushing boundaries while respecting tradition
                </p>
              </div>
              <div className="p-6">
                <Target size={48} className="mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-3">Excellence</h3>
                <p className="text-primary-foreground/80">
                  Uncompromising quality in every detail
                </p>
              </div>
              <div className="p-6">
                <Users size={48} className="mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-3">Collaboration</h3>
                <p className="text-primary-foreground/80">
                  Working together to achieve greatness
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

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
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border border-border group/canvas-card flex items-center justify-center max-w-sm w-full mx-auto p-4 relative h-[30rem] rounded-lg bg-background hover:border-primary transition-all duration-300"
    >
      <Icon className="absolute h-6 w-6 -top-3 -left-3 text-foreground" />
      <Icon className="absolute h-6 w-6 -bottom-3 -left-3 text-foreground" />
      <Icon className="absolute h-6 w-6 -top-3 -right-3 text-foreground" />
      <Icon className="absolute h-6 w-6 -bottom-3 -right-3 text-foreground" />

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full w-full absolute inset-0 rounded-lg"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20">
        <div className="text-center group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0 transition duration-200 w-full mx-auto flex items-center justify-center text-foreground group-hover/canvas-card:text-background">
          {icon}
        </div>
        <h2 className="text-xl opacity-0 group-hover/canvas-card:opacity-100 relative z-10 text-foreground mt-4 font-bold group-hover/canvas-card:text-background group-hover/canvas-card:-translate-y-2 transition duration-200 text-center">
          {title}
        </h2>
        <p className="text-sm opacity-0 group-hover/canvas-card:opacity-100 relative z-10 text-foreground/70 mt-2 group-hover/canvas-card:text-background/90 transition duration-200 text-center">
          {description}
        </p>
      </div>
    </div>
  );
};

const Icon = ({ className, ...rest }: any) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={className}
      {...rest}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
};
