'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { clientAuth } from '@/lib/client-auth';
import { Toaster, toast } from 'react-hot-toast';

// Smooth scroll function
const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

// Floating particle effect for background
const FloatingParticle = ({ delay = 0 }: { delay?: number }) => {
  const size = Math.random() * 4 + 1;
  return (
    <div
      className="absolute rounded-full animate-particle"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        background: `radial-gradient(circle, ${['#06b6d4', '#3b82f6', '#60a5fa'][Math.floor(Math.random() * 3)]} 0%, transparent 100%)`,
        animationDelay: `${delay}s`,
        animationDuration: `${Math.random() * 20 + 20}s`,
        opacity: Math.random() * 0.5 + 0.2,
      }}
    />
  );
};

// Grid background component
const GridBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 bg-[#050505]" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(to right, #06b6d4 1px, transparent 1px),
                           linear-gradient(to bottom, #06b6d4 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505] opacity-80" />
    </div>
  );
};

// Glowing orb component
const GlowingOrb = ({ className = '' }: { className?: string }) => {
  return (
    <div className={`absolute rounded-full blur-[100px] opacity-20 animate-pulse-slow ${className}`} />
  );
};

// Intersection Observer hook for animations
const useOnScreen = (ref: React.RefObject<Element | null>, rootMargin = '0px') => {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIntersecting(entry.isIntersecting);
      },
      { rootMargin }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [ref, rootMargin]);

  return isIntersecting;
};

