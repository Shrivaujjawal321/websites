"use client";
import { motion } from "framer-motion";
import { Award, Users, Briefcase, TrendingUp } from "lucide-react";

export default function About() {
  const credentials = [{icon: Briefcase, value: "127+", label: "Completed Projects"}, {icon: Users, value: "5", label: "Professional Team Members"}, {icon: TrendingUp, value: "18", label: "Years of Experience"}];
  return (
    <div className="min-h-screen">
      <section className="py-20 bg-gradient-to-br from-bole-50 via-clay-50 to-terracotta-50">
        <div className="container mx-auto px-4">
          <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-6xl font-cardo font-bold text-bole-800 mb-6">About Vasant Vihar</h1>
            <p className="text-xl text-bole-600 font-fira">Creating architecture that transcends the ordinary and enriches lives</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{opacity: 0, x: -30}} animate={{opacity: 1, x: 0}} transition={{delay: 0.2}}>
              <h2 className="text-4xl font-cardo font-bold text-bole-800 mb-6">Our Story</h2>
              <div className="space-y-4 font-fira text-bole-700">
                <p>Vasant Vihar Architectural Services was founded with a singular vision: to create architecture that transcends the ordinary and enriches lives. Based in Janakpuri, we have spent 18 years transforming this vision into reality through thoughtful design and meticulous execution.</p>
                <p>Innovative solutions for modern living challenges</p>
              </div>
            </motion.div>
            <motion.div initial={{opacity: 0, x: 30}} animate={{opacity: 1, x: 0}} transition={{delay: 0.4}} className="bg-gradient-to-br from-bole-600 to-terracotta-dark rounded-2xl p-8 text-white">
              <h3 className="text-3xl font-cardo font-bold mb-6">Our Credentials</h3>
              <div className="space-y-6">
                {credentials.map((item, idx) => (<div key={idx} className="flex items-start gap-4">
                  <div className="p-3 bg-white/20 rounded-lg"><item.icon className="w-6 h-6" /></div>
                  <div><div className="text-3xl font-bold font-cardo">{item.value}</div><div className="text-clay-light font-fira">{item.label}</div></div>
                </div>))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}