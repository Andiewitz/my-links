import { Profile } from './components/Profile';
import { SocialLinks } from './components/SocialLinks';
import { ThemeToggle } from './components/ThemeToggle';
import { ShareButton } from './components/ShareButton';
import DisplayCards from './components/ui/display-cards';
import { config } from './data/config';
import { motion } from 'framer-motion';

function App() {
    const cardsData = config.links.map((link, idx) => {
    let className = "";
    if (idx === 0) {
      // Card 1 (Featured): at the back, grayscale, hovers up
      className = "[grid-area:stack] z-[10] hover:z-[50] hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0";
    } else if (idx === 1) {
      // Card 2 (Popular): in the middle, grayscale, translated down/right, hovers up slightly
      className = "[grid-area:stack] z-[20] hover:z-[50] translate-x-12 translate-y-10 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0";
    } else {
      // Card 3 (New): at the front (on top), active, translated further down/right, hovers up slightly
      className = "[grid-area:stack] z-[30] hover:z-[50] translate-x-24 translate-y-20 hover:translate-y-10";
    }

    return {
      title: link.title,
      description: link.description,
      date: link.date,
      url: link.url,
      icon: <link.Icon className="size-4 text-primary" />,
      titleClassName: link.titleColor,
      className,
    };
  });

  return (
    <main className="relative min-h-dvh flex flex-col items-center px-4 py-12 overflow-x-hidden">
      {/* Content wrapper */}
      <div className="w-full max-w-xl flex flex-col items-center">
        
        {/* Header bar */}
        <div className="w-full flex justify-between items-center mb-10">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="px-3 py-1 rounded-full bg-muted border border-border text-[10px] font-bold uppercase tracking-widest text-muted-foreground"
          >
            ✦ Creator Stack
          </motion.div>
          <ThemeToggle />
        </div>

        {/* Profile Info */}
        <Profile
          name={config.profile.name}
          bio={config.profile.bio}
          avatarUrl={config.profile.avatarUrl}
          badge={config.profile.badge}
        />

        {/* Social connections */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12"
        >
          <SocialLinks socials={config.socials} />
        </motion.div>

        {/* Cards container with extra vertical spacing to accommodate translate transforms */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full py-16 flex items-center justify-center min-h-[360px]"
        >
          <div className="relative w-full max-w-[28rem] flex justify-center">
            <DisplayCards cards={cardsData} />
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="mt-24 text-center space-y-2">
          <p className="text-[11px] text-muted-foreground tracking-tight font-medium uppercase">
            © {new Date().getFullYear()} · {config.profile.name}
          </p>
          <div className="flex justify-center gap-3 text-[10px] font-semibold text-muted-foreground/50 uppercase tracking-tighter">
            <span>React</span>
            <span>·</span>
            <span>Framer Motion</span>
            <span>·</span>
            <span>Vite</span>
          </div>
        </footer>
      </div>

      {/* Floating share */}
      <ShareButton />
    </main>
  );
}

export default App;
