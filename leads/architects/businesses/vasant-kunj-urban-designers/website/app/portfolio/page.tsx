"use client";
import { motion } from "framer-motion";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import Image from "next/image";
import { Building, Calendar, MapPin } from "lucide-react";

export default function PortfolioPage() {
  const teamMembers = [
    {
      id: 1,
      name: "Lead Architect",
      designation: "Project Director",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
    },
    {
      id: 2,
      name: "Senior Designer",
      designation: "Design Lead",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    },
    {
      id: 3,
      name: "Project Manager",
      designation: "Operations",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    },
    {
      id: 4,
      name: "Interior Specialist",
      designation: "Interior Design",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    },
    {
      id: 5,
      name: "Sustainability Expert",
      designation: "Green Building",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    },
  ];

  const projects = [
    {
      title: "Commercial Excellence",
      category: "Commercial",
      year: "2024",
      location: "Delhi NCR",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
      description: "Modern commercial space with sustainable design principles",
    },
    {
      title: "Residential Harmony",
      category: "Residential",
      year: "2024",
      location: "Mayur Vihar",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      description: "Luxurious family home blending comfort with elegance",
    },
    {
      title: "Urban Innovation",
      category: "Mixed Use",
      year: "2023",
      location: "Vasant Kunj",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
      description: "Contemporary urban development with smart integration",
    },
    {
      title: "Healthcare Hub",
      category: "Healthcare",
      year: "2023",
      location: "South Delhi",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
      description: "State-of-the-art medical facility designed for patient wellbeing",
    },
    {
      title: "Sustainable Office",
      category: "Commercial",
      year: "2023",
      location: "Noida",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
      description: "Eco-friendly office space with net-zero energy goals",
    },
    {
      title: "Cultural Center",
      category: "Public",
      year: "2022",
      location: "Central Delhi",
      image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800&h=600&fit=crop",
      description: "Community space celebrating local heritage and culture",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-secondary to-accent text-primary-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Portfolio</h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-2xl mx-auto mb-12">
              Explore our portfolio of award-winning architectural designs
            </p>

            {/* Team Members with Animated Tooltip */}
            <div className="flex justify-center items-center mb-8">
              <div className="bg-background/10 backdrop-blur-sm rounded-full px-8 py-6">
                <p className="text-sm text-primary-foreground/80 mb-4">
                  Meet Our Expert Team
                </p>
                <AnimatedTooltip items={teamMembers} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-muted rounded-lg overflow-hidden border-2 border-border hover:border-primary transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-foreground/70 mb-4">{project.description}</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-foreground/60">
                      <Building size={16} className="text-primary" />
                      <span>{project.category}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-foreground/60">
                      <Calendar size={16} className="text-primary" />
                      <span>{project.year}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-foreground/60">
                      <MapPin size={16} className="text-primary" />
                      <span>{project.location}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl font-bold mb-12 text-foreground">
              Our Impact
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="p-6">
                <div className="text-5xl font-bold text-primary mb-2">144+</div>
                <div className="text-foreground/70">Projects Completed</div>
              </div>
              <div className="p-6">
                <div className="text-5xl font-bold text-primary mb-2">24</div>
                <div className="text-foreground/70">Years Experience</div>
              </div>
              <div className="p-6">
                <div className="text-5xl font-bold text-primary mb-2">8</div>
                <div className="text-foreground/70">Team Members</div>
              </div>
              <div className="p-6">
                <div className="text-5xl font-bold text-primary mb-2">95%</div>
                <div className="text-foreground/70">Client Satisfaction</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-secondary to-accent text-primary-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's Create Something Amazing Together
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/90">
              Ready to start your architectural journey? Get in touch with our team today.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-background text-foreground rounded-md hover:bg-background/90 transition-all duration-300 font-semibold shadow-lg"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
