"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Building2, Heart, ArrowRight, Check } from "lucide-react";
import { Boxes } from "@/components/ui/background-boxes";
import { DottedSurface } from "@/components/ui/dotted-surface";

const services = [
  {
    title: "Commercial Spaces",
    description: "Professional commercial spaces services delivered with expertise and innovation.",
    icon: Building2,
    deliverables: ["Comprehensive design documentation", "3D visualizations and renderings", "Project coordination and supervision"],
  },
  {
    title: "Healthcare Architecture",
    description: "Professional healthcare architecture services delivered with expertise and innovation.",
    icon: Heart,
    deliverables: ["Comprehensive design documentation", "3D visualizations and renderings", "Project coordination and supervision"],
  },
];

export default function Services() {
  return (
    <div className="pt-20">
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-smaragdine-50 via-white to-smaragdine-100">
        <Boxes className="opacity-20" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="font-heading text-5xl md:text-7xl font-bold text-gray-900 mb-6">Our Services</motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="font-body text-xl text-gray-600">Comprehensive architectural services tailored to your needs.</motion.p>
        </div>
      </section>
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div key={service.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="grid md:grid-cols-2 gap-12 items-center">
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <div className="relative p-12 bg-gradient-to-br from-smaragdine-50 to-white rounded-2xl border-2 border-smaragdine-200">
                    <service.icon className="w-20 h-20 text-smaragdine-600 mb-6" />
                    <h2 className="font-heading text-3xl font-bold text-gray-900 mb-4">{service.title}</h2>
                    <p className="font-body text-gray-600 mb-6">{service.description}</p>
                    <div><h3 className="font-heading text-lg font-semibold text-gray-900 mb-3">What We Deliver</h3><ul className="space-y-2">{service.deliverables.map((item) => (<li key={item} className="flex items-start font-body text-gray-600"><Check className="w-5 h-5 text-smaragdine-600 mr-2 flex-shrink-0 mt-0.5" /><span>{item}</span></li>))}</ul></div>
                  </div>
                </div>
                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <div className="relative h-96 rounded-2xl bg-gradient-to-br from-smaragdine-200 to-smaragdine-400 overflow-hidden"><DottedSurface className="opacity-30" /></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 bg-gradient-to-br from-smaragdine-600 to-smaragdine-700 text-white relative overflow-hidden">
        <DottedSurface className="opacity-20" dotColor="rgba(255, 255, 255, 0.3)" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">Start Your Project Today</h2>
          <p className="font-body text-xl mb-12 text-smaragdine-100">Contact us for a free consultation.</p>
          <Link href="/contact" className="inline-flex items-center px-8 py-4 bg-white text-smaragdine-600 font-body font-semibold rounded-lg hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl">Contact Us<ArrowRight className="ml-2 w-5 h-5" /></Link>
        </div>
      </section>
    </div>
  );
}