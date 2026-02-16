'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { heroImages } from '@/lib/data';

export default function About() {
  const t = useTranslations('About');

  return (
    <section id="about" className="py-20 bg-background text-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-primary rounded-tl-3xl"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-secondary rounded-br-3xl"></div>
              <div className="w-full h-[500px] relative rounded-xl overflow-hidden shadow-2xl">
                <Image 
                  src={heroImages[1]} // Using one of the hero images for About
                  alt="About La Gozadera" 
                  fill
                  className="object-cover" 
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <span className="text-secondary font-bold tracking-wider uppercase text-sm mb-2 block">{t('subtitle')}</span>
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-white">{t('title')}</h2>
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              {t('content')}
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-white/5 rounded-xl border border-white/10 hover:border-primary/50 transition-colors">
                <span className="text-4xl font-bold text-primary block mb-2">100%</span>
                <span className="text-sm text-gray-400 uppercase tracking-wide">Latino Vibe</span>
              </div>
              <div className="text-center p-6 bg-white/5 rounded-xl border border-white/10 hover:border-secondary/50 transition-colors">
                <span className="text-4xl font-bold text-secondary block mb-2">∞</span>
                <span className="text-sm text-gray-400 uppercase tracking-wide">Memories</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
