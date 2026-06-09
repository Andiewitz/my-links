import { motion } from 'framer-motion';

interface SocialLink {
  name: string;
  url: string;
  icon: React.ElementType;
  color?: string;
  darkColor?: string;
}

interface SocialLinksProps {
  socials: SocialLink[];
}

export function SocialLinks({ socials }: SocialLinksProps) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {socials.map((social, index) => (
        <motion.a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ 
            duration: 0.4, 
            delay: 0.1 + index * 0.05,
            type: "spring",
            stiffness: 260,
            damping: 20
          }}
          whileHover={{ 
            y: -2,
            backgroundColor: "white",
            borderColor: social.color || "#000000",
            boxShadow: `0 4px 12px ${social.color}15`,
            transition: { duration: 0.2 }
          }}
          whileTap={{ scale: 0.95 }}
          className="w-11 h-11 flex items-center justify-center figma-card transition-all group"
          aria-label={social.name}
          title={social.name}
        >
          <div 
            style={{ 
              '--icon-color': social.color, 
              '--icon-dark-color': social.darkColor || social.color 
            } as any}
            className="transition-colors opacity-100 text-[var(--icon-color)] dark:text-[var(--icon-dark-color)]"
          >
            <social.icon size={20} />
          </div>
        </motion.a>
      ))}
    </div>
  );
}



