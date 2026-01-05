"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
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
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll get back to you soon.");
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
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="font-prata text-5xl md:text-7xl font-bold mb-6">
              Contact Us
            </h1>
            <p className="font-mulish text-xl md:text-2xl opacity-90">
              We'd love to hear about your project. Get in touch with us today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-prata text-4xl font-bold mb-8">
                Get in Touch
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary text-primary-foreground">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-mulish font-semibold text-lg mb-1">
                      Address
                    </h3>
                    <p className="font-mulish text-foreground/70">
                      Civil Lines, Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary text-primary-foreground">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-mulish font-semibold text-lg mb-1">
                      Phone
                    </h3>
                    <p className="font-mulish text-foreground/70">
                      +91-11-48193073
                    </p>
                    <p className="font-mulish text-foreground/70">
                      +91-7047926323
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary text-primary-foreground">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-mulish font-semibold text-lg mb-1">
                      Email
                    </h3>
                    <p className="font-mulish text-foreground/70 break-all">
                      contact@vikramiyerdesig@rediffmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary text-primary-foreground">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="font-mulish font-semibold text-lg mb-1">
                      Business Hours
                    </h3>
                    <p className="font-mulish text-foreground/70">
                      Mon-Fri: 10AM - 6PM
                    </p>
                    <p className="font-mulish text-foreground/70">
                      Sat: 10AM - 2PM
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-8 border-2 border-primary bg-primary/5">
                <h3 className="font-prata text-2xl font-bold mb-4">
                  Why Choose Us?
                </h3>
                <ul className="space-y-2 font-mulish text-foreground/80">
                  <li>• 21 years of architectural excellence</li>
                  <li>• 119+ successfully completed projects</li>
                  <li>• Award-winning designs</li>
                  <li>• Dedicated team of 7 professionals</li>
                  <li>• Timely project delivery</li>
                </ul>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <form
                onSubmit={handleSubmit}
                className="border-2 border-foreground p-8"
              >
                <h2 className="font-prata text-3xl font-bold mb-6">
                  Send us a Message
                </h2>

                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-mulish font-semibold mb-2"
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
                      className="w-full px-4 py-3 border-2 border-foreground rounded-none font-mulish focus:border-primary focus:outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block font-mulish font-semibold mb-2"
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
                      className="w-full px-4 py-3 border-2 border-foreground rounded-none font-mulish focus:border-primary focus:outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-mulish font-semibold mb-2"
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
                      className="w-full px-4 py-3 border-2 border-foreground rounded-none font-mulish focus:border-primary focus:outline-none transition-colors"
                      placeholder="+91 XXXXXXXXXX"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="projectType"
                      className="block font-mulish font-semibold mb-2"
                    >
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-foreground rounded-none font-mulish focus:border-primary focus:outline-none transition-colors bg-background"
                    >
                      <option value="">Select Project Type</option>
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="heritage">Heritage Conservation</option>
                      <option value="landscape">Landscape Architecture</option>
                      <option value="educational">Educational Spaces</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-mulish font-semibold mb-2"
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
                      className="w-full px-4 py-3 border-2 border-foreground rounded-none font-mulish focus:border-primary focus:outline-none transition-colors resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-primary text-primary-foreground font-mulish font-semibold rounded-none hover:bg-primary/90 transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px]"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-prata text-4xl md:text-5xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="font-mulish text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Schedule a free consultation to discuss your project requirements
              and explore how we can bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+911148193073"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-mulish font-semibold rounded-none hover:bg-primary/90 transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px]"
              >
                <Phone size={20} />
                Call Now
              </a>
              <a
                href="mailto:contact@vikramiyerdesig@rediffmail.com"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-secondary-foreground font-mulish font-semibold rounded-none border-2 border-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Mail size={20} />
                Email Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
