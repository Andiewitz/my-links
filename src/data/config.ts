import { FaGithub, FaXTwitter, FaLinkedin, FaInstagram, FaYoutube } from 'react-icons/fa6';
import { FiGlobe } from 'react-icons/fi';

export const config = {
  profile: {
    name: 'Andrei Web',
    bio: 'Full-stack Developer | Open Source Contributor | Tech Enthusiast',
    avatarUrl: '/profile.jpg', // Using local image from public folder
  },
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/Andiewitz',
      icon: FaGithub,
      color: '#181717',
      darkColor: '#ffffff',
    },
    {
      name: 'X (Twitter)',
      url: 'https://x.com/andrei_gracie',
      icon: FaXTwitter,
      color: '#000000',
      darkColor: '#ffffff',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/andrei-g-b02017390/',
      icon: FaLinkedin,
      color: '#0A66C2',
      darkColor: '#00a0dc',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/vhernardgalleto/',
      icon: FaInstagram,
      color: '#E4405F',
      darkColor: '#ff5c7c',
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/@ilikeburge',
      icon: FaYoutube,
      color: '#FF0000',
      darkColor: '#ff4d4d',
    },
  ],
  links: [
    {
      title: 'Meshwork Studio',
      url: 'https://meshwork-studio.up.railway.app',
      description: 'The main workspace application for collaborative projects.',
      icon: FiGlobe,
      color: '#5551FF',
      darkColor: '#7a77ff',
    },
    {
      title: 'My Dev Portfolio',
      url: 'https://andys-portfolio-site.vercel.app',
      description: 'Check out my full collection of web development work.',
      icon: FiGlobe,
      color: '#000000',
      darkColor: '#ffffff',
    },
  ],
};





