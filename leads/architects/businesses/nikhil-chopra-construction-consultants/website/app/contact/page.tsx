"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll get back to you soon.");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-bronze-900 text-white overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%]"
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bodoni font-bold mb-6">Contact Us</h1>
            <p className="text-xl md:text-2xl text-bronze-200 max-w-3xl mx-auto">
              We'd love to hear about your project. Get in touch with us today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bodoni font-bold text-bronze-700 mb-8">
                Get in Touch
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-bronze-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-bronze-500" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bodoni font-semibold text-bronze-700 mb-1">
                      Address
                    </h3>
                    <p className="text-bronze-600">
                      Noida Sector 18
                      <br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-bronze-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-bronze-500" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bodoni font-semibold text-bronze-700 mb-1">
                      Phone
                    </h3>
                    <p className="text-bronze-600">
                      <a
                        href="tel:+911144784319"
                        className="hover:text-bronze-500 transition-colors"
                      >
                        +91-11-44784319
                      </a>
                      <br />
                      <a
                        href="tel:+919823416519"
                        className="hover:text-bronze-500 transition-colors"
                      >
                        +91-98234-16519
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-bronze-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="text-bronze-500" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bodoni font-semibold text-bronze-700 mb-1">
                      Email
                    </h3>
                    <p className="text-bronze-600">
                      <a
                        href="mailto:info@nikhilchopracon.com"
                        className="hover:text-bronze-500 transition-colors"
                      >
                        info@nikhilchopracon.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-bronze-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="text-bronze-500" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bodoni font-semibold text-bronze-700 mb-1">
                      Hours
                    </h3>
                    <p className="text-bronze-600">
                      Mon-Fri: 10AM - 6PM
                      <br />
                      Sat: 10AM - 2PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 rounded-lg overflow-hidden shadow-lg h-64 bg-bronze-100">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80"
                  alt="Location"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-bronze-50 p-8 rounded-lg shadow-lg">
                <h2 className="text-3xl font-bodoni font-bold text-bronze-700 mb-6">
                  Send us a Message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-bronze-700 font-medium mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-bronze-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-bronze-500 focus:border-transparent transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-bronze-700 font-medium mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-bronze-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-bronze-500 focus:border-transparent transition-all"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-bronze-700 font-medium mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-bronze-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-bronze-500 focus:border-transparent transition-all"
                      placeholder="+91-XXXXX-XXXXX"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-bronze-700 font-medium mb-2"
                    >
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-bronze-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-bronze-500 focus:border-transparent transition-all"
                    >
                      <option value="">Select Project Type</option>
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="hospitality">Hospitality</option>
                      <option value="landscape">Landscape</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-bronze-700 font-medium mb-2"
                    >
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-3 bg-white border border-bronze-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-bronze-500 focus:border-transparent transition-all resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-bronze-500 text-white px-8 py-4 rounded-lg hover:bg-bronze-600 transition-all duration-300 font-medium shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                  >
                    <Send size={20} />
                    Send Message
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Contact Us */}
      <section className="py-20 bg-bronze-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bodoni font-bold text-bronze-700 mb-4">
              Why Choose Us
            </h2>
            <p className="text-xl text-bronze-600 max-w-3xl mx-auto">
              Experience excellence in every aspect of your project
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Free Consultation",
                description:
                  "Get expert advice and initial design concepts at no cost to understand how we can bring your vision to life.",
              },
              {
                title: "13+ Years Experience",
                description:
                  "Benefit from over a decade of architectural expertise across diverse project types and scales.",
              },
              {
                title: "Dedicated Support",
                description:
                  "Our team of 9 professionals ensures personalized attention throughout your project journey.",
              },
              {
                title: "Quick Response",
                description:
                  "We value your time and aim to respond to all inquiries within 24 hours.",
              },
              {
                title: "Transparent Process",
                description:
                  "Clear communication and detailed documentation keep you informed at every stage.",
              },
              {
                title: "Quality Guaranteed",
                description:
                  "With 116+ successful projects, we maintain the highest standards of design and execution.",
              },
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <h3 className="text-xl font-bodoni font-semibold text-bronze-700 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-bronze-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-bronze-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bodoni font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 text-bronze-100">
              Call us now for immediate assistance or schedule a consultation at your convenience
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+911144784319"
                className="px-8 py-4 bg-white text-bronze-700 rounded-lg hover:bg-bronze-50 transition-all duration-300 font-medium shadow-lg"
              >
                Call Now
              </a>
              <a
                href="mailto:info@nikhilchopracon.com"
                className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-bronze-700 transition-all duration-300 rounded-lg font-medium"
              >
                Email Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
