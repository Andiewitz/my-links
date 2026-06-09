import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';

interface ProfileProps {
  name: string;
  bio: string;
  avatarUrl: string;
}

export function Profile({ name, bio, avatarUrl }: ProfileProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center text-center space-y-6 mb-12"
    >
      <div className="relative group">
        <div className="w-24 h-24 rounded-3xl overflow-hidden border-2 border-white dark:border-dark-border shadow-2xl rotate-[-2deg] group-hover:rotate-0 transition-transform duration-500">
          <img 
            src={avatarUrl} 
            alt={name} 
            className="w-full h-full object-cover"
          />
        </div>
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
          className="absolute -bottom-1 -right-1 bg-blue-500 text-white p-1 rounded-full border-2 border-white dark:border-dark-bg shadow-sm"
        >
          <FiCheck size={12} strokeWidth={4} />
        </motion.div>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-black dark:text-white">
            {name}
          </h1>
          <span className="px-2 py-0.5 bg-zinc-100 dark:bg-[#238636]/20 text-zinc-500 dark:text-[#3fb950] text-[10px] font-bold uppercase tracking-widest rounded-full border border-transparent dark:border-[#238636]/30">
            Available
          </span>
        </div>
        <p className="text-[14px] text-zinc-500 dark:text-dark-text-secondary max-w-xs mx-auto leading-relaxed font-medium">
          {bio}
        </p>
      </div>
    </motion.div>
  );
}
