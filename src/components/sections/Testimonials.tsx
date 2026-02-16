'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { testimonials } from '@/lib/data';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  const t = useTranslations('Testimonials');

  return (
    <section id="testimonials" className="py-20 bg-background text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-bold tracking-wider uppercase text-sm mb-2 block">{t('subtitle')}</span>
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">{t('title')}</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white/5 p-8 rounded-2xl border border-white/10 relative"
            >
              <Quote className="absolute top-6 right-6 text-primary/20 w-12 h-12" />
              <p className="text-gray-300 mb-6 italic relative z-10">"{t(item.contentKey)}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-600 rounded-full"></div> {/* Avatar Placeholder */}
                <div>
                  <h4 className="font-bold text-white">{item.name}</h4>
                  <p className="text-sm text-primary">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
