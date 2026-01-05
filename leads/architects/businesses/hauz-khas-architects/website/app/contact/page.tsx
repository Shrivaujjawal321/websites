"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    projectLocation: "",
    budgetRange: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to a server
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        projectType: "",
        projectLocation: "",
        budgetRange: "",
        message: "",
      });
    }, 3000);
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
      <section className="py-20 bg-gradient-to-br from-tangerine-400 to-tangerine-500 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Let's Start a Conversation
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              We'd love to hear about your project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-dark mb-8">
                Send Us a Message
              </h2>

              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-lg mb-6"
                >
                  Thank you for reaching out! We've received your message and will contact you within 24 hours.
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-dark font-semibold mb-2"
                  >
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tangerine-400 focus:border-transparent outline-none transition"
                    placeholder="Your full name"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-dark font-semibold mb-2"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tangerine-400 focus:border-transparent outline-none transition"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-dark font-semibold mb-2"
                    >
                      Phone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tangerine-400 focus:border-transparent outline-none transition"
                      placeholder="+91-XXXXXXXXXX"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-dark font-semibold mb-2"
                  >
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tangerine-400 focus:border-transparent outline-none transition"
                  >
                    <option value="">Select project type</option>
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Institutional">Institutional</option>
                    <option value="Interior Design">Interior Design</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="projectLocation"
                    className="block text-dark font-semibold mb-2"
                  >
                    Project Location
                  </label>
                  <input
                    type="text"
                    id="projectLocation"
                    name="projectLocation"
                    value={formData.projectLocation}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tangerine-400 focus:border-transparent outline-none transition"
                    placeholder="City or area"
                  />
                </div>

                <div>
                  <label
                    htmlFor="budgetRange"
                    className="block text-dark font-semibold mb-2"
                  >
                    Budget Range
                  </label>
                  <select
                    id="budgetRange"
                    name="budgetRange"
                    value={formData.budgetRange}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tangerine-400 focus:border-transparent outline-none transition"
                  >
                    <option value="">Select budget range</option>
                    <option value="Under ₹25 Lakhs">Under ₹25 Lakhs</option>
                    <option value="₹25 - 50 Lakhs">₹25 - 50 Lakhs</option>
                    <option value="₹50 Lakhs - 1 Crore">₹50 Lakhs - 1 Crore</option>
                    <option value="₹1 - 5 Crores">₹1 - 5 Crores</option>
                    <option value="Above ₹5 Crores">Above ₹5 Crores</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-dark font-semibold mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tangerine-400 focus:border-transparent outline-none transition resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-tangerine-400 hover:bg-tangerine-500 text-lg py-6"
                >
                  <Send className="mr-2 w-5 h-5" />
                  Send Message
                </Button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-dark mb-8">
                  Get in Touch
                </h2>
                <p className="text-lg text-dark/70 leading-relaxed mb-8">
                  Whether you're ready to start a new project or just want to learn more about our services, we're here to help. Reach out to us through any of the following channels.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4 p-6 bg-accent rounded-lg">
                  <div className="w-12 h-12 bg-tangerine-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-tangerine-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-dark mb-2">Office Address</h3>
                    <p className="text-dark/70">
                      Hauz Khas Architects<br />
                      Defence Colony<br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 bg-accent rounded-lg">
                  <div className="w-12 h-12 bg-tangerine-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-tangerine-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-dark mb-2">Phone</h3>
                    <p className="text-dark/70">
                      Office: <a href="tel:+911175007607" className="hover:text-tangerine-500">+91-11-75007607</a><br />
                      Mobile: <a href="tel:+918780822083" className="hover:text-tangerine-500">+91-8780822083</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 bg-accent rounded-lg">
                  <div className="w-12 h-12 bg-tangerine-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-tangerine-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-dark mb-2">Email</h3>
                    <p className="text-dark/70 break-all">
                      General: <a href="mailto:contact@hauzkhasarchite@yahoo.com" className="hover:text-tangerine-500">contact@hauzkhasarchite@yahoo.com</a><br />
                      Projects: <a href="mailto:projects@hauzkhasarchitects.com" className="hover:text-tangerine-500">projects@hauzkhasarchitects.com</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 bg-accent rounded-lg">
                  <div className="w-12 h-12 bg-tangerine-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-tangerine-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-dark mb-2">Business Hours</h3>
                    <p className="text-dark/70">
                      Monday - Friday: 10:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* FAQ */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 mt-8">
                <h3 className="text-2xl font-bold text-dark mb-6">
                  Quick Questions
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-dark mb-2">
                      Do you offer free consultations?
                    </h4>
                    <p className="text-dark/70 text-sm">
                      Yes, we offer a complimentary initial consultation to understand your project needs.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-dark mb-2">
                      What areas do you serve?
                    </h4>
                    <p className="text-dark/70 text-sm">
                      We primarily serve Delhi NCR but take on projects across India based on scope.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-dark mb-2">
                      How long does a typical project take?
                    </h4>
                    <p className="text-dark/70 text-sm">
                      Residential projects typically take 8-12 months, while commercial projects may take 18-24 months.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section - Placeholder */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-12 text-center">
            Visit Our Office
          </h2>
          <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-tangerine-400 mx-auto mb-4" />
              <p className="text-dark/60 text-lg">
                Defence Colony, Delhi NCR
              </p>
              <p className="text-dark/40 text-sm mt-2">
                Map integration placeholder
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Prefer to Talk?
            </h2>
            <p className="text-xl mb-8 text-white/80 max-w-2xl mx-auto">
              Call us directly for immediate assistance
            </p>
            <a
              href="tel:+918780822083"
              className="inline-block text-3xl md:text-4xl font-bold text-tangerine-400 hover:text-tangerine-300 transition-colors"
            >
              +91-8780822083
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
