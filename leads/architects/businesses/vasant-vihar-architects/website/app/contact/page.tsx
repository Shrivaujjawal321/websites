"use client";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { DottedSurface } from "@/components/ui/dotted-surface";

const contactInfo = [
  { icon: MapPin, title: "Location", details: ["Rohini", "Delhi NCR"] },
  { icon: Phone, title: "Phone", details: ["+91-11-90156216"] },
  { icon: Mail, title: "Email", details: ["info@vasantvihararch.com"] },
  { icon: Clock, title: "Business Hours", details: ["Mon-Sat: 9:00 AM - 6:00 PM", "Sunday: Closed"] },
];

export default function Contact() {
  return (
    <div className="pt-20">
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-smaragdine-600 to-smaragdine-700 text-white">
        <DottedSurface className="opacity-20" dotColor="rgba(255, 255, 255, 0.3)" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="font-heading text-5xl md:text-7xl font-bold mb-6">Contact Us</motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="font-body text-xl text-smaragdine-100">Let us bring your architectural vision to life</motion.p>
        </div>
      </section>
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-heading text-3xl font-bold text-gray-900 mb-6">Get In Touch</h2>
              <p className="font-body text-lg text-gray-600 mb-8">Have a project in mind? We would love to hear from you.</p>
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <motion.div key={item.title} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }} viewport={{ once: true }} className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-smaragdine-100 rounded-lg flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-smaragdine-600" />
                    </div>
                    <div className="ml-4">
                      <h3 className="font-heading font-semibold text-gray-900 mb-1">{item.title}</h3>
                      {item.details.map((detail) => (<p key={detail} className="font-body text-gray-600">{detail}</p>))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="bg-gradient-to-br from-smaragdine-50 to-white p-8 rounded-2xl border-2 border-smaragdine-200">
              <form className="space-y-6">
                <div><label htmlFor="name" className="block font-body font-medium text-gray-700 mb-2">Full Name</label><input type="text" id="name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-smaragdine-500 focus:border-transparent outline-none transition" placeholder="John Doe" /></div>
                <div><label htmlFor="email" className="block font-body font-medium text-gray-700 mb-2">Email Address</label><input type="email" id="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-smaragdine-500 focus:border-transparent outline-none transition" placeholder="john@example.com" /></div>
                <div><label htmlFor="phone" className="block font-body font-medium text-gray-700 mb-2">Phone Number</label><input type="tel" id="phone" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-smaragdine-500 focus:border-transparent outline-none transition" placeholder="+91 1234567890" /></div>
                <div><label htmlFor="message" className="block font-body font-medium text-gray-700 mb-2">Message</label><textarea id="message" rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-smaragdine-500 focus:border-transparent outline-none transition resize-none" placeholder="Tell us about your project..."></textarea></div>
                <button type="submit" className="w-full px-8 py-4 bg-smaragdine-600 text-white font-body font-semibold rounded-lg hover:bg-smaragdine-700 transition-all duration-200 shadow-lg hover:shadow-xl">Send Message</button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}