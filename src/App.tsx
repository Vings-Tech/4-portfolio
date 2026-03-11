/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Cpu, 
  Globe, 
  Database, 
  Terminal, 
  ChevronRight,
  Download,
  Menu,
  X,
  MessageSquare,
  Sun,
  Moon
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Footer from './footer';

// --- Utils ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Data ---
const PROJECTS = [
  {
    title: "NeuralFlow AI",
    description: "A real-time neural network visualization tool built with React and Three.js. Allows users to experiment with layer configurations and see live training metrics.",
    tags: ["React", "Three.js", "TensorFlow.js", "TypeScript"],
    link: "#",
    github: "#",
    image: "https://picsum.photos/seed/neural/800/600"
  },
  {
    title: "EcoTrack Dashboard",
    description: "Full-stack carbon footprint tracker for logistics companies. Features predictive analytics for route optimization and emission reduction.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "D3.js"],
    link: "#",
    github: "#",
    image: "https://picsum.photos/seed/eco/800/600"
  },
  {
    title: "SecureVault",
    description: "End-to-end encrypted password manager with biometric authentication and cross-device synchronization using zero-knowledge proofs.",
    tags: ["Rust", "WebAssembly", "React Native", "Firebase"],
    link: "#",
    github: "#",
    image: "https://picsum.photos/seed/vault/800/600"
  }
];

const SKILLS = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Three.js"] },
  { category: "Backend", items: ["Node.js", "Python", "Go", "PostgreSQL", "Redis"] },
  { category: "Tools & DevOps", items: ["Docker", "AWS", "Git", "CI/CD", "Linux"] },
  { category: "AI & Data", items: ["PyTorch", "Scikit-learn", "Pandas", "OpenCV"] }
];

const EXPERIENCE = [
  {
    company: "TechNova Solutions",
    role: "Software Engineering Intern",
    period: "June 2025 - Aug 2025",
    description: "Optimized database queries reducing latency by 40%. Implemented automated testing suite with 90% coverage."
  },
  {
    company: "University CS Dept",
    role: "Teaching Assistant",
    period: "Sept 2024 - May 2025",
    description: "Assisted 100+ students in Data Structures and Algorithms. Conducted weekly lab sessions and grading."
  }
];

// --- Components ---

