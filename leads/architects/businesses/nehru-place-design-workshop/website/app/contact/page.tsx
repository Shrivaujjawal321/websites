"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useState } from "react";

export const metadata = {
  title: "Contact Nehru Place Design Workshop | Noida Sector 18 Architecture Firm",
  description: "Contact Nehru Place Design Workshop for your architecture project in Noida Sector 18. Call +91-9961731969 or email contact@nehruplacedesig@outlook.com. Free consultation available.",
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    location: "",
    budget: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        projectType: "",
        location: "",
        budget: "",
        message: "",
      });

      setTimeout(() => {
        setSubmitStatus("idle");
      }, 5000);
    }, 1500);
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
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 md:py-28 bg-rose-dark text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-cinzel text-4xl md:text-6xl font-bold mb-6">
              Let's Start a Conversation
            </h1>
            <p className="font-lato text-xl md:text-2xl text-rose-dusty">
              We'd love to hear about your project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-cinzel text-3xl font-bold text-rose-dark mb-8">
                Get in Touch
              </h2>

              <div className="space-y-6 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-rose-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-rose-primary" />
                  </div>
                  <div>
                    <h3 className="font-cinzel text-lg font-bold text-rose-dark mb-1">
                      Office Address
                    </h3>
                    <p className="font-lato text-gray-600">
                      Noida Sector 18
                      <br />
                      Delhi NCR, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-rose-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-rose-primary" />
                  </div>
                  <div>
                    <h3 className="font-cinzel text-lg font-bold text-rose-dark mb-1">
                      Phone Numbers
                    </h3>
                    <p className="font-lato text-gray-600">
                      Office: <a href="tel:+911174652559" className="hover:text-rose-primary transition-colors">+91-11-74652559</a>
                      <br />
                      Mobile: <a href="tel:+919961731969" className="hover:text-rose-primary transition-colors">+91-9961731969</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-rose-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-rose-primary" />
                  </div>
                  <div>
                    <h3 className="font-cinzel text-lg font-bold text-rose-dark mb-1">
                      Email
                    </h3>
                    <p className="font-lato text-gray-600">
                      <a href="mailto:contact@nehruplacedesig@outlook.com" className="hover:text-rose-primary transition-colors break-all">
                        contact@nehruplacedesig@outlook.com
                      </a>
                      <br />
                      <a href="mailto:projects@nehruplacedesignworkshop.com" className="hover:text-rose-primary transition-colors">
                        projects@nehruplacedesignworkshop.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-rose-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-rose-primary" />
                  </div>
                  <div>
                    <h3 className="font-cinzel text-lg font-bold text-rose-dark mb-1">
                      Business Hours
                    </h3>
                    <p className="font-lato text-gray-600">
                      Monday - Friday: 10:00 AM - 6:00 PM
                      <br />
                      Saturday: 10:00 AM - 2:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-rose-dark/5 p-6 rounded-2xl">
                <h3 className="font-cinzel text-xl font-bold text-rose-dark mb-3">
                  Free Consultation
                </h3>
                <p className="font-lato text-gray-600 leading-relaxed">
                  We offer a complimentary initial consultation to understand your project needs and explain our process and approach.
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-rose-dark/5 p-8 rounded-2xl">
                <h2 className="font-cinzel text-2xl font-bold text-rose-dark mb-6">
                  Send Us a Message
                </h2>

                {submitStatus === "success" && (
                  <div className="mb-6 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
                    <p className="font-lato">
                      Thank you for reaching out! We've received your message and will contact you within 24 hours.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block font-lato text-sm font-semibold text-rose-dark mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-rose-primary focus:ring-2 focus:ring-rose-primary/20 outline-none transition-all font-lato"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block font-lato text-sm font-semibold text-rose-dark mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-rose-primary focus:ring-2 focus:ring-rose-primary/20 outline-none transition-all font-lato"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block font-lato text-sm font-semibold text-rose-dark mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-rose-primary focus:ring-2 focus:ring-rose-primary/20 outline-none transition-all font-lato"
                      placeholder="+91-XXXXXXXXXX"
                    />
                  </div>

                  <div>
                    <label htmlFor="projectType" className="block font-lato text-sm font-semibold text-rose-dark mb-2">
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-rose-primary focus:ring-2 focus:ring-rose-primary/20 outline-none transition-all font-lato"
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
                    <label htmlFor="location" className="block font-lato text-sm font-semibold text-rose-dark mb-2">
                      Project Location
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-rose-primary focus:ring-2 focus:ring-rose-primary/20 outline-none transition-all font-lato"
                      placeholder="City, State"
                    />
                  </div>

                  <div>
                    <label htmlFor="budget" className="block font-lato text-sm font-semibold text-rose-dark mb-2">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-rose-primary focus:ring-2 focus:ring-rose-primary/20 outline-none transition-all font-lato"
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
                    <label htmlFor="message" className="block font-lato text-sm font-semibold text-rose-dark mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-rose-primary focus:ring-2 focus:ring-rose-primary/20 outline-none transition-all font-lato resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-rose-primary text-white px-8 py-4 rounded-full font-lato text-base font-semibold hover:bg-rose-dusty transition-all duration-300 hover:shadow-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                    <Send size={20} />
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-28 bg-rose-dark/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold text-rose-dark mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                question: "How do I start a project with Nehru Place Design Workshop?",
                answer: "Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help.",
              },
              {
                question: "Do you offer free consultations?",
                answer: "Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach.",
              },
              {
                question: "What areas do you serve?",
                answer: "We primarily serve Delhi NCR including Noida Sector 18, but also take on projects across India based on scope and requirements.",
              },
              {
                question: "How long does a typical project take?",
                answer: "Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months.",
              },
              {
                question: "What information should I prepare for the first meeting?",
                answer: "It's helpful to have your site details, approximate budget, timeline expectations, and any reference images or ideas you'd like to share.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg"
              >
                <h3 className="font-cinzel text-xl font-bold text-rose-dark mb-3">
                  {faq.question}
                </h3>
                <p className="font-lato text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold text-rose-dark mb-4">
              Visit Our Office
            </h2>
            <p className="font-lato text-lg text-gray-600">
              Located in the heart of Noida Sector 18
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-xl h-96 bg-gray-200"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.582486977!2d77.32!3d28.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM0JzEyLjAiTiA3N8KwMTknMTIuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office Location"
            ></iframe>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
