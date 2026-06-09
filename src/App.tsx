import { Profile } from './components/Profile';
import { SocialLinks } from './components/SocialLinks';
import { LinkCard } from './components/LinkCard';
import { ShareButton } from './components/ShareButton';
import { ThemeToggle } from './components/ThemeToggle';
import { config } from './data/config';
import { motion } from 'framer-motion';

function App() {
  return (
    <main className="min-h-screen py-12 px-4 flex flex-col items-center bg-white dark:bg-[#0d1117] text-black dark:text-[#c9d1d9] selection:bg-black dark:selection:bg-[#58a6ff]/30 selection:text-white dark:selection:text-white transition-colors duration-300">
      <div className="max-w-xl w-full">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-12">
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-3 py-1 border border-zinc-200 dark:border-[#30363d] rounded-full bg-zinc-50 dark:bg-[#161b22] text-[10px] font-bold uppercase tracking-widest text-zinc-400 dark:text-[#8b949e]"
          >
            Developer Portfolio 2024
          </motion.div>
          <ThemeToggle />
        </div>

        <Profile 
          name={config.profile.name}
          bio={config.profile.bio}
          avatarUrl={config.profile.avatarUrl}
        />
        
        <SocialLinks socials={config.socials} />
        
        <div className="flex flex-col gap-2.5 mt-10">
          {config.links.map((link, index) => (
            <LinkCard
              key={link.title}
              title={link.title}
              url={link.url}
              description={link.description}
              icon={link.icon}
              color={link.color}
              darkColor={link.darkColor}
              delay={0.2 + index * 0.08}
            />
          ))}
        </div>
        
        <footer className="mt-24 text-center space-y-4">
          <p className="text-zinc-400 dark:text-zinc-600 text-[11px] tracking-tight font-medium uppercase">
            © {new Date().getFullYear()} • {config.profile.name}
          </p>
          <div className="flex justify-center gap-4 text-[10px] font-bold text-zinc-300 dark:text-zinc-800 uppercase tracking-tighter">
            <span>Built with React</span>
            <span>•</span>
            <span>Framer Motion</span>
            <span>•</span>
            <span>Vite</span>
          </div>
        </footer>
      </div>

      <ShareButton />
    </main>
  );
}

export default App;