const SectionHeading = ({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) => (
  <div className="mb-12">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-muted text-lg max-w-2xl"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen">
      {/* Scroll Progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brand-primary z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-40 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center">
          {/* Logo Section */}
          <div className="flex-1">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xl font-bold tracking-tighter flex items-center gap-2 w-fit"
            >
              <div className="w-8 h-8 bg-brand-primary rounded flex items-center justify-center text-bg-dark">
                <Terminal size={18} />
              </div>
              <span className="hidden sm:inline">ALEX.DEV</span>
            </motion.div>
          </div>

          {/* Desktop Nav - Centered */}
          <div className="hidden md:flex items-center justify-center gap-10">
            {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-sm font-semibold text-muted hover:text-brand-primary transition-colors relative group py-2"
              >
                {item}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-brand-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Right Section / Mobile Toggle */}
          <div className="flex-1 flex justify-end items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="p-2.5 glass rounded-full hover:bg-brand-primary hover:text-bg-dark transition-all duration-300"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button 
              className="md:hidden p-3.5 bg-white/5 border border-white/10 rounded-full hover:bg-brand-primary hover:text-bg-dark hover:border-brand-primary transition-all duration-500 shadow-xl shadow-black/40 group relative overflow-hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="relative z-10">
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </div>
            </button>
            {/* Desktop Placeholder to maintain center alignment */}
            <div className="hidden md:block w-[40px]" />
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-[400px] z-40 bg-surface shadow-2xl md:hidden flex flex-col pt-32 px-8"
            >
              <div className="flex flex-col gap-6">
                {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
                  <motion.a 
                    key={item} 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    href={`#${item.toLowerCase()}`}
                    className="text-2xl font-bold tracking-tight p-4 rounded-2xl border-2 border-brand-primary/20 hover:border-brand-primary hover:bg-brand-primary/5 transition-all text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section id="about" className="relative pt-40 pb-20 px-6 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-20 pointer-events-none">
             <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-primary/30 rounded-full blur-[120px]" />
             <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-secondary/30 rounded-full blur-[120px]" />
          </div>

          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold tracking-widest uppercase mb-6 border border-brand-primary/20">
                Available for Full-time Roles
              </span>
              <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-[0.9]">
                Hi..I'm<span className="text-gradient">Alex</span>.
              </h1>
              <p className="text-xl md:text-2xl text-muted max-w-3xl mb-12 leading-relaxed">
                Final year Computer Science student at Stanford. Passionate about building scalable systems, 
                AI-driven applications, and intuitive user experiences.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-brand-primary text-bg-dark font-bold rounded-xl hover:scale-105 transition-transform flex items-center gap-2">
                  <Download size={20} /> Download Resume
                </button>
                <a 
                  href="#projects"
                  className="px-8 py-4 glass font-bold rounded-xl hover:bg-brand-primary hover:text-bg-dark transition-all flex items-center gap-2"
                >
                  View Projects <ChevronRight size={20} />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-6 bg-surface/50">
          <div className="max-w-7xl mx-auto">
            <SectionHeading subtitle="My technical toolkit is constantly evolving, focused on modern, efficient technologies.">
              Technical Expertise
            </SectionHeading>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SKILLS.map((skill, idx) => (
                <motion.div
                  key={skill.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-8 glass rounded-3xl group hover:border-brand-primary/30 transition-all"
                >
                  <div className="mb-6 p-3 w-fit bg-brand-primary/10 rounded-2xl text-brand-primary group-hover:bg-brand-primary group-hover:text-bg-dark transition-all">
                    {idx === 0 && <Globe size={24} />}
                    {idx === 1 && <Database size={24} />}
                    {idx === 2 && <Cpu size={24} />}
                    {idx === 3 && <Code2 size={24} />}
                  </div>
                  <h3 className="text-xl font-bold mb-4">{skill.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map(item => (
                      <span key={item} className="px-3 py-1 bg-white/5 rounded-lg text-sm text-muted border border-white/5">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <SectionHeading subtitle="A selection of my recent work, from academic research to personal explorations.">
              Featured Projects
            </SectionHeading>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {PROJECTS.map((project, idx) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative overflow-hidden rounded-3xl glass border-white/5"
                >
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-bold tracking-wider uppercase text-brand-primary/80">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-brand-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>
                    <div className="flex w-full items-center gap-4 mt-auto">
                      <a href={project.github} className="flex-1 py-2.5 px-4 rounded-xl glass border border-white/10 hover:border-brand-primary hover:bg-brand-primary/10 transition-all flex items-center justify-center gap-2 text-sm font-bold">
                        <Github size={16} /> Code
                      </a>
                      <a href={project.link} className="flex-1 py-2.5 px-4 rounded-xl bg-brand-primary text-bg-dark hover:bg-brand-primary/90 transition-all flex items-center justify-center gap-2 text-sm font-bold">
                        <ExternalLink size={16} /> Demo
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-24 px-6 bg-surface/50">
          <div className="max-w-7xl mx-auto">
            <SectionHeading subtitle="My professional journey and academic background.">
              Path to Excellence
            </SectionHeading>

            <div className="space-y-8">
              {EXPERIENCE.map((exp, idx) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-8 border-l border-white/10"
                >
                  <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 bg-brand-primary rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold">{exp.role}</h3>
                      <p className="text-brand-primary font-medium">{exp.company}</p>
                    </div>
                    <span className="text-sm text-muted font-mono mt-2 md:mt-0">{exp.period}</span>
                  </div>
                  <p className="text-muted max-w-3xl leading-relaxed">
                    {exp.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">Get in <span className="text-gradient">Touch</span></h2>
                <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
                  I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. 
                  Let's connect and build something amazing together!
                </p>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { name: 'Email', icon: <Mail size={24} />, link: 'mailto:alex@example.com', color: 'hover:border-red-500/50 hover:bg-red-500/5' },
                { name: 'LinkedIn', icon: <Linkedin size={24} />, link: 'https://linkedin.com/in/alexchen', color: 'hover:border-blue-500/50 hover:bg-blue-500/5' },
                { name: 'GitHub', icon: <Github size={24} />, link: 'https://github.com/alexchen', color: 'hover:border-zinc-500/50 hover:bg-zinc-500/5' },
                { name: 'WhatsApp', icon: <MessageSquare size={24} />, link: 'https://wa.me/1234567890', color: 'hover:border-green-500/50 hover:bg-green-500/5' }
              ].map((item, idx) => (
                <motion.a
                  key={item.name}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={cn(
                    "p-8 glass rounded-3xl flex flex-col items-center justify-center gap-4 transition-all duration-300 group",
                    item.color
                  )}
                >
                  <div className="p-4 glass rounded-2xl group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <span className="font-bold text-lg">{item.name}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-muted text-sm">
            © 2026 Alex Chen. Built with React & Tailwind.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted hover:text-brand-primary transition-colors"><Github size={20} /></a>
            <a href="#" className="text-muted hover:text-brand-primary transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="text-muted hover:text-brand-primary transition-colors"><Mail size={20} /></a>
          </div>
        </div>
      </footer>
      <Footer />
    </div>
  );
}
