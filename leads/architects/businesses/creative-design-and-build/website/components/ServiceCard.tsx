'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  href?: string;
}

export default function ServiceCard({
  icon,
  title,
  description,
  href = '/services'
}: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="group p-8 bg-cream-100 border-2 border-sage-200 hover:border-sage-600 transition-all duration-300"
    >
      <div className="text-sage-700 mb-6 transform group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>

      <h3 className="text-2xl font-heading mb-4 text-sage-800">
        {title}
      </h3>

      <p className="text-sage-700 mb-6 leading-relaxed font-body">
        {description}
      </p>

      <Link
        href={href}
        className="inline-flex items-center text-sage-700 font-medium font-body uppercase text-sm tracking-wider hover:text-sage-900 transition-colors link-underline pb-1"
      >
        Learn More
        <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    </motion.div>
  );
}
