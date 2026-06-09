import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

interface ProfileProps {
  name: string;
  bio: string;
  avatarUrl: string;
  badge?: string;
}

export function Profile({ name, bio, avatarUrl, badge }: ProfileProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center text-center space-y-5 mb-10"
    >
      {/* Avatar */}
      <div className="relative group">
        <div className="w-24 h-24 rounded-3xl overflow-hidden ring-2 ring-white/10 shadow-2xl shadow-violet-900/40 rotate-[-2deg] group-hover:rotate-0 transition-transform duration-500">
          <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
        </div>
        {/* Online badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
          className="absolute -bottom-1.5 -right-1.5 bg-emerald-500 p-1 rounded-full ring-2 ring-[#0a0a0f] shadow-lg shadow-emerald-900/50"
        >
          <CheckCircle size={12} className="text-white" strokeWidth={3} />
        </motion.div>
      </div>

      {/* Name + badge + bio */}
      <div className="space-y-2">
        <div className="flex items-center justify-center gap-2.5">
          <h1 className="text-2xl font-bold tracking-tight text-white">{name}</h1>
          {badge && (
            <span className="px-2.5 py-0.5 bg-violet-500/15 text-violet-300 text-[10px] font-semibold uppercase tracking-widest rounded-full border border-violet-500/25">
              {badge}
            </span>
          )}
        </div>
        <p className="text-[14px] text-white/50 max-w-xs mx-auto leading-relaxed font-normal">
          {bio}
        </p>
      </div>
    </motion.div>
  );
}
