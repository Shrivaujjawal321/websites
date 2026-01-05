"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    location: '',
    budget: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setFormStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: '',
        location: '',
        budget: '',
        message: ''
      });
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-frenchrose-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-gray-900 mb-6">
              Let's Start a Conversation
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-body">
              We'd love to hear about your project
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-heading font-bold text-gray-900 mb-8">
                Get in Touch
              </h2>

              <div className="space-y-6 mb-8">
                <ContactInfoCard
                  icon={<MapPin className="w-6 h-6 text-frenchrose-600" />}
                  title="Office Address"
                  info={["Priya Patel Design Associates", "Defence Colony", "Delhi NCR, India"]}
                />
                <ContactInfoCard
                  icon={<Phone className="w-6 h-6 text-frenchrose-600" />}
                  title="Phone Numbers"
                  info={[
                    <a key="mobile" href="tel:+919838740606" className="hover:text-frenchrose-600 transition-colors">Mobile: +91-9838740606</a>,
                    <a key="office" href="tel:+911168329883" className="hover:text-frenchrose-600 transition-colors">Office: +91-11-68329883</a>
                  ]}
                />
                <ContactInfoCard
                  icon={<Mail className="w-6 h-6 text-frenchrose-600" />}
                  title="Email"
                  info={[
                    <a key="email" href="mailto:contact@priyapateldesig@yahoo.com" className="hover:text-frenchrose-600 transition-colors">contact@priyapateldesig@yahoo.com</a>
                  ]}
                />
                <ContactInfoCard
                  icon={<Clock className="w-6 h-6 text-frenchrose-600" />}
                  title="Business Hours"
                  info={[
                    "Monday - Friday: 10:00 AM - 6:00 PM",
                    "Saturday: 10:00 AM - 2:00 PM",
                    "Sunday: Closed"
                  ]}
                />
              </div>

              {/* Map Placeholder */}
              <div className="rounded-xl overflow-hidden shadow-lg h-64 bg-gray-100">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.5499999999995!2d77.23000000000001!3d28.570000000000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3e45d85d3e3%3A0x691393414902968e!2sDefence%20Colony%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-gray-50 rounded-2xl p-8 shadow-lg">
                <h3 className="text-3xl font-heading font-bold text-gray-900 mb-6">
                  Send us a Message
                </h3>

                {formStatus === 'success' && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-800 font-body">
                      Thank you for reaching out! We've received your message and will contact you within 24 hours.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 font-body font-semibold mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-frenchrose-600 focus:border-transparent outline-none transition-all font-body"
                      placeholder="Your full name"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-gray-700 font-body font-semibold mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-frenchrose-600 focus:border-transparent outline-none transition-all font-body"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-gray-700 font-body font-semibold mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-frenchrose-600 focus:border-transparent outline-none transition-all font-body"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="projectType" className="block text-gray-700 font-body font-semibold mb-2">
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-frenchrose-600 focus:border-transparent outline-none transition-all font-body"
                    >
                      <option value="">Select project type</option>
                      <option value="Residential">Residential</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Institutional">Institutional</option>
                      <option value="Interior Design">Interior Design</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="location" className="block text-gray-700 font-body font-semibold mb-2">
                        Project Location
                      </label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-frenchrose-600 focus:border-transparent outline-none transition-all font-body"
                        placeholder="City, State"
                      />
                    </div>

                    <div>
                      <label htmlFor="budget" className="block text-gray-700 font-body font-semibold mb-2">
                        Budget Range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-frenchrose-600 focus:border-transparent outline-none transition-all font-body"
                      >
                        <option value="">Select budget range</option>
                        <option value="Under ₹25 Lakhs">Under ₹25 Lakhs</option>
                        <option value="₹25 - 50 Lakhs">₹25 - 50 Lakhs</option>
                        <option value="₹50 Lakhs - 1 Crore">₹50 Lakhs - 1 Crore</option>
                        <option value="₹1 - 5 Crores">₹1 - 5 Crores</option>
                        <option value="Above ₹5 Crores">Above ₹5 Crores</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-gray-700 font-body font-semibold mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-frenchrose-600 focus:border-transparent outline-none transition-all font-body resize-none"
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-frenchrose-600 hover:bg-frenchrose-700 text-white rounded-lg font-body font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-heading font-bold text-gray-900 mb-12 text-center">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              <FAQItem
                question="How do I start a project with Priya Patel Design Associates?"
                answer="Simply fill out the contact form or call us to schedule an initial consultation. We'll discuss your requirements, timeline, and budget to understand how we can help."
              />
              <FAQItem
                question="Do you offer free consultations?"
                answer="Yes, we offer a complimentary initial consultation to understand your project needs and explain our process and approach."
              />
              <FAQItem
                question="What areas do you serve?"
                answer="We primarily serve Delhi NCR including Defence Colony, but also take on projects across India based on scope and requirements."
              />
              <FAQItem
                question="How long does a typical project take?"
                answer="Project timelines vary based on scope and complexity. A residential project typically takes 8-12 months from design to completion, while larger commercial projects may take 18-24 months."
              />
              <FAQItem
                question="What information should I prepare for the first meeting?"
                answer="It's helpful to have your site details, approximate budget, timeline expectations, and any reference images or ideas you'd like to share."
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

const ContactInfoCard = ({ icon, title, info }: any) => (
  <div className="flex items-start space-x-4">
    <div className="flex-shrink-0 mt-1">{icon}</div>
    <div>
      <h3 className="text-lg font-heading font-bold text-gray-900 mb-2">{title}</h3>
      <div className="space-y-1">
        {info.map((item: any, idx: number) => (
          <p key={idx} className="text-gray-600 font-body">
            {item}
          </p>
        ))}
      </div>
    </div>
  </div>
);

const FAQItem = ({ question, answer }: any) => (
  <div className="bg-white p-6 rounded-lg shadow-md">
    <h3 className="text-xl font-heading font-bold text-gray-900 mb-3">{question}</h3>
    <p className="text-gray-600 font-body">{answer}</p>
  </div>
);

export default ContactPage;
