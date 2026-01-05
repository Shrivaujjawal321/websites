"use client";

import { useState, useEffect, useRef } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';

const testimonials = [
  {
    text: "Their attention to detail and innovative approach transformed our vision into reality. A truly exceptional experience that exceeded all expectations.",
    author: 'Sarah Mitchell',
    role: 'CEO, TechCorp',
  },
  {
    text: "Working with this team was a revelation. They understood our needs deeply and delivered a masterpiece that perfectly reflects our brand identity.",
    author: 'James Anderson',
    role: 'Director, Horizon Group',
  },
  {
    text: "The perfect blend of creativity and functionality. Our new headquarters is a testament to their architectural brilliance and commitment to excellence.",
    author: 'Elena Rodriguez',
    role: 'Founder, Verde Solutions',
  },
];

export function Testimonials() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveSlide((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 600);
  };

  useEffect(() => {
    intervalRef.current = setInterval(nextSlide, 6000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handleManualNavigation = (index: number) => {
    if (isAnimating || index === activeSlide) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsAnimating(true);
    setActiveSlide(index);
    setTimeout(() => setIsAnimating(false), 600);
    intervalRef.current = setInterval(nextSlide, 6000);
  };

  return (
    <section className="relative section-padding bg-raisin-black overflow-hidden">
      {/* Decorative gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial-gold opacity-30 pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Large quote icon */}
          <RevealOnScroll>
            <div className="inline-block mb-10">
              <Quote className="w-16 h-16 md:w-20 md:h-20 text-gold opacity-50" />
            </div>
          </RevealOnScroll>

          {/* Testimonial content */}
          <div className="relative min-h-[280px] flex items-center justify-center">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-600 ${
                  index === activeSlide
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8 pointer-events-none'
                }`}
              >
                <blockquote className="font-display text-xl md:text-2xl lg:text-3xl text-cream leading-relaxed mb-8 px-4">
                  &ldquo;{testimonial.text}&rdquo;
                </blockquote>

                <div className="flex flex-col items-center">
                  {/* Avatar placeholder */}
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center border-2 border-gold mb-4">
                    <span className="text-raisin-black text-xl font-display">
                      {testimonial.author.charAt(0)}
                    </span>
                  </div>
                  <div className="font-display text-lg text-cream">
                    {testimonial.author}
                  </div>
                  <div className="text-cream-muted text-sm">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            {/* Previous button */}
            <button
              onClick={prevSlide}
              className="w-10 h-10 border border-gold/30 hover:border-gold hover:bg-gold/10 transition-all flex items-center justify-center group"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5 text-gold group-hover:scale-110 transition-transform" />
            </button>

            {/* Dots */}
            <div className="flex gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleManualNavigation(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === activeSlide
                      ? 'bg-gold w-8'
                      : 'bg-gold/30 hover:bg-gold/50 w-2'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Next button */}
            <button
              onClick={nextSlide}
              className="w-10 h-10 border border-gold/30 hover:border-gold hover:bg-gold/10 transition-all flex items-center justify-center group"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5 text-gold group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
