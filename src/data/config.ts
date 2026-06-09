import { Globe, Briefcase, Sparkles } from 'lucide-react';
import { FaGithub, FaXTwitter, FaLinkedin, FaInstagram, FaYoutube } from 'react-icons/fa6';

export const config = {
  profile: {
    name: 'Andrei Web',
    bio: 'Full-stack Developer · Open Source Contributor · Tech Enthusiast',
    avatarUrl: '/profile.jpg',
    badge: 'Open to Work',
  },
  socials: [
    { name: 'GitHub',    url: 'https://github.com/Andiewitz',                      Icon: FaGithub,    color: '#71717a' },
    { name: 'X',         url: 'https://x.com/andrei_gracie',                        Icon: FaXTwitter,   color: '#71717a' },
    { name: 'LinkedIn',  url: 'https://www.linkedin.com/in/andrei-g-b02017390/',    Icon: FaLinkedin,  color: '#0a66c2' },
    { name: 'Instagram', url: 'https://www.instagram.com/vhernardgalleto/',         Icon: FaInstagram, color: '#e4405f' },
    { name: 'YouTube',   url: 'https://www.youtube.com/@ilikeburge',                Icon: FaYoutube,   color: '#ff0000' },
  ],
  links: [
    {
      title: 'Featured',
      description: 'Meshwork Studio',
      date: 'Live Now',
      url: 'https://meshwork-studio.up.railway.app',
      Icon: Globe,
      iconColor: 'text-violet-500',
      titleColor: 'text-violet-500',
    },
    {
      title: 'Popular',
      description: 'Dev Portfolio',
      date: 'Updated yesterday',
      url: 'https://andys-portfolio-site.vercel.app',
      Icon: Briefcase,
      iconColor: 'text-emerald-500',
      titleColor: 'text-emerald-500',
    },
    {
      title: 'New',
      description: 'Tech Writing & Blog',
      date: 'Just now',
      url: 'https://dev.to',
      Icon: Sparkles,
      iconColor: 'text-blue-500',
      titleColor: 'text-blue-500',
    },
  ],
};
