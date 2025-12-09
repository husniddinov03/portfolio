import { motion, useInView } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useRef } from 'react';
import { Code2, Palette, Bot, Monitor, Globe } from 'lucide-react';

const skills = [
  { number: '01', key: 'skill.1', icon: Code2 },
  { number: '02', key: 'skill.2', icon: Palette },
  { number: '03', key: 'skill.3', icon: Bot },
  { number: '04', key: 'skill.4', icon: Monitor },
  { number: '05', key: 'skill.5', icon: Globe },
];

export const SkillsSection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding bg-gradient-to-b from-background to-card/30" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="inline-block px-3 sm:px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-medium mb-4 sm:mb-6">
            {t('skills.label')}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">{t('skills.title')}</h2>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group card-glass card-lift p-5 sm:p-6 md:p-8 relative overflow-hidden"
            >
              {/* Background number */}
              <span className="absolute -top-4 -right-2 text-6xl sm:text-7xl md:text-8xl font-bold text-primary/5 group-hover:text-primary/10 transition-colors">
                {skill.number}
              </span>
              
              {/* Icon */}
              <div className="relative mb-4 sm:mb-6">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <skill.icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
                </div>
              </div>
              
              {/* Number & Title */}
              <div className="relative">
                <span className="text-primary text-xs sm:text-sm font-medium">{skill.number}</span>
                <h3 className="text-base sm:text-lg md:text-xl font-semibold text-foreground mt-1 sm:mt-2">
                  {t(skill.key)}
                </h3>
              </div>

              {/* Hover line */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};