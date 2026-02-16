'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { services } from '@/lib/data';
import { Sparkles, Crown, GlassWater } from 'lucide-react';

const iconMap = {
  Sparkles: Sparkles,
  Crown: Crown,
  GlassWater: GlassWater,
};

export default function Services() {
  const t = useTranslations('Services');

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-background to-black text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">{t('subtitle')}</span>
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">{t('title')}</h2>
          <div className="w-24 h-1 bg-secondary mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all text-center group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition-transform shadow-lg shadow-primary/20">
                  <Icon className="text-white w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4 font-heading">{t(service.titleKey)}</h3>
                <p className="text-gray-400 leading-relaxed">{t(service.descKey)}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
