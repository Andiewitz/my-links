import { Profile } from './components/Profile';
import { SocialLinks } from './components/SocialLinks';
import { ThemeToggle } from './components/ThemeToggle';
import { ShareButton } from './components/ShareButton';
import { BentoGrid } from './components/ui/bento-grid';
import { config } from './data/config';
import { motion } from 'framer-motion';

function App() {
  // Build bento items from config.links
  const bentoItems = config.links.map((link) => ({
    title: link.title,
    description: link.description,
    icon: (
      <link.Icon
        size={18}
        style={{ color: link.iconColor }}
      />
    ),
    status: link.status,
    meta: link.meta,
    tags: link.tags,
    cta: link.cta,
    colSpan: link.colSpan,
    hasPersistentHover: link.hasPersistentHover,
    url: link.url,
  }));

  return (
    <main className="relative min-h-dvh flex flex-col items-center px-4 py-12 overflow-x-hidden">
      {/* ── Ambient glow blobs ── */}
      <div
        className="glow-blob w-[480px] h-[480px] bg-violet-600 top-[-120px] left-[-120px]"
        aria-hidden="true"
      />
      <div
        className="glow-blob w-[360px] h-[360px] bg-pink-500 bottom-[-80px] right-[-80px]"
        aria-hidden="true"
      />
      <div
        className="glow-blob w-[300px] h-[300px] bg-sky-500 top-[40%] left-[60%]"
        aria-hidden="true"
      />

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-xl flex flex-col gap-0">

        {/* Header bar */}
        <div className="flex justify-between items-center mb-10">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest text-white/30 backdrop-blur-sm"
          >
            ✦ Portfolio 2025
          </motion.div>
          <ThemeToggle />
        </div>

        {/* Profile */}
        <Profile
          name={config.profile.name}
          bio={config.profile.bio}
          avatarUrl={config.profile.avatarUrl}
          badge={config.profile.badge}
        />

        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8"
        >
          <SocialLinks socials={config.socials} />
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8 origin-center"
        />

        {/* Section label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="text-[10px] font-bold uppercase tracking-widest text-white/25 mb-3 pl-1"
        >
          Projects & Links
        </motion.p>

        {/* Bento link cards */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <BentoGrid items={bentoItems} />
        </motion.div>

        {/* Footer */}
        <footer className="mt-16 text-center space-y-2">
          <p className="text-[11px] text-white/20 tracking-tight font-medium uppercase">
            © {new Date().getFullYear()} · {config.profile.name}
          </p>
          <div className="flex justify-center gap-3 text-[10px] font-semibold text-white/15 uppercase tracking-tighter">
            <span>React</span>
            <span>·</span>
            <span>Framer Motion</span>
            <span>·</span>
            <span>Vite</span>
          </div>
        </footer>
      </div>

      {/* Floating Share */}
      <ShareButton />
    </main>
  );
}

export default App;
