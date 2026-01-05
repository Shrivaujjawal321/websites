"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      projectType: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-coffee-900 text-coffee-100 overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
            "inset-x-0 h-full",
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-coffee-300">
              We'd love to hear about your project. Get in touch with us today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-coffee-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-coffee-900 mb-8">
                Get in Touch
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-coffee-700 text-coffee-100 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-coffee-900 mb-1">
                      Address
                    </h3>
                    <p className="text-coffee-700 font-work">
                      Defence Colony, Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-coffee-700 text-coffee-100 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-coffee-900 mb-1">
                      Phone
                    </h3>
                    <p className="text-coffee-700 font-work">
                      <a
                        href="tel:+911196968909"
                        className="hover:text-coffee-600 transition-colors"
                      >
                        +91-11-96968909
                      </a>
                    </p>
                    <p className="text-coffee-700 font-work">
                      <a
                        href="tel:+919980179834"
                        className="hover:text-coffee-600 transition-colors"
                      >
                        +91-9980179834
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-coffee-700 text-coffee-100 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-coffee-900 mb-1">
                      Email
                    </h3>
                    <p className="text-coffee-700 font-work">
                      <a
                        href="mailto:contact@vasantkunjarchi@hotmail.com"
                        className="hover:text-coffee-600 transition-colors"
                      >
                        contact@vasantkunjarchi@hotmail.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-coffee-700 text-coffee-100 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-coffee-900 mb-1">
                      Office Hours
                    </h3>
                    <p className="text-coffee-700 font-work">
                      Monday - Friday: 10:00 AM - 6:00 PM
                    </p>
                    <p className="text-coffee-700 font-work">
                      Saturday: 10:00 AM - 2:00 PM
                    </p>
                    <p className="text-coffee-700 font-work">Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 bg-coffee-800 p-8 rounded-lg text-coffee-100">
                <h3 className="text-2xl font-bold mb-4">Why Contact Us?</h3>
                <ul className="space-y-3 font-work">
                  <li className="flex items-start gap-2">
                    <span className="text-coffee-400">•</span>
                    <span>Free initial consultation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-coffee-400">•</span>
                    <span>Expert architectural guidance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-coffee-400">•</span>
                    <span>22 years of experience</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-coffee-400">•</span>
                    <span>Customized design solutions</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-xl">
                <h2 className="text-3xl font-bold text-coffee-900 mb-6">
                  Send us a Message
                </h2>

                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-coffee-900 mb-2 font-work"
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
                      className="w-full px-4 py-3 border-2 border-coffee-300 rounded-lg focus:border-coffee-600 focus:outline-none transition-colors font-work"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-coffee-900 mb-2 font-work"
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
                      className="w-full px-4 py-3 border-2 border-coffee-300 rounded-lg focus:border-coffee-600 focus:outline-none transition-colors font-work"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-coffee-900 mb-2 font-work"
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
                      className="w-full px-4 py-3 border-2 border-coffee-300 rounded-lg focus:border-coffee-600 focus:outline-none transition-colors font-work"
                      placeholder="+91-XXXXXXXXXX"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-sm font-semibold text-coffee-900 mb-2 font-work"
                    >
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-coffee-300 rounded-lg focus:border-coffee-600 focus:outline-none transition-colors font-work bg-white"
                    >
                      <option value="">Select Project Type</option>
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="educational">Educational</option>
                      <option value="urban">Urban Planning</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-coffee-900 mb-2 font-work"
                    >
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className="w-full px-4 py-3 border-2 border-coffee-300 rounded-lg focus:border-coffee-600 focus:outline-none transition-colors font-work resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-coffee-700 hover:bg-coffee-800 text-coffee-100 rounded-lg transition-colors font-work text-sm uppercase tracking-wider shadow-lg"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-coffee-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-coffee-900 mb-4">
              Visit Our Office
            </h2>
            <p className="text-lg text-coffee-700">
              Located in Defence Colony, Delhi NCR
            </p>
          </motion.div>

          <div className="bg-coffee-300 rounded-lg overflow-hidden shadow-xl h-96 flex items-center justify-center">
            <p className="text-coffee-700 font-work text-lg">
              Map Integration Placeholder - Defence Colony, Delhi NCR
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
