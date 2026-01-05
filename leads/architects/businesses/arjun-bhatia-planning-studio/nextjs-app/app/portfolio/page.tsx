"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Commercial Excellence",
      description: "Modern commercial space with sustainable design principles",
      image: "/images/project-1.png",
      category: "Commercial",
      year: "2024",
      location: "Delhi NCR",
    },
    {
      title: "Residential Harmony",
      description: "Luxurious family home blending comfort with elegance",
      image: "/images/project-2.png",
      category: "Residential",
      year: "2024",
      location: "Connaught Place",
    },
    {
      title: "Urban Innovation",
      description: "Contemporary urban development with smart integration",
      image: "/images/project-3.png",
      category: "Mixed Use",
      year: "2023",
      location: "Greater Noida",
    },
    {
      title: "Sustainable Living",
      description: "Eco-friendly residential complex with green technology",
      image: "/images/project-1.png",
      category: "Residential",
      year: "2023",
      location: "Gurgaon",
    },
    {
      title: "Corporate Hub",
      description: "Modern office space designed for productivity and wellness",
      image: "/images/project-2.png",
      category: "Commercial",
      year: "2022",
      location: "Delhi",
    },
    {
      title: "Community Center",
      description: "Public space fostering community engagement and activities",
      image: "/images/project-3.png",
      category: "Public",
      year: "2022",
      location: "Noida",
    },
  ];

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
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-foreground">
              Our Portfolio
            </h1>
            <p className="text-xl text-muted-foreground">
              Explore our collection of award-winning architectural designs and completed projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl"
              >
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                  {/* Overlay Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex gap-2 mb-3">
                      <span className="px-3 py-1 text-xs rounded-full bg-primary/90 text-primary-foreground border border-primary">
                        {project.category}
                      </span>
                      <span className="px-3 py-1 text-xs rounded-full bg-background/90 text-foreground border border-border">
                        {project.year}
                      </span>
                    </div>
                    <h3 className="text-2xl font-serif font-bold mb-2 text-foreground">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {project.description}
                    </p>
                    <p className="text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {project.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
