"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Trees, Building2, Store, GraduationCap, ArrowRight, Check } from "lucide-react";

export default function Services() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-copper-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-copper-900 mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto">
              Comprehensive architectural solutions tailored to your vision
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {/* Landscape Architecture */}
            <ServiceDetail
              icon={<Trees className="w-16 h-16" />}
              title="Landscape Architecture"
              description="Creating harmonious outdoor spaces that blend seamlessly with nature while serving functional and aesthetic purposes."
              features={[
                "Site analysis and master planning",
                "Sustainable landscape design",
                "Garden and park design",
                "Environmental restoration",
                "Irrigation and drainage systems",
                "Hardscape and softscape integration"
              ]}
              image="https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&auto=format&fit=crop"
              reverse={false}
            />

            {/* Urban Planning */}
            <ServiceDetail
              icon={<Building2 className="w-16 h-16" />}
              title="Urban Planning"
              description="Designing sustainable and livable urban environments that balance development with environmental preservation."
              features={[
                "Master planning and zoning",
                "Transportation planning",
                "Mixed-use development",
                "Smart city integration",
                "Public space design",
                "Community engagement strategies"
              ]}
              image="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&auto=format&fit=crop"
              reverse={true}
            />

            {/* Commercial Spaces */}
            <ServiceDetail
              icon={<Store className="w-16 h-16" />}
              title="Commercial Spaces"
              description="Modern commercial designs that inspire productivity and create memorable customer experiences."
              features={[
                "Office building design",
                "Retail space planning",
                "Hospitality architecture",
                "Mixed-use complexes",
                "Workplace optimization",
                "Brand-integrated design"
              ]}
              image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop"
              reverse={false}
            />

            {/* Educational Spaces */}
            <ServiceDetail
              icon={<GraduationCap className="w-16 h-16" />}
              title="Educational Spaces"
              description="Learning environments designed to foster growth, creativity, and collaboration among students and educators."
              features={[
                "School and campus planning",
                "Classroom and lab design",
                "Library and resource centers",
                "Outdoor learning spaces",
                "Safety and accessibility",
                "Future-ready infrastructure"
              ]}
              image="https://images.unsplash.com/photo-1562774053-701939374585?w=800&auto=format&fit=crop"
              reverse={true}
            />
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-copper-900 mb-4">
              Our Design Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A systematic approach to bringing your vision to life
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProcessStep
              number="01"
              title="Discovery"
              description="We begin by understanding your needs, goals, and vision through comprehensive consultations."
            />
            <ProcessStep
              number="02"
              title="Design"
              description="Our team creates innovative design concepts that align with your requirements and budget."
            />
            <ProcessStep
              number="03"
              title="Development"
              description="We refine the design, create detailed plans, and prepare all necessary documentation."
            />
            <ProcessStep
              number="04"
              title="Delivery"
              description="We oversee the implementation, ensuring quality and adherence to the approved design."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-copper-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Let's Discuss Your Project
          </h2>
          <p className="text-xl mb-8 text-copper-100">
            Ready to transform your space? Get in touch with our team to start your journey.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-copper-800 px-8 py-4 rounded-full hover:bg-gray-100 transition-all hover:shadow-xl hover:scale-105 text-lg font-semibold"
          >
            Start Your Project
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
}

function ServiceDetail({
  icon,
  title,
  description,
  features,
  image,
  reverse
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  image: string;
  reverse: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className={`grid md:grid-cols-2 gap-12 items-center ${reverse ? 'md:grid-flow-dense' : ''}`}
    >
      <div className={reverse ? 'md:col-start-2' : ''}>
        <div className="text-copper-600 mb-4">{icon}</div>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-copper-900 mb-4">
          {title}
        </h2>
        <p className="text-lg text-gray-700 mb-6">{description}</p>
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-copper-600 mt-1 flex-shrink-0" />
              <span className="text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={reverse ? 'md:col-start-1' : ''}>
        <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
          />
        </div>
      </div>
    </motion.div>
  );
}

function ProcessStep({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all text-center"
    >
      <div className="text-6xl font-heading font-bold text-copper-200 mb-4">{number}</div>
      <h3 className="text-xl font-heading font-bold text-copper-900 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
}
