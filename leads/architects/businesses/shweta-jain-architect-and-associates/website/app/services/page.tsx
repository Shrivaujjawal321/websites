"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Palette, TreePine, Landmark, Home, Building, CheckCircle2, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

const beams = [
  {
    path: "M269 220.5H16.5C10.9772 220.5 6.5 224.977 6.5 230.5V398.5",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["0%", "0%", "200%"],
        x2: ["0%", "0%", "180%"],
        y1: ["80%", "0%", "0%"],
        y2: ["100%", "20%", "20%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 6.5, cy: 398.5, r: 6 },
      { cx: 269, cy: 220.5, r: 6 }
    ]
  },
  {
    path: "M568 200H841C846.523 200 851 195.523 851 190V40",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["20%", "100%", "100%"],
        x2: ["0%", "90%", "90%"],
        y1: ["80%", "80%", "-20%"],
        y2: ["100%", "100%", "0%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 851, cy: 34, r: 6.5 },
      { cx: 568, cy: 200, r: 6 }
    ]
  },
  {
    path: "M425.5 274V333C425.5 338.523 421.023 343 415.5 343H152C146.477 343 142 347.477 142 353V426.5",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["20%", "100%", "100%"],
        x2: ["0%", "90%", "90%"],
        y1: ["80%", "80%", "-20%"],
        y2: ["100%", "100%", "0%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 142, cy: 427, r: 6.5 },
      { cx: 425.5, cy: 274, r: 6 }
    ]
  },
];

const gradientColors = {
  start: "#FE28A2",
  middle: "#FF6DC4",
  end: "#C41E7E"
};

export default function Services() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section with Pulse Beams */}
      <section className="relative">
        <PulseBeams
          beams={beams}
          gradientColors={gradientColors}
          className="h-[70vh] bg-gray-900"
          baseColor="#FE28A2"
          accentColor="#FF6DC4"
        >
          <div className="text-center z-20">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-heading text-6xl md:text-7xl font-bold text-white mb-6"
            >
              Our <span className="text-persianrose-400">Services</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto"
            >
              Comprehensive architectural solutions tailored to your vision
            </motion.p>
          </div>
        </PulseBeams>
      </section>

      {/* Main Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16">
            <ServiceDetail
              icon={<TreePine className="w-12 h-12" />}
              title="Landscape Architecture"
              description="Transform outdoor spaces into harmonious environments that blend natural beauty with functional design. Our landscape architecture services create sustainable, aesthetically pleasing outdoor areas that enhance your property's value and appeal."
              features={[
                "Site Analysis & Planning",
                "Garden & Park Design",
                "Urban Landscaping",
                "Sustainable Water Features",
                "Hardscape & Softscape Integration",
                "Irrigation System Design"
              ]}
              reverse={false}
            />

            <ServiceDetail
              icon={<Landmark className="w-12 h-12" />}
              title="Heritage Conservation"
              description="Preserve the architectural legacy of historical buildings while adapting them for contemporary use. Our heritage conservation expertise ensures that cultural significance is maintained while meeting modern functional requirements."
              features={[
                "Historical Building Assessment",
                "Restoration & Renovation",
                "Structural Stabilization",
                "Period-Appropriate Materials",
                "Documentation & Research",
                "Adaptive Reuse Planning"
              ]}
              reverse={true}
            />

            <ServiceDetail
              icon={<Palette className="w-12 h-12" />}
              title="Interior Architecture"
              description="Create immersive interior experiences that reflect your unique personality and lifestyle. Our interior architecture services focus on spatial design, material selection, and creating cohesive environments that inspire and delight."
              features={[
                "Space Planning & Optimization",
                "Custom Furniture Design",
                "Material & Finish Selection",
                "Lighting Design",
                "Color Consulting",
                "3D Visualization"
              ]}
              reverse={false}
            />

            <ServiceDetail
              icon={<Home className="w-12 h-12" />}
              title="Residential Design"
              description="Design homes that perfectly balance aesthetics, functionality, and comfort. From contemporary villas to traditional homes, we create living spaces that reflect your lifestyle and aspirations."
              features={[
                "Custom Home Design",
                "Villa & Bungalow Planning",
                "Apartment Renovations",
                "Kitchen & Bathroom Design",
                "Home Extensions",
                "Smart Home Integration"
              ]}
              reverse={true}
            />

            <ServiceDetail
              icon={<Building className="w-12 h-12" />}
              title="Commercial Architecture"
              description="Develop commercial spaces that drive business success while creating inspiring work environments. Our commercial projects combine brand identity, functionality, and employee well-being."
              features={[
                "Office Space Design",
                "Retail & Showroom Planning",
                "Restaurant & Hospitality",
                "Corporate Campus Design",
                "Mixed-Use Developments",
                "Workspace Strategy"
              ]}
              reverse={false}
            />

            <ServiceDetail
              icon={<Building2 className="w-12 h-12" />}
              title="Urban Planning"
              description="Shape the future of urban environments with sustainable, people-centric planning solutions. Our urban planning services create vibrant, livable communities that balance growth with quality of life."
              features={[
                "Master Planning",
                "Zoning & Land Use",
                "Infrastructure Planning",
                "Community Development",
                "Transit-Oriented Design",
                "Sustainability Planning"
              ]}
              reverse={true}
            />
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-5xl font-bold text-gray-900 mb-4">Our Process</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A proven approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <ProcessStep
              number="01"
              title="Discovery"
              description="Understanding your vision, requirements, and project goals through detailed consultation"
            />
            <ProcessStep
              number="02"
              title="Design"
              description="Creating innovative concepts and detailed plans that bring your vision to life"
            />
            <ProcessStep
              number="03"
              title="Development"
              description="Refining designs with technical drawings, 3D visualizations, and material selections"
            />
            <ProcessStep
              number="04"
              title="Delivery"
              description="Overseeing construction and ensuring flawless execution of the final design"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-persianrose-600 to-persianrose-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 grain opacity-20"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-5xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 text-white/90">
              Let's discuss how we can bring your architectural vision to life
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-persianrose-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl"
            >
              Contact Us Today
              <ArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function ServiceDetail({ icon, title, description, features, reverse }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${reverse ? 'lg:grid-flow-dense' : ''}`}
    >
      <div className={reverse ? 'lg:col-start-2' : ''}>
        <div className="w-20 h-20 rounded-full bg-persianrose-100 flex items-center justify-center mb-6 text-persianrose-600">
          {icon}
        </div>
        <h3 className="font-heading text-4xl font-bold text-gray-900 mb-4">{title}</h3>
        <p className="text-lg text-gray-600 mb-8">{description}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((feature: string, index: number) => (
            <div key={index} className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-persianrose-600 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">{feature}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={`relative h-96 rounded-2xl overflow-hidden shadow-2xl ${reverse ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-persianrose-400 to-persianrose-600 opacity-20"></div>
        <AnimatedGridPattern
          numSquares={20}
          maxOpacity={0.3}
          duration={3}
          repeatDelay={1}
          className="opacity-50"
        />
      </div>
    </motion.div>
  );
}

function ProcessStep({ number, title, description }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative"
    >
      <div className="text-7xl font-bold text-persianrose-200 mb-4">{number}</div>
      <h3 className="font-heading text-2xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
}
