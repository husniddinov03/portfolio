import { motion, useInView } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useRef } from 'react';
import { Check } from 'lucide-react';

export const WhyMeSection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const points = ['why.point1', 'why.point2', 'why.point3', 'why.point4'];

  return (
    <section id="why" className="section-padding bg-gradient-to-b from-card/30 to-background relative overflow-hidden" ref={ref}>
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-1/2 h-96 bg-primary/5 blur-3xl rounded-full -translate-y-1/2" />
      
      <div className="container mx-auto relative">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              {t('why.label')}
            </span>
            <h2 className="heading-lg mb-6">{t('why.title')}</h2>
            <p className="body-lg max-w-2xl mx-auto">
              {t('why.text')}
            </p>
          </motion.div>

          {/* Points Grid */}
          <div className="grid sm:grid-cols-2 gap-6 mt-12">
            {points.map((point, i) => (
              <motion.div
                key={point}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                className="flex items-center gap-4 p-6 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-primary" />
                </div>
                <span className="text-lg font-medium text-foreground">
                  {t(point)}
                </span>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center mt-12"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full hover-glow transition-all duration-300 hover:scale-105"
            >
              Start a Project
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
