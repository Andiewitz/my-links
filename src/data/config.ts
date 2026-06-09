import { Globe, Briefcase } from 'lucide-react';
import { FaGithub, FaXTwitter, FaLinkedin, FaInstagram, FaYoutube } from 'react-icons/fa6';

export const config = {
  profile: {
    name: 'Andrei Web',
    bio: 'Full-stack Developer · Open Source Contributor · Tech Enthusiast',
    avatarUrl: '/profile.jpg',
    badge: 'Open to Work',
  },
  socials: [
    { name: 'GitHub',    url: 'https://github.com/Andiewitz',                      Icon: FaGithub,    color: '#a78bfa' },
    { name: 'X',         url: 'https://x.com/andrei_gracie',                        Icon: FaXTwitter,   color: '#a78bfa' },
    { name: 'LinkedIn',  url: 'https://www.linkedin.com/in/andrei-g-b02017390/',    Icon: FaLinkedin,  color: '#38bdf8' },
    { name: 'Instagram', url: 'https://www.instagram.com/vhernardgalleto/',         Icon: FaInstagram, color: '#ec4899' },
    { name: 'YouTube',   url: 'https://www.youtube.com/@ilikeburge',                Icon: FaYoutube,   color: '#f87171' },
  ],
  links: [
    {
      title: 'Meshwork Studio',
      url: 'https://meshwork-studio.up.railway.app',
      description: 'The main workspace application for collaborative projects and real-time design.',
      Icon: Globe,
      iconColor: '#a78bfa',
      status: 'Live',
      meta: 'SaaS',
      tags: ['Collaboration', 'Design', 'Real-time'],
      cta: 'Launch app →',
      colSpan: 2,
      hasPersistentHover: true,
    },
    {
      title: 'Dev Portfolio',
      url: 'https://andys-portfolio-site.vercel.app',
      description: 'Full collection of web development work, case studies and experiments.',
      Icon: Briefcase,
      iconColor: '#34d399',
      status: 'Updated',
      meta: 'Portfolio',
      tags: ['React', 'Next.js', 'Design'],
      cta: 'View work →',
      colSpan: 1,
    },
  ],
};