// Enhanced fade in component with stagger support
const FadeInWhenVisible = ({
  children,
  className = '',
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// Animated counter component for stats
const AnimatedCounter = ({ value, label }: { value: number; label: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const duration = 1500;
          const increment = value / (duration / 16);
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [value]);

  return (
    <div ref={ref} className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-50 transition duration-300" />
      <div className="relative bg-[#0a0a0a] backdrop-blur-sm border border-gray-800 rounded-2xl p-8 transition-all duration-300 hover:border-cyan-500/50">
        <div className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
          {count}{label.includes('Active Users') || label.includes('Uptime') ? '' : '+'}
        </div>
        <div className="text-gray-400 mt-4 font-medium tracking-wide">{label}</div>
      </div>
    </div>
  );
};

// Enhanced feature card component
const FeatureCard = ({
  title,
  description,
  icon,
  index
}: {
  title: string;
  description: string;
  icon: string;
  index: number;
}) => {
  return (
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur opacity-10 group-hover:opacity-30 transition duration-500" />
      <div className="relative bg-[#0a0a0a] backdrop-blur-sm border border-gray-800 rounded-3xl p-8 hover:border-cyan-500/50 transition-all duration-300 hover:scale-[1.02]">
        <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300 text-cyan-400">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
        <p className="text-gray-400 leading-relaxed">{description}</p>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-b-3xl" />
      </div>
    </div>
  );
};

// Testimonial card component
const TestimonialCard = ({
  quote,
  name,
  role
}: {
  quote: string;
  name: string;
  role: string;
}) => {
  return (
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-10 group-hover:opacity-25 transition duration-300" />
      <div className="relative bg-[#0a0a0a] backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-300">
        <div className="flex mb-6">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-cyan-400 text-xl mr-1">★</span>
          ))}
        </div>
        <p className="text-gray-300 italic mb-8 text-lg leading-relaxed">"{quote}"</p>
        <div className="flex items-center">
          <div className="w-14 h-14 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 flex items-center justify-center text-white font-bold text-xl mr-4 shadow-lg shadow-cyan-500/20">
            {name.charAt(0)}
          </div>
          <div>
            <div className="text-white font-semibold text-lg">{name}</div>
            <div className="text-gray-400 text-sm">{role}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Step component for how it works section
const Step = ({ number, title, description, delay }: { number: string; title: string; description: string; delay: number }) => {
  return (
    <FadeInWhenVisible delay={delay}>
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-10 group-hover:opacity-25 transition duration-300" />
        <div className="relative bg-[#0a0a0a] backdrop-blur-sm border border-gray-800 rounded-2xl p-8">
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 flex items-center justify-center text-white font-bold text-2xl mr-6 shadow-lg shadow-cyan-500/20">
              {number}
            </div>
            <h3 className="text-2xl font-bold text-white">{title}</h3>
          </div>
          <p className="text-gray-400 text-lg leading-relaxed pl-24">{description}</p>
        </div>
      </div>
    </FadeInWhenVisible>
  );
};

// Enhanced Pricing Card Component
const PricingCard = ({
  plan,
  price,
  description,
  features,
  popular = false,
  delay = 0
}: {
  plan: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
  delay?: number;
}) => {
  return (
    <FadeInWhenVisible delay={delay}>
      <div className={`relative group ${popular ? 'transform lg:scale-110 z-10' : ''}`}>
        {popular && (
          <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-20">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full blur-md opacity-50 animate-pulse" />
              <div className="relative bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-cyan-500/50">
                ⭐ MOST POPULAR
              </div>
            </div>
          </div>
        )}

        {/* Enhanced glow effect */}
        <div className={`absolute -inset-1 bg-gradient-to-r from-cyan-600 via-blue-600 to-cyan-600 rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-all duration-500 ${popular ? 'opacity-15' : ''}`} />
        <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-3xl blur opacity-10 group-hover:opacity-30 transition duration-300" />

        <div className={`relative bg-[#0a0a0a] backdrop-blur-xl border-2 rounded-3xl p-8 transition-all duration-500 ${popular
            ? 'border-cyan-500/50 shadow-2xl shadow-cyan-500/10'
            : 'border-gray-800 hover:border-cyan-500/30'
          } group-hover:shadow-2xl group-hover:shadow-cyan-500/5`}>
          {/* Decorative gradient overlay */}
          <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-600 via-blue-600 to-cyan-600 rounded-t-3xl ${popular ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity duration-300`} />

          <div className="text-center mb-8 relative z-10">
            <h3 className="text-3xl font-bold text-white mb-3 tracking-tight">{plan}</h3>
            <div className="mb-4 flex items-baseline justify-center">
              <span className="text-6xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent leading-none">
                {price}
              </span>
              <span className="text-gray-400 ml-2 text-lg">/month</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">{description}</p>
          </div>

          <div className="space-y-3 mb-8 relative z-10">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start group/feature"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 flex items-center justify-center mr-3 mt-0.5 group-hover/feature:scale-110 transition-transform duration-300 shadow-lg shadow-cyan-500/20">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-gray-300 text-sm leading-relaxed group-hover/feature:text-white transition-colors duration-300">{feature}</span>
              </div>
            ))}
          </div>

          <Link
            href="/register"
            className={`relative block w-full text-center py-4 rounded-xl font-bold text-base transition-all duration-300 transform group-hover:scale-105 ${popular
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white shadow-lg shadow-cyan-500/30'
                : 'border-2 border-gray-700 hover:border-cyan-500 hover:bg-gradient-to-r hover:from-cyan-600/10 hover:to-blue-600/10 text-gray-300 hover:text-white'
              }`}
          >
            <span className="relative z-10">
              {popular ? 'Get Started Now' : 'Get Started'}
            </span>
            {popular && (
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 blur-lg opacity-50 group-hover:opacity-70 transition-opacity duration-300" />
            )}
          </Link>
        </div>
      </div>
    </FadeInWhenVisible>
  );
};

// Task Preview Component
const TaskPreview = () => {
  const [activeTab, setActiveTab] = useState('todo');

  const tasks = {
    todo: [
      { id: 1, title: 'Design system updates', priority: 'high', tags: ['Design', 'System'] },
      { id: 2, title: 'Mobile app prototype', priority: 'medium', tags: ['Mobile', 'Design'] },
      { id: 3, title: 'User research analysis', priority: 'low', tags: ['Research'] },
    ],
    inProgress: [
      { id: 4, title: 'API integration', priority: 'high', tags: ['Backend', 'API'] },
      { id: 5, title: 'Dashboard redesign', priority: 'medium', tags: ['Frontend', 'Design'] },
    ],
    done: [
      { id: 6, title: 'Authentication setup', priority: 'high', tags: ['Security'] },
      { id: 7, title: 'Documentation', priority: 'low', tags: ['Docs'] },
    ]
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500/10 text-red-400 border border-red-500/20';
      case 'medium': return 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20';
      case 'low': return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border border-gray-500/20';
    }
  };

  return (
    <div className="relative bg-[#0a0a0a]/90 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 shadow-2xl">
      {/* Tab Navigation */}
      <div className="flex space-x-4 mb-6">
        {['todo', 'inProgress', 'done'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg transition-all duration-300 ${activeTab === tab
                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.1)]'
                : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
              }`}
          >
            {tab === 'todo' ? 'To Do' : tab === 'inProgress' ? 'In Progress' : 'Done'}
          </button>
        ))}
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        {tasks[activeTab as keyof typeof tasks].map((task) => (
          <div
            key={task.id}
            className="bg-[#111]/50 border border-gray-800 rounded-xl p-4 hover:border-cyan-500/30 transition-all duration-300 group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center mr-3 group-hover:bg-cyan-500/20 transition-colors">
                  <div className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_5px_rgba(34,211,238,0.5)]" />
                </div>
                <span className="font-medium text-white group-hover:text-cyan-100 transition-colors">{task.title}</span>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex space-x-2">
                {task.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 rounded-md bg-gray-800/50 text-gray-400 text-xs border border-gray-700/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex -space-x-2">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-[#111] bg-gradient-to-br from-cyan-600 to-blue-600 flex items-center justify-center text-white text-xs font-bold"
                  >
                    {['JD', 'SM', 'AL'][i]}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function HomePage() {
  const [session, setSession] = useState<any>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      const currentSession = await clientAuth.getSession();
      setSession(currentSession);
    };

    checkSession();

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSignOut = async () => {
    await clientAuth.signOut();
    setSession(null);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden selection:bg-cyan-500/30 selection:text-white">
      {/* Background elements */}
      <GridBackground />
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <GlowingOrb className="top-1/4 -left-32 w-[500px] h-[500px] bg-cyan-500/20" />
        <GlowingOrb className="bottom-1/4 -right-32 w-[500px] h-[500px] bg-blue-500/20" />
        {[...Array(20)].map((_, i) => (
          <FloatingParticle key={i} delay={i * 0.5} />
        ))}
      </div>

      {/* Enhanced Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled
          ? 'bg-[#050505]/80 backdrop-blur-xl py-3 border-b border-gray-800/50'
          : 'bg-transparent py-6'
        }`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-110 transition-transform duration-300">
                <span className="text-xl font-bold text-white">T</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent group-hover:to-cyan-200 transition-all duration-300">
                TaskFlow
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {['Features', 'How It Works', 'Pricing', 'Testimonials'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase().replace(/\s+/g, '-'))}
                  className="px-5 py-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-all duration-300 font-medium text-sm"
                >
                  {item}
                </button>
              ))}
            </nav>

            <div className="hidden lg:flex items-center space-x-4">
              {session ? (
                <>
                  <Link
                    href="/tasks"
                    className="px-6 py-2.5 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/20 rounded-full font-semibold transition-all duration-300 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="px-6 py-2.5 text-gray-400 hover:text-white transition-colors font-medium text-sm"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="px-6 py-2.5 text-gray-400 hover:text-white transition-colors font-medium text-sm"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/register"
                    className="group px-6 py-2.5 bg-white text-black rounded-full font-bold transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transform hover:-translate-y-0.5"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-lg bg-gray-800/50 border border-gray-700 hover:border-gray-600 transition-all duration-300 text-gray-300"
              >
                {mobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Enhanced Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-4 p-4 border border-gray-800 bg-[#0a0a0a]/95 backdrop-blur-xl rounded-2xl shadow-2xl animate-slide-down">
              <div className="flex flex-col space-y-2">
                {['Features', 'How It Works', 'Pricing', 'Testimonials'].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      scrollToSection(item.toLowerCase().replace(/\s+/g, '-'));
                      setMobileMenuOpen(false);
                    }}
                    className="px-4 py-3 text-left text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-xl transition-all duration-300 font-medium"
                  >
                    {item}
                  </button>
                ))}
                <div className="h-px bg-gray-800 my-2" />
                {session ? (
                  <>
                    <Link
                      href="/tasks"
                      className="px-4 py-3 text-center bg-cyan-600 hover:bg-cyan-500 rounded-xl font-bold text-white transition-all duration-300"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        handleSignOut();
                        setMobileMenuOpen(false);
                      }}
                      className="px-4 py-3 border border-gray-700 hover:border-gray-600 rounded-xl font-medium text-gray-300 hover:text-white transition-all duration-300"
                    >
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="px-4 py-3 text-center text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-xl transition-all duration-300 font-medium"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Log in
                    </Link>
                    <Link
                      href="/register"
                      className="px-4 py-3 text-center bg-white text-black hover:bg-gray-100 rounded-xl font-bold transition-all duration-300"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Enhanced Hero Section with Task Preview */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <FadeInWhenVisible>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-8 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse mr-2 shadow-[0_0_10px_#22d3ee]"></span>
              <span className="text-sm font-medium text-cyan-300">Next-gen task management platform</span>
            </div>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={100}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight tracking-tight">
              <span className="block text-white drop-shadow-xl">
                Task Management
              </span>
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent animate-gradient-x pb-4">
                Reimagined
              </span>
            </h1>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={200}>
            <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              Enterprise-grade task management with AI-powered intelligence, military-grade security,
              and blazing-fast performance. Built for teams that move fast.
            </p>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={300}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20 scroll-mt-20">
              <Link
                href={session ? "/tasks" : "/register"}
                className="group relative px-10 py-4 rounded-full bg-white text-black transition-all duration-300 transform hover:scale-105 font-bold text-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] overflow-hidden"
              >
                <span className="relative z-10">
                  {session ? "Open Dashboard" : "Start Free Trial"}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-100 to-blue-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              <button
                onClick={() => scrollToSection('features')}
                className="px-10 py-4 rounded-full border border-gray-700 hover:border-gray-500 hover:bg-white/5 transition-all duration-300 font-semibold text-lg text-white backdrop-blur-sm"
              >
                Explore Features
              </button>
            </div>
          </FadeInWhenVisible>

          {/* Interactive Task Preview */}
          <FadeInWhenVisible delay={400}>
            <div className="relative mx-auto max-w-5xl transform hover:scale-[1.01] transition-transform duration-500">
              <div className="absolute -inset-1 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-3xl blur-2xl" />
              <div className="relative">
                <TaskPreview />
              </div>
            </div>
          </FadeInWhenVisible>
        </div>
      </section>

      {/* Stats Section */}
      <FadeInWhenVisible>
        <section className="py-24 relative z-10 border-y border-gray-900 bg-[#0a0a0a]/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Trusted by <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Industry Leaders</span>
              </h2>
              <p className="text-gray-400 text-xl">Powering productivity for teams worldwide</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <AnimatedCounter value={10000} label="Active Teams" />
              <AnimatedCounter value={500000} label="Tasks Managed" />
              <AnimatedCounter value={99.9} label="Platform Uptime" />
              <AnimatedCounter value={4.9} label="Customer Rating" />
            </div>
          </div>
        </section>
      </FadeInWhenVisible>

      {/* Features Section */}
      <section id="features" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <FadeInWhenVisible>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Built for <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Modern Teams</span>
              </h2>
              <p className="text-gray-400 text-xl">Everything you need to ship faster</p>
            </div>
          </FadeInWhenVisible>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                title: "AI-Powered Intelligence",
                description: "Smart task sorting, priority suggestions, and workflow automation that learns from your team's patterns.",
                icon: "🚀"
              },
              {
                title: "Military-Grade Security",
                description: "End-to-end encryption, SOC2 compliance, and zero-knowledge architecture. Your data stays yours.",
                icon: "🔐"
              },
              {
                title: "Real-Time Collaboration",
                description: "Work together seamlessly with live updates, comments, and notifications that keep everyone in sync.",
                icon: "⚡"
              }
            ].map((feature, index) => (
              <FadeInWhenVisible key={index} delay={index * 100}>
                <FeatureCard {...feature} index={index} />
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 relative z-10 bg-[#0a0a0a]/30">
        <div className="max-w-4xl mx-auto px-6">
          <FadeInWhenVisible>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Simple <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Workflow</span>
              </h2>
              <p className="text-gray-400 text-xl">Get started in minutes, not days</p>
            </div>
          </FadeInWhenVisible>

          <div className="space-y-8 relative">
            <div className="absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-cyan-800/10 via-cyan-500/20 to-cyan-800/10 hidden md:block" />

            <Step
              number="01"
              title="Create Your Workspace"
              description="Set up your team workspace in seconds with our intuitive onboarding."
              delay={0}
            />
            <Step
              number="02"
              title="Invite Your Team"
              description="Bring your team onboard with secure, role-based access control."
              delay={100}
            />
            <Step
              number="03"
              title="Start Shipping"
              description="Begin managing tasks with AI-powered assistance and real-time collaboration."
              delay={200}
            />
          </div>
        </div>
      </section>

      {/* Enhanced Pricing Section */}
      <section id="pricing" className="py-32 relative z-10 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <FadeInWhenVisible>
            <div className="text-center mb-20">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
                <span className="text-sm font-medium text-cyan-400">💰 Flexible Pricing</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
                Simple, <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">Transparent</span> Pricing
              </h2>
              <p className="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed">
                Choose the perfect plan for your team. All plans include a 14-day free trial with no credit card required.
              </p>
            </div>
          </FadeInWhenVisible>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 mb-16">
            <PricingCard
              plan="Starter"
              price="$29"
              description="Perfect for small teams getting started"
              features={[
                "Up to 5 team members",
                "Basic task management",
                "2GB storage",
                "Email support",
                "Basic analytics"
              ]}
              delay={0}
            />

            <PricingCard
              plan="Pro"
              price="$79"
              description="For growing teams with advanced needs"
              features={[
                "Up to 20 team members",
                "Advanced AI features",
                "20GB storage",
                "Priority support",
                "Advanced analytics",
                "Custom workflows"
              ]}
              popular={true}
              delay={100}
            />

            <PricingCard
              plan="Enterprise"
              price="$199"
              description="Maximum power and security"
              features={[
                "Unlimited team members",
                "Custom AI models",
                "Unlimited storage",
                "24/7 dedicated support",
                "Custom reporting",
                "SSO & Audit logs"
              ]}
              delay={200}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 border-t border-gray-900 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <span className="text-lg font-bold text-white">T</span>
              </div>
              <span className="text-xl font-bold text-white">TaskFlow</span>
            </div>
            <div className="flex space-x-6 text-gray-400">
              <Link href="/privacy-policy" className="hover:text-cyan-400 transition-colors">Privacy Policy</Link>
              <Link href="/terms-of-service" className="hover:text-cyan-400 transition-colors">Terms of Service</Link>
              <a href="#" className="hover:text-cyan-400 transition-colors">Contact</a>
            </div>
            <div className="mt-4 md:mt-0 text-gray-500 text-sm">
              © 2024 TaskFlow. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}