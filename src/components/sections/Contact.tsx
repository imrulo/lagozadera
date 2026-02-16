'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Mail, Phone, Send } from 'lucide-react';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';

export default function Contact() {
  const t = useTranslations('Contact');

  return (
    <section id="contact" className="py-20 bg-gradient-to-t from-black to-background text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">{t('subtitle')}</span>
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">{t('title')}</h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/3 space-y-8"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center text-primary flex-shrink-0">
                <Phone />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Phone / WhatsApp</h3>
                <p className="text-gray-400">+381 60 123 4567</p>
                <a href="https://wa.me/381601234567" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm mt-1 inline-flex items-center gap-1">
                  {t('whatsapp')} <FaWhatsapp />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center text-secondary flex-shrink-0">
                <Mail />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Email</h3>
                <p className="text-gray-400">info@lagozaderaevents.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-tropical/20 rounded-lg flex items-center justify-center text-tropical flex-shrink-0">
                <FaInstagram className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Instagram</h3>
                <p className="text-gray-400">@la_gozadera_events</p>
                <a href="https://instagram.com/la_gozadera_events" target="_blank" rel="noopener noreferrer" className="text-tropical hover:underline text-sm mt-1">
                  Follow us
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-2/3 bg-white/5 p-8 rounded-2xl border border-white/10"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">{t('name')}</label>
                  <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Juan Perez" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">{t('email')}</label>
                  <input type="email" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="juan@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">{t('message')}</label>
                <textarea rows={4} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Hola..."></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-primary hover:bg-red-600 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-primary/20 flex items-center justify-center gap-2">
                {t('send')} <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
