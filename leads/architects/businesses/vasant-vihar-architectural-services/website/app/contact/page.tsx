"use client";
import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({name: "", email: "", phone: "", message: ""});
  const contactInfo = [{icon: MapPin, title: "Location", details: "Janakpuri, Delhi NCR"}, {icon: Phone, title: "Phone", details: "+91-11-78642888"}, {icon: Mail, title: "Email", details: "info@vasantvihararch.com"}];
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); console.log(formData); };
  return (
    <div className="min-h-screen">
      <section className="relative py-20 overflow-hidden">
        <AnimatedGridPattern className="opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} className="text-center mb-16">
            <h1 className="text-6xl font-cardo font-bold text-bole-800 mb-6">Contact Us</h1>
            <p className="text-xl text-bole-600 font-fira">Let's discuss your architectural vision</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div initial={{opacity: 0, x: -30}} animate={{opacity: 1, x: 0}} transition={{delay: 0.2}} className="space-y-8">
              <div>
                <h2 className="text-3xl font-cardo font-bold text-bole-800 mb-6">Get In Touch</h2>
                <div className="space-y-6">
                  {contactInfo.map((item, idx) => (<div key={idx} className="flex items-start gap-4 p-4 bg-gradient-to-br from-bole-50 to-clay-50 rounded-lg">
                    <div className="p-3 bg-bole-600 text-white rounded-lg"><item.icon className="w-6 h-6" /></div>
                    <div><h3 className="font-cardo font-bold text-bole-800 mb-1">{item.title}</h3><p className="text-bole-600 font-fira">{item.details}</p></div>
                  </div>))}
                </div>
              </div>
            </motion.div>
            <motion.div initial={{opacity: 0, x: 30}} animate={{opacity: 1, x: 0}} transition={{delay: 0.4}}>
              <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl border border-bole-200">
                <div className="space-y-6">
                  <div><label className="block text-bole-700 font-fira font-medium mb-2">Name</label><input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 border border-bole-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-bole-500" required /></div>
                  <div><label className="block text-bole-700 font-fira font-medium mb-2">Email</label><input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 border border-bole-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-bole-500" required /></div>
                  <div><label className="block text-bole-700 font-fira font-medium mb-2">Phone</label><input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 border border-bole-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-bole-500" /></div>
                  <div><label className="block text-bole-700 font-fira font-medium mb-2">Message</label><textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows={5} className="w-full px-4 py-3 border border-bole-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-bole-500 resize-none" required /></div>
                  <button type="submit" className="w-full bg-bole-600 text-white px-8 py-4 rounded-lg hover:bg-bole-700 transition-all font-fira text-lg inline-flex items-center justify-center gap-2">Send Message<Send className="w-5 h-5" /></button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}