import { motion } from 'framer-motion';

export const Footer = () => {
  return (
    <footer className="py-6 sm:py-8 px-4 sm:px-6 md:px-12 lg:px-24 border-t border-border/50">
      <div className="container mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <motion.a
            href="#"
            className="text-lg sm:text-xl font-bold text-foreground"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-primary">{"<"}</span>
            Otabek
            <span className="text-primary">{"/>"}</span>
          </motion.a>

          <p className="text-muted-foreground text-xs sm:text-sm text-center">
            © {new Date().getFullYear()} Otabek Xusniddinov. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};