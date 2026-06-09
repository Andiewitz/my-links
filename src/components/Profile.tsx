import { motion } from 'framer-motion';

interface ProfileProps {
  name: string;
  bio: string;
  avatarUrl: string;
}

export function Profile({ name, bio, avatarUrl }: ProfileProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center text-center space-y-5 mb-10"
    >
      {/* Avatar */}
      <div className="relative group">
        <div className="w-24 h-24 rounded-3xl overflow-hidden ring-2 ring-border shadow-xl rotate-[-2deg] group-hover:rotate-0 transition-transform duration-500">
          <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Name + bio */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">{name}</h1>
        <p className="text-[14px] text-muted-foreground max-w-xs mx-auto leading-relaxed font-normal">
          {bio}
        </p>
      </div>
    </motion.div>
  );
}
