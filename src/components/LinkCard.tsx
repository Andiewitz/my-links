import { motion } from 'framer-motion';
import { FiExternalLink } from 'react-icons/fi';

interface LinkCardProps {
  title: string;
  url: string;
  description?: string;
  icon?: React.ElementType;
  delay?: number;
  color?: string;
  darkColor?: string;
}

export function LinkCard({ title, url, description, icon: Icon, delay = 0, color, darkColor }: LinkCardProps) {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ 
        duration: 0.4, 
        delay,
        ease: [0.16, 1, 0.3, 1]
      }}
      whileHover={{ 
        scale: 1.01,
        backgroundColor: "rgba(0,0,0,0.01)",
        borderColor: color || "currentColor",
        transition: { type: "spring", stiffness: 400, damping: 25 }
      }}
      whileTap={{ scale: 0.99 }}
      className="group block w-full p-4 figma-card relative"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {Icon && (
            <div 
              style={{ 
                '--icon-color': color, 
                '--icon-dark-color': darkColor || color
              } as any}
              className="flex items-center justify-center w-10 h-10 bg-zinc-50 dark:bg-[#0d1117] rounded-lg group-hover:bg-white dark:group-hover:bg-[#1c2128] border border-transparent group-hover:border-zinc-100 dark:group-hover:border-[#30363d] transition-all text-[var(--icon-color)] dark:text-[var(--icon-dark-color)]"
            >
              <Icon size={20} />
            </div>
          )}



          
          <div className="flex flex-col text-left">
            <span className="font-semibold text-[14px] text-black dark:text-[#c9d1d9] tracking-tight leading-tight">
              {title}
            </span>
            {description && (
              <span className="text-[12px] text-zinc-500 dark:text-[#8b949e] mt-0.5 font-normal tracking-tight">
                {description}
              </span>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <FiExternalLink 
            size={14} 
            className="text-zinc-300 dark:text-[#484f58] group-hover:text-black dark:group-hover:text-white transition-colors" 
          />
        </div>
      </div>
    </motion.a>
  );
}
