"use client";
import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import { Building2, Users, CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Services() {
  const services = [{icon: Building2, title: "Commercial Spaces", desc: "Professional commercial spaces services delivered with expertise, innovation, and attention to detail that defines Vasant Vihar Architectural Services.", deliverables: ["Comprehensive design documentation", "3D visualizations and renderings", "Project coordination and supervision"]}, {icon: Users, title: "Residential Design", desc: "Professional residential design services delivered with expertise, innovation, and attention to detail that defines Vasant Vihar Architectural Services.", deliverables: ["Comprehensive design documentation", "3D visualizations and renderings", "Project coordination and supervision"]}];
  return (
    <div className="min-h-screen">
      <section className="relative h-96 overflow-hidden">
        <Vortex backgroundColor="#79443B" baseHue={14} rangeHue={20} particleCount={500} className="flex items-center flex-col justify-center px-4 w-full h-full">
          <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} className="text-center">
            <h1 className="text-6xl font-cardo font-bold text-white mb-4">Our Services</h1>
            <p className="text-xl text-clay-light font-fira">Comprehensive architectural solutions tailored to meet your unique requirements</p>
          </motion.div>
        </Vortex>
      </section>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {services.map((service, idx) => (<motion.div key={idx} initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}} transition={{delay: idx * 0.2}} className="bg-gradient-to-br from-bole-50 to-clay-50 rounded-2xl p-8 border border-bole-200">
              <div className="mb-6 p-4 bg-bole-600 text-white rounded-lg inline-block"><service.icon className="w-8 h-8" /></div>
              <h3 className="text-3xl font-cardo font-bold text-bole-800 mb-4">{service.title}</h3>
              <p className="text-bole-600 font-fira mb-6">{service.desc}</p>
              <h4 className="text-xl font-cardo font-bold text-bole-700 mb-4">What We Deliver</h4>
              <ul className="space-y-3">
                {service.deliverables.map((item, i) => (<li key={i} className="flex items-start gap-2 text-bole-600 font-fira"><CheckCircle className="w-5 h-5 text-terracotta mt-1 flex-shrink-0" /><span>{item}</span></li>))}
              </ul>
            </motion.div>))}
          </div>
        </div>
      </section>
      <section className="py-20 bg-gradient-to-br from-terracotta-50 to-clay-50">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}}>
            <h2 className="text-5xl font-cardo font-bold text-bole-800 mb-6">Start Your Project Today</h2>
            <p className="text-xl text-bole-600 mb-8 font-fira max-w-2xl mx-auto">Contact us to discuss your requirements and get a free consultation.</p>
            <Link href="/contact" className="bg-bole-600 text-white px-8 py-4 rounded-md hover:bg-bole-700 transition-all font-fira text-lg inline-flex items-center gap-2">Contact Us<ArrowRight className="w-5 h-5" /></Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}