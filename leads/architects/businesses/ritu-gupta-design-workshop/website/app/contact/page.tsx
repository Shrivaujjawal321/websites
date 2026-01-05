"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will get back to you soon.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-wenge-dark via-wenge to-wenge-light overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.2}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-wenge-light/20 stroke-wenge-light/20"
          )}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-heading font-bold text-white mb-6"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-200 max-w-3xl mx-auto"
          >
            Let's discuss your architectural vision and bring it to life
          </motion.p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-heading font-bold text-wenge-dark mb-6">
                Get in Touch
              </h2>
              <p className="text-lg text-wenge mb-8">
                Have a project in mind? We'd love to hear from you. Reach out to us and let's create something extraordinary together.
              </p>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-wenge/10 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-wenge" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-wenge-dark mb-1">Office Address</h3>
                    <p className="text-wenge">Rajouri Garden, Delhi NCR</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-wenge/10 rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-wenge" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-wenge-dark mb-1">Phone</h3>
                    <a href="tel:+911152306171" className="text-wenge hover:text-wenge-dark transition-colors">
                      +91-11-52306171
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-wenge/10 rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-wenge" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-wenge-dark mb-1">Email</h3>
                    <a href="mailto:info@rituguptadesign.com" className="text-wenge hover:text-wenge-dark transition-colors">
                      info@rituguptadesign.com
                    </a>
                  </div>
                </div>

                {/* Office Hours */}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-wenge/10 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-wenge" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-wenge-dark mb-1">Office Hours</h3>
                    <p className="text-wenge">Monday - Saturday: 10:00 AM - 6:00 PM</p>
                    <p className="text-wenge">Sunday: Closed</p>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="mt-8 rounded-lg overflow-hidden shadow-lg">
                <div className="bg-gradient-to-br from-wenge/20 to-wenge-light/20 h-64 flex items-center justify-center">
                  <p className="text-wenge font-semibold">Map Location: Rajouri Garden, Delhi NCR</p>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-lg p-8 shadow-lg"
            >
              <h2 className="text-3xl font-heading font-bold text-wenge-dark mb-6">
                Send us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-wenge-dark mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-wenge/20 rounded-md focus:outline-none focus:ring-2 focus:ring-wenge focus:border-transparent transition-all"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-wenge-dark mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-wenge/20 rounded-md focus:outline-none focus:ring-2 focus:ring-wenge focus:border-transparent transition-all"
                    placeholder="john@example.com"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-wenge-dark mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-wenge/20 rounded-md focus:outline-none focus:ring-2 focus:ring-wenge focus:border-transparent transition-all"
                    placeholder="+91 98765 43210"
                  />
                </div>

                {/* Service */}
                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-wenge-dark mb-2">
                    Service Interest
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-wenge/20 rounded-md focus:outline-none focus:ring-2 focus:ring-wenge focus:border-transparent transition-all"
                  >
                    <option value="">Select a service</option>
                    <option value="residential">Residential Design</option>
                    <option value="hospitality">Hospitality Design</option>
                    <option value="landscape">Landscape Architecture</option>
                    <option value="sustainable">Sustainable Architecture</option>
                    <option value="consultation">General Consultation</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-wenge-dark mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-wenge/20 rounded-md focus:outline-none focus:ring-2 focus:ring-wenge focus:border-transparent transition-all resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-wenge text-white font-semibold rounded-md hover:bg-wenge-dark transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send size={20} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-wenge-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Prefer to Talk Directly?
            </h2>
            <p className="text-xl text-gray-300 mb-6">
              Call us now for immediate assistance
            </p>
            <a
              href="tel:+911152306171"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-wenge-dark font-semibold rounded-md hover:bg-gray-100 transition-colors duration-300"
            >
              <Phone size={20} />
              +91-11-52306171
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
