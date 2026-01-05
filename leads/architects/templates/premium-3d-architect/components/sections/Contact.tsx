"use client";

import { useState, useEffect, useRef } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const contactInfo = [
  { icon: MapPin, title: 'Visit Us', value: '123 Design Street, Delhi NCR' },
  { icon: Phone, title: 'Call Us', value: '+91 98765 43210' },
  { icon: Mail, title: 'Email Us', value: 'hello@architect.studio' },
  { icon: Clock, title: 'Working Hours', value: 'Mon - Sat: 10AM - 7PM' },
];

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        sectionRef.current.style.setProperty('--mouse-x', `${x}%`);
        sectionRef.current.style.setProperty('--mouse-y', `${y}%`);
      }
    };

    const section = sectionRef.current;
    section?.addEventListener('mousemove', handleMouseMove);
    return () => section?.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section ref={sectionRef} id="contact" className="section-hover relative h-full w-full py-12 md:py-16 bg-raisin-dark overflow-hidden flex items-center">
      {/* Blueprint Grid Background */}
      <div className="blueprint-grid opacity-15" />

      {/* Animated Lines Layer */}
      <div className="parallax-lines z-[1]">
        {/* Horizontal flowing lines */}
        <div className="line-flow-horizontal" style={{ top: '12%', left: 0, right: 0, animationDelay: '0s' }} />
        <div className="line-flow-horizontal" style={{ top: '88%', left: 0, right: 0, animationDelay: '2s' }} />

        {/* Vertical flowing lines */}
        <div className="line-flow-vertical" style={{ left: '6%', top: 0, bottom: 0, animationDelay: '0.5s' }} />
        <div className="line-flow-vertical" style={{ right: '6%', top: 0, bottom: 0, animationDelay: '2.5s' }} />
        <div className="line-flow-vertical" style={{ left: '50%', top: 0, bottom: 0, animationDelay: '1.5s' }} />

        {/* Diagonal accent lines */}
        <div className="line-diagonal left-to-right" style={{ top: '35%', left: '-25%', opacity: 0.3 }} />
        <div className="line-diagonal right-to-left" style={{ bottom: '35%', left: '-25%', opacity: 0.3 }} />

        {/* Circuit lines */}
        <div className="circuit-line horizontal" style={{ top: '30%', left: 0, width: '15%', animationDelay: '1s' }} />
        <div className="circuit-line horizontal" style={{ bottom: '30%', right: 0, width: '15%', animationDelay: '3s' }} />
        <div className="circuit-line vertical" style={{ left: '20%', top: '20%', height: '15%', animationDelay: '0.5s' }} />
        <div className="circuit-line vertical" style={{ right: '20%', bottom: '20%', height: '15%', animationDelay: '2.5s' }} />

        {/* Gradient sliding lines */}
        <div className="gradient-line horizontal" style={{ top: '40%', animationDelay: '0.5s' }} />
        <div className="gradient-line horizontal" style={{ top: '60%', animationDelay: '2.5s' }} />

        {/* Scanning line */}
        <div className="scan-line" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Parallax Orbs */}
      <div className="parallax-orb parallax-float" style={{ top: '10%', right: '20%', width: '120px', height: '120px', animationDelay: '0s' }} />
      <div className="parallax-orb parallax-float" style={{ bottom: '15%', left: '25%', width: '100px', height: '100px', animationDelay: '1s' }} />
      <div className="parallax-orb parallax-float" style={{ top: '50%', left: '10%', width: '80px', height: '80px', animationDelay: '2s' }} />

      {/* Pulse Rings */}
      <div className="pulse-ring" style={{ top: '25%', left: '15%', width: '60px', height: '60px', animationDelay: '0s' }} />
      <div className="pulse-ring" style={{ bottom: '25%', right: '25%', width: '50px', height: '50px', animationDelay: '1s' }} />
      <div className="pulse-ring" style={{ top: '65%', right: '10%', width: '40px', height: '40px', animationDelay: '2s' }} />

      {/* Cross Patterns */}
      <div className="cross-pattern" style={{ top: '20%', right: '35%' }} />
      <div className="cross-pattern" style={{ bottom: '25%', left: '40%' }} />
      <div className="cross-pattern" style={{ top: '55%', left: '5%' }} />

      {/* Geometric Patterns */}
      <div className="geo-pattern" style={{ top: '15%', left: '8%' }}>
        <div className="hex-line" /><div className="hex-line" /><div className="hex-line" />
        <div className="hex-line" /><div className="hex-line" /><div className="hex-line" />
      </div>
      <div className="geo-pattern" style={{ bottom: '15%', right: '8%' }}>
        <div className="hex-line" /><div className="hex-line" /><div className="hex-line" />
        <div className="hex-line" /><div className="hex-line" /><div className="hex-line" />
      </div>

      {/* Arc Lines */}
      <div className="arc-line rotating" style={{ top: '10%', left: '30%', width: '100px', height: '100px', borderStyle: 'dashed' }} />
      <div className="arc-line rotating" style={{ bottom: '10%', right: '30%', width: '80px', height: '80px', animationDirection: 'reverse' }} />

      {/* Hover lines */}
      <div className="hover-line top" />
      <div className="hover-line bottom" />

      {/* Hover particles */}
      <div className="hover-particle" style={{ top: '15%', left: '8%', animationDelay: '0s' }} />
      <div className="hover-particle" style={{ top: '25%', right: '10%', animationDelay: '0.6s' }} />
      <div className="hover-particle" style={{ bottom: '20%', left: '12%', animationDelay: '1.2s' }} />
      <div className="hover-particle" style={{ bottom: '30%', right: '15%', animationDelay: '1.8s' }} />

      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/5 to-transparent pointer-events-none" />

      {/* Ring decorations */}
      <div className="ring-decor absolute top-20 right-20 w-40 h-40 border border-gold/10 rounded-full" />
      <div className="ring-decor absolute bottom-20 left-20 w-32 h-32 border border-gold/15 rounded-full" />

      {/* Corner decorations */}
      <div className="corner-decor absolute top-0 left-0 w-40 h-40 border-l border-t border-gold/20 rounded-tl-[60px]" />
      <div className="corner-decor absolute bottom-0 right-0 w-40 h-40 border-r border-b border-gold/20 rounded-br-[60px]" />
      <div className="corner-decor absolute top-0 right-0 w-32 h-32 border-r border-t border-gold/10 rounded-tr-[50px]" />
      <div className="corner-decor absolute bottom-0 left-0 w-32 h-32 border-l border-b border-gold/10 rounded-bl-[50px]" />

      {/* Wave ribbon */}
      <div className="wave-ribbon top-0 z-[2]" />

      <div className="section-content container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Contact Info */}
          <div className="space-y-8">
            <div>
              <span className="text-gold font-accent text-sm tracking-[0.3em] uppercase">
                Get In Touch
              </span>
              <h2 className="font-display text-3xl md:text-display-sm mt-4">
                Let&apos;s Create
                <br />
                <span className="text-gradient-gold">Together</span>
              </h2>
              <p className="text-cream-muted mt-6 leading-relaxed max-w-md">
                Ready to transform your architectural vision into reality? Reach out and
                let&apos;s start a conversation about your project.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className="card-animated-border group p-5 transition-all duration-300"
                >
                  {/* Animated border lines */}
                  <div className="card-border-line top" />
                  <div className="card-border-line right" />
                  <div className="card-border-line bottom" />
                  <div className="card-border-line left" />

                  {/* Corner glow accents */}
                  <div className="card-corner-glow top-left" />
                  <div className="card-corner-glow top-right" />
                  <div className="card-corner-glow bottom-left" />
                  <div className="card-corner-glow bottom-right" />

                  <item.icon className="relative z-10 w-5 h-5 text-gold mb-3" />
                  <div className="relative z-10 text-cream-muted text-xs uppercase tracking-wider">
                    {item.title}
                  </div>
                  <div className="relative z-10 text-cream font-body mt-1 text-sm">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="card-animated-border">
            {/* Animated border lines */}
            <div className="card-border-line top" />
            <div className="card-border-line right" />
            <div className="card-border-line bottom" />
            <div className="card-border-line left" />

            {/* Corner glow accents */}
            <div className="card-corner-glow top-left" />
            <div className="card-corner-glow top-right" />
            <div className="card-corner-glow bottom-left" />
            <div className="card-corner-glow bottom-right" />

            <form
              onSubmit={handleSubmit}
              className="relative z-10 space-y-6 p-6 md:p-8"
            >
              <div className="grid sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="relative">
                  <label
                    className={`absolute left-0 transition-all duration-300 ${
                      focusedField === 'name' || formData.name
                        ? 'text-xs text-gold -top-5'
                        : 'text-cream-muted text-sm top-3'
                    }`}
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-transparent border-b-2 border-gold/30 focus:border-gold py-3 text-cream outline-none transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="relative">
                  <label
                    className={`absolute left-0 transition-all duration-300 ${
                      focusedField === 'email' || formData.email
                        ? 'text-xs text-gold -top-5'
                        : 'text-cream-muted text-sm top-3'
                    }`}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-transparent border-b-2 border-gold/30 focus:border-gold py-3 text-cream outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Project Type */}
              <div className="relative">
                <label className="block text-cream-muted text-xs uppercase tracking-wider mb-2">
                  Project Type
                </label>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b-2 border-gold/30 focus:border-gold py-3 text-cream outline-none transition-colors cursor-pointer"
                >
                  <option value="" className="bg-raisin-black">Select project type</option>
                  <option value="residential" className="bg-raisin-black">Residential</option>
                  <option value="commercial" className="bg-raisin-black">Commercial</option>
                  <option value="hospitality" className="bg-raisin-black">Hospitality</option>
                  <option value="interior" className="bg-raisin-black">Interior Design</option>
                  <option value="other" className="bg-raisin-black">Other</option>
                </select>
              </div>

              {/* Message */}
              <div className="relative">
                <label
                  className={`absolute left-0 transition-all duration-300 ${
                    focusedField === 'message' || formData.message
                      ? 'text-xs text-gold -top-5'
                      : 'text-cream-muted text-sm top-3'
                  }`}
                >
                  Tell us about your project
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  rows={4}
                  className="w-full bg-transparent border-b-2 border-gold/30 focus:border-gold py-3 text-cream outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="btn-premium w-full group flex items-center justify-center gap-2"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
