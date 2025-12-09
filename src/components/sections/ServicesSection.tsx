import { motion, useInView } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useRef } from 'react';
import { Code2, Palette, Layers, Bot, ArrowUpRight } from 'lucide-react';

const services = [
  { 
    icon: Code2, 
    titleKey: 'service.frontend.title', 
    descKey: 'service.frontend.desc',
    color: 'from-orange-500/20 to-red-500/20'
  },
  { 
    icon: Palette, 
    titleKey: 'service.uiux.title', 
    descKey: 'service.uiux.desc',
    color: 'from-purple-500/20 to-pink-500/20'
  },
  { 
    icon: Layers, 
    titleKey: 'service.brand.title', 
    descKey: 'service.brand.desc',
    color: 'from-blue-500/20 to-cyan-500/20'
  },
  { 
    icon: Bot, 
    titleKey: 'service.bot.title', 
    descKey: 'service.bot.desc',
    color: 'from-green-500/20 to-emerald-500/20'
  },
];

export const ServicesSection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="inline-block px-3 sm:px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-medium mb-4 sm:mb-6">
            {t('services.label')}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">{t('services.title')}</h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.titleKey}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative"
            >
              <div className="card-glass card-lift p-5 sm:p-6 md:p-8 lg:p-10 h-full relative overflow-hidden">
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                {/* Content */}
                <div className="relative">
                  {/* Icon & Arrow */}
                  <div className="flex items-start justify-between mb-4 sm:mb-6">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <service.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
                    </div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      whileHover={{ scale: 1.1 }}
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                    </motion.div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-foreground mb-2 sm:mb-4">
                    {t(service.titleKey)}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-muted-foreground">
                    {t(service.descKey)}
                  </p>
                </div>

                {/* Border gradient on hover */}
                <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-primary/30 transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};