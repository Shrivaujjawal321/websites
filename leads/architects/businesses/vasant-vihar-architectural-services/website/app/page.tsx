"use client";
import { motion, AnimatePresence } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { ArrowRight, Award, Users, Building2, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const services = [{id: 1, title: "Commercial Spaces", desc: "Expert commercial spaces solutions for your project", icon: Building2}, {id: 2, title: "Residential Design", desc: "Expert residential design solutions for your project", icon: Users}];
  const stats = [{value: "127+", label: "Projects Completed"}, {value: "18", label: "Years Experience"}, {value: "5", label: "Team Members"}, {value: "95%", label: "Client Satisfaction"}];
  return (
    <div className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-bole-50 via-clay-50 to-terracotta-50">
        <div className="absolute inset-0 opacity-30"><div className="absolute inset-0" style={{backgroundImage: "linear-gradient(to right, #79443B 1px, transparent 1px), linear-gradient(to bottom, #79443B 1px, transparent 1px)", backgroundSize: "80px 80px"}} /></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{opacity: 0, y: 30}} animate={{opacity: 1, y: 0}} transition={{duration: 0.8}} className="text-center max-w-4xl mx-auto">
            <h1 className="text-6xl md:text-8xl font-cardo font-bold text-bole-800 mb-6 leading-tight">Vasant Vihar<br />Architectural Services</h1>
            <p className="text-xl md:text-2xl text-bole-600 mb-8 font-fira">Transforming Spaces with Sustainable Green Architecture Design</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/portfolio" className="bg-bole-600 text-white px-8 py-4 rounded-md hover:bg-bole-700 transition-all font-fira text-lg inline-flex items-center justify-center gap-2 group">View Projects<ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></Link>
              <Link href="/contact" className="border-2 border-bole-600 text-bole-700 px-8 py-4 rounded-md hover:bg-bole-50 transition-all font-fira text-lg">Contact Us</Link>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{opacity: 0}} whileInView={{opacity: 1}} viewport={{once: true}} className="text-center mb-16">
            <h2 className="text-5xl font-cardo font-bold text-bole-800 mb-4">Our Services</h2>
            <p className="text-xl text-bole-600 font-fira">Comprehensive architectural solutions tailored to your vision</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {services.map((service) => (<div key={service.id} onMouseEnter={() => setHoveredCard(service.id)} onMouseLeave={() => setHoveredCard(null)} className="relative border border-bole-200 rounded-lg overflow-hidden h-96 group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-bole-100 to-clay-100 opacity-50" />
              <AnimatePresence>{hoveredCard === service.id && (<motion.div initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}} className="absolute inset-0"><CanvasRevealEffect animationSpeed={3} containerClassName="bg-bole-700" colors={[[121, 68, 59], [201, 104, 92]]} dotSize={2} /></motion.div>)}</AnimatePresence>
              <div className="relative z-10 p-8 h-full flex flex-col items-center justify-center text-center">
                <div className="mb-4 p-4 rounded-full bg-bole-600 text-white group-hover:bg-white group-hover:text-bole-700 transition-colors"><service.icon className="w-12 h-12" /></div>
                <h3 className="text-2xl font-cardo font-bold text-bole-800 mb-3 group-hover:text-white transition-colors">{service.title}</h3>
                <p className="text-bole-600 font-fira group-hover:text-clay-100 transition-colors">{service.desc}</p>
              </div>
            </div>))}
          </div>
        </div>
      </section>
      <section className="py-20 bg-bole-700">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (<motion.div key={idx} initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}} transition={{delay: idx * 0.1}} className="text-center">
              <div className="text-5xl font-cardo font-bold text-white mb-2">{stat.value}</div>
              <div className="text-clay-light font-fira">{stat.label}</div>
            </motion.div>))}
          </div>
        </div>
      </section>
      <section className="py-20 bg-gradient-to-br from-terracotta-50 to-clay-50">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}}>
            <h2 className="text-5xl font-cardo font-bold text-bole-800 mb-6">Ready to Start Your Project?</h2>
            <p className="text-xl text-bole-600 mb-8 font-fira max-w-2xl mx-auto">Let's collaborate to bring your architectural vision to life. Contact us today for a free consultation.</p>
            <Link href="/contact" className="bg-bole-600 text-white px-8 py-4 rounded-md hover:bg-bole-700 transition-all font-fira text-lg inline-flex items-center gap-2">Schedule Consultation<ArrowRight className="w-5 h-5" /></Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}