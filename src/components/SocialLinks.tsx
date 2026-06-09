import { motion } from 'framer-motion';

interface SocialLink {
  name: string;
  url: string;
  Icon: React.ElementType;
  color?: string;
}

interface SocialLinksProps {
  socials: SocialLink[];
}

export function SocialLinks({ socials }: SocialLinksProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2.5">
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
            type: 'spring',
            stiffness: 260,
            damping: 20,
          }}
          whileHover={{ y: -2, scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          className="group w-10 h-10 flex items-center justify-center rounded-xl bg-muted border border-zinc-300 dark:border-zinc-800 transition-all duration-200 hover:bg-muted/80 hover:border-zinc-400 dark:hover:border-zinc-700"
          aria-label={social.name}
          title={social.name}
          style={{ '--icon-color': social.color } as React.CSSProperties}
        >
          <social.Icon
            size={18}
            className="text-muted-foreground group-hover:text-[var(--icon-color)] transition-colors duration-200"
          />
        </motion.a>
      ))}
    </div>
  );
}
