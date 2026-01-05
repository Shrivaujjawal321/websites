"use client";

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
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-heading text-platinum mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-silver max-w-3xl mx-auto">
              We'd love to hear about your project. Get in touch with us today.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-20 bg-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-heading text-platinum mb-8">
                Get in Touch
              </h2>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-platinum/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-platinum" size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading text-platinum mb-1">Address</h3>
                    <p className="text-silver">
                      Rohini, Delhi NCR, India
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-platinum/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Phone className="text-platinum" size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading text-platinum mb-1">Phone</h3>
                    <p className="text-silver">
                      <a href="tel:+911131091170" className="hover:text-platinum transition-colors">
                        +91-11-31091170
                      </a>
                    </p>
                    <p className="text-silver">
                      <a href="tel:+918759162595" className="hover:text-platinum transition-colors">
                        +91-8759162595
                      </a>
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-platinum/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Mail className="text-platinum" size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading text-platinum mb-1">Email</h3>
                    <p className="text-silver">
                      <a
                        href="mailto:contact@matrixarchitect@outlook.com"
                        className="hover:text-platinum transition-colors"
                      >
                        contact@matrixarchitect@outlook.com
                      </a>
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-platinum/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Clock className="text-platinum" size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading text-platinum mb-1">Hours</h3>
                    <p className="text-silver">Mon-Fri: 10AM - 6PM</p>
                    <p className="text-silver">Sat: 10AM - 2PM</p>
                    <p className="text-silver">Sun: Closed</p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 h-64 bg-dark border border-platinum/10 rounded-sm flex items-center justify-center">
                <MapPin className="text-platinum/20" size={60} />
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-dark border border-platinum/10 p-8 rounded-sm">
              <h2 className="text-3xl font-heading text-platinum mb-6">
                Send Us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block font-body text-platinum mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-700 border border-platinum/20 rounded-sm text-platinum focus:outline-none focus:border-platinum/50 transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block font-body text-platinum mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-700 border border-platinum/20 rounded-sm text-platinum focus:outline-none focus:border-platinum/50 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block font-body text-platinum mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-700 border border-platinum/20 rounded-sm text-platinum focus:outline-none focus:border-platinum/50 transition-colors"
                    placeholder="+91-"
                  />
                </div>

                {/* Project Type */}
                <div>
                  <label htmlFor="projectType" className="block font-body text-platinum mb-2">
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-700 border border-platinum/20 rounded-sm text-platinum focus:outline-none focus:border-platinum/50 transition-colors"
                  >
                    <option value="">Select Project Type</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="landscape">Landscape Architecture</option>
                    <option value="heritage">Heritage Conservation</option>
                    <option value="urban">Urban Planning</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block font-body text-platinum mb-2">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-dark-700 border border-platinum/20 rounded-sm text-platinum focus:outline-none focus:border-platinum/50 transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-platinum text-dark font-heading text-lg rounded-sm hover:bg-silver transition-colors flex items-center justify-center"
                >
                  <Send size={20} className="mr-2" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-dark border-t border-platinum/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading text-platinum mb-4">
              Why Choose Matrix Architects?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-heading text-platinum mb-3">14</div>
              <div className="text-silver">Years of Excellence</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-heading text-platinum mb-3">131+</div>
              <div className="text-silver">Successful Projects</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-heading text-platinum mb-3">95%</div>
              <div className="text-silver">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
