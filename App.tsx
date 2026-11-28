import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Github,
  ExternalLink,
  Mail,
  Linkedin,
  Twitter,
  Code2,
  Brain,
  Puzzle,
  TrendingUp,
  MapPin,
  Award,
  Menu,
  X,
  Sun,
  Moon,
  Download,
  ArrowRight,
  ChevronDown,
  Terminal,
  Send,
  Briefcase,
  GraduationCap,
  Zap,
  Phone,
} from "lucide-react";

// â”€â”€ Typing Animation â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function useTypingAnimation(texts: string[], speed = 80, pause = 2200) {
  const [textIdx, setTextIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIdx];
    let timer: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < current.length) {
      timer = setTimeout(() => setCharIdx((i) => i + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timer = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timer = setTimeout(() => setCharIdx((i) => i - 1), speed / 2);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setTextIdx((i) => (i + 1) % texts.length);
    }

    return () => clearTimeout(timer);
  }, [charIdx, deleting, textIdx, texts, speed, pause]);

  return texts[textIdx].slice(0, charIdx);
}

// â”€â”€ Fade-In Wrapper â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function FadeIn({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right" | "none";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const initial =
    direction === "up"
      ? { opacity: 0, y: 32 }
      : direction === "left"
      ? { opacity: 0, x: -32 }
      : direction === "right"
      ? { opacity: 0, x: 32 }
      : { opacity: 0 };

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.8, delay, type: "spring", bounce: 0.25 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// â”€â”€ Section Heading â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function SectionHeading({
  label,
  title,
  subtitle,
}: {
  label: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <FadeIn className="text-center mb-16">
      <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase bg-purple-500/10 text-purple-400 border border-purple-500/25 mb-5">
        {label}
      </span>
      <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
        <span
          className="bg-clip-text text-transparent"
          style={{
            backgroundImage:
              "linear-gradient(135deg, #ffffff 0%, #c4b5fd 40%, #67e8f9 100%)",
          }}
        >
          {title}
        </span>
      </h2>
      {subtitle && (
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </FadeIn>
  );
}

// â”€â”€ Navbar â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const NAV_LINKS = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Education",
  "Achievements",
  "Contact",
];

function Navbar({ toggleTheme, theme }: { toggleTheme: () => void, theme: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/85 dark:bg-[#05051a]/85 backdrop-blur-2xl border-b border-black/[0.06] dark:border-white/[0.06] shadow-xl shadow-purple-950/20"
          : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.button
          whileHover={{ scale: 1.06 }}
          onClick={() => scrollTo("home")}
          className="text-lg font-bold font-mono tracking-tight"
          style={{
            backgroundImage: "linear-gradient(135deg, #a78bfa, #38bdf8)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          {"<Dev />"}
        </motion.button>

        <div className="hidden md:flex items-center gap-1">
          <button onClick={toggleTheme} className="ml-4 p-2.5 rounded-xl bg-black/[0.05] dark:bg-white/[0.05] text-foreground hover:bg-black/[0.1] dark:hover:bg-white/[0.1] transition-all hidden md:flex items-center justify-center">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link.toLowerCase())}
              className="px-3.5 py-2 text-sm text-muted-foreground hover:text-foreground rounded-lg hover:bg-black/[0.06] dark:bg-white/[0.06] transition-all duration-200 font-medium"
            >
              {link}
            </button>
          ))}
          <motion.a
            href="/Sandhya_Lodhi_Resume.pdf?v=3"
            download="Sandhya_Lodhi_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04, boxShadow: "0 0 24px rgba(124,58,237,0.45)" }}
            whileTap={{ scale: 0.97 }}
            className="ml-3 px-4 py-2 text-sm font-semibold rounded-xl text-white flex items-center gap-1.5"
            style={{ background: "linear-gradient(135deg, #7c3aed, #3b82f6)" }}
          >
            <Download size={13} /> Resume
          </motion.a>
        </div>

        
        <button onClick={toggleTheme} className="md:hidden ml-3 p-2 rounded-xl bg-black/[0.05] dark:bg-white/[0.05] text-foreground hover:bg-black/[0.1] dark:hover:bg-white/[0.1] transition-all">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="md:hidden text-foreground p-1" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white/95 dark:bg-[#05051a]/95 backdrop-blur-2xl border-b border-black/[0.06] dark:border-white/[0.06] px-6 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link.toLowerCase())}
              className="text-left px-4 py-3 text-sm text-muted-foreground hover:text-foreground rounded-xl hover:bg-black/[0.05] dark:bg-white/[0.05] transition-all"
            >
              {link}
            </button>
          ))}
          <a
            href="/Sandhya_Lodhi_Resume.pdf?v=3"
            download="Sandhya_Lodhi_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 px-4 py-3 text-sm font-semibold rounded-xl text-white flex items-center gap-2"
            style={{ background: "linear-gradient(135deg, #7c3aed, #3b82f6)" }}
          >
            <Download size={14} /> Resume
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}

// â”€â”€ Hero â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function Hero() {
  const titles = [
    "Full Stack Developer",
    "Generative AI Enthusiast",
    "React & Next.js Expert",
    "Open Source Contributor",
  ];
  const typed = useTypingAnimation(titles);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      {/* Animated background orbs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(124,58,237,0.4) 0%, transparent 70%)" }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.28, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute bottom-1/3 right-1/4 w-[420px] h-[420px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(6,182,212,0.35) 0%, transparent 70%)" }}
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.12, 0.22, 0.12] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute top-1/2 right-1/3 w-[360px] h-[360px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(59,130,246,0.3) 0%, transparent 70%)" }}
        />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center w-full">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.14em] uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/25 mb-7"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Available for opportunities
          </motion.span>

          <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold leading-[1.08] mb-5 tracking-tight">
            Hi, I&apos;m{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg, #a78bfa 0%, #60a5fa 50%, #22d3ee 100%)",
              }}
            >
              Sandhya Lodhi
            </span>
          </h1>

          <div className="text-xl md:text-2xl font-mono mb-7 h-9 flex items-center">
            <span className="text-purple-400 mr-1.5">&gt;</span>
            <span className="text-foreground">{typed}</span>
            <span
              className="ml-0.5 text-cyan-400 font-thin"
              style={{ animation: "blink 1.1s step-end infinite" }}
            >
              |
            </span>
          </div>

          <p className="text-muted-foreground text-lg leading-relaxed mb-9 max-w-lg">
            Crafting intelligent, high-performance web applications at the intersection of
            full-stack engineering and generative AI. Passionate about building products
            that make a real difference.
          </p>

          <div className="flex flex-wrap gap-4 mb-11">
            <motion.button
              whileHover={{ scale: 1.06, boxShadow: "0 0 40px rgba(124,58,237,0.6)" }}
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-6 py-3.5 rounded-xl text-white font-semibold flex items-center gap-2 text-sm"
              style={{ background: "linear-gradient(135deg, #7c3aed, #3b82f6)" }}
            >
              View Projects <ArrowRight size={15} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-6 py-3.5 rounded-xl border border-black/12 dark:border-white/12 bg-black/[0.04] dark:bg-white/[0.04] backdrop-blur text-foreground font-semibold flex items-center gap-2 text-sm hover:bg-black/[0.08] dark:bg-white/[0.08] transition-all"
            >
              <Mail size={15} /> Contact Me
            </motion.button>
            <motion.a
              href="/Sandhya_Lodhi_Resume.pdf?v=3"
              download="Sandhya_Lodhi_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3.5 rounded-xl border border-purple-500/30 text-purple-300 font-semibold flex items-center gap-2 text-sm hover:bg-purple-500/10 transition-all"
            >
              <Download size={15} /> Resume
            </motion.a>
          </div>

          <div className="flex gap-10">
            {[
           
              ["20+", "Projects"],
              ["200+", "LeetCode"],
            ].map(([val, lab]) => (
              <div key={lab}>
                <div
                  className="text-2xl font-extrabold bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "linear-gradient(135deg, #a78bfa, #38bdf8)",
                  }}
                >
                  {val}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5 font-medium">{lab}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex justify-center"
        >
          <div className="relative">
            {/* Outer glow */}
            <motion.div
              animate={{ opacity: [0.3, 0.55, 0.3] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full blur-2xl scale-110"
              style={{
                background: "radial-gradient(circle, rgba(124,58,237,0.6) 0%, rgba(6,182,212,0.3) 60%, transparent 100%)",
              }}
            />
            {/* Rotating ring 1 */}
            <div
              className="absolute inset-0 rounded-full border border-purple-500/30 scale-[1.08]"
              style={{ animation: "spin 10s linear infinite" }}
            />
            {/* Rotating ring 2 */}
            <div
              className="absolute inset-0 rounded-full border border-cyan-500/20 scale-[1.18]"
              style={{ animation: "spin 16s linear infinite reverse" }}
            />

            {/* Image */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-black/10 dark:border-white/10 shadow-2xl">
              <img
                src="/profile.jpg"
                alt="Sandhya Lodhi â€” Full Stack Developer & AI Engineer"
                className="w-full h-full object-cover"
                style={{ objectPosition: "center 30%" }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top, rgba(124,58,237,0.3) 0%, transparent 50%)",
                }}
              />
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [-7, 7, -7] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-5 -right-6 px-3.5 py-2 rounded-2xl backdrop-blur-xl border border-black/15 dark:border-white/15 bg-black/[0.08] dark:bg-white/[0.08] text-xs font-bold text-cyan-300 shadow-lg"
            >
              âœ¦ AI Engineer
            </motion.div>
            <motion.div
              animate={{ y: [7, -7, 7] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-5 -left-6 px-3.5 py-2 rounded-2xl backdrop-blur-xl border border-black/15 dark:border-white/15 bg-black/[0.08] dark:bg-white/[0.08] text-xs font-bold text-purple-300 shadow-lg"
            >
              {"</>"} Full Stack
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.button
        animate={{ y: [0, 9, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-9 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-colors"
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
      >
        <ChevronDown size={28} />
      </motion.button>

      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}

// â”€â”€ About â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const ABOUT_CARDS = [
  {
    icon: Code2,
    title: "Full Stack Development",
    desc: "End-to-end apps with React, Next.js, Node.js, and MongoDB. Crafting seamless UX backed by performant, scalable APIs.",
    iconBg: "bg-purple-500/20 border-purple-500/30",
    iconColor: "text-purple-400",
    cardBorder: "border-purple-500/15 hover:border-purple-500/35",
    gradient: "from-purple-500/10 to-blue-500/5",
    glowColor: "rgba(124,58,237,0.12)",
  },
  {
    icon: Brain,
    title: "Generative AI",
    desc: "LangChain, Google Gemini, RAG pipelines, and Pinecone vector databases. Building the next generation of intelligent apps.",
    iconBg: "bg-cyan-500/20 border-cyan-500/30",
    iconColor: "text-cyan-400",
    cardBorder: "border-cyan-500/15 hover:border-cyan-500/35",
    gradient: "from-cyan-500/10 to-blue-500/5",
    glowColor: "rgba(6,182,212,0.12)",
  },
  {
    icon: Puzzle,
    title: "Problem Solving",
    desc: "200+ LeetCode challenges conquered. Strong DSA fundamentals with a love for elegant algorithmic thinking.",
    iconBg: "bg-blue-500/20 border-blue-500/30",
    iconColor: "text-blue-400",
    cardBorder: "border-blue-500/15 hover:border-blue-500/35",
    gradient: "from-blue-500/10 to-violet-500/5",
    glowColor: "rgba(59,130,246,0.12)",
  },
  {
    icon: TrendingUp,
    title: "Continuous Learning",
    desc: "Always exploring emerging tech â€” cloud architecture, AI research, developer tooling. Achieved a 4â˜… rating on HackerRank.",
    iconBg: "bg-violet-500/20 border-violet-500/30",
    iconColor: "text-violet-400",
    cardBorder: "border-violet-500/15 hover:border-violet-500/35",
    gradient: "from-violet-500/10 to-cyan-500/5",
    glowColor: "rgba(139,92,246,0.12)",
  },
];

function About() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="About Me"
          title="Crafting Digital Excellence"
          subtitle="A passionate full-stack developer and AI enthusiast who bridges cutting-edge LLM research with real-world, production-grade applications."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {ABOUT_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <FadeIn key={card.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -10, scale: 1.02, boxShadow: `0 24px 60px ${card.glowColor}` }}
                  transition={{ duration: 0.25 }}
                  className={`relative p-6 rounded-2xl bg-gradient-to-br ${card.gradient} border ${card.cardBorder} backdrop-blur-sm transition-all duration-300 h-full flex flex-col`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 border ${card.iconBg}`}
                  >
                    <Icon size={22} className={card.iconColor} />
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-3">{card.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">{card.desc}</p>
                </motion.div>
              </FadeIn>
            );
          })}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <FadeIn delay={0.2} direction="left" className="md:col-span-2">
            <div className="p-8 rounded-2xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.07] backdrop-blur h-full">
              <h3
                className="text-2xl font-bold mb-5 bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(135deg, #a78bfa, #38bdf8)" }}
              >
                My Journey
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                My journey in computer science began with a deep fascination for how software can
                solve real-world problems. From building simple web pages to architecting complex,
                AI-driven systems â€” the path has been relentlessly exciting.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today I specialize in creating intelligent applications that harness Large Language
                Models, vector search, and modern cloud infrastructure â€” while keeping user
                experience at the core of every architectural decision.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.3} direction="right">
            <div className="flex flex-col gap-4">
              {[
                { icon: MapPin, label: "Location", value: "Greater Noida, Uttar Pradesh, India" },
                { icon: GraduationCap, label: "Education", value: "B.Tech Computer Science" },
                { icon: Zap, label: "Status", value: "Open to Work âœ¦" },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="p-4 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.07] flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/25 flex items-center justify-center flex-shrink-0">
                    <Icon size={17} className="text-purple-400" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">{label}</div>
                    <div className="text-sm font-semibold text-foreground">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// â”€â”€ Skills â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const SKILL_CATEGORIES = [
  {
    name: "Frontend",
    barGradient: "linear-gradient(90deg, #7c3aed, #a78bfa)",
    borderClass: "border-purple-500/15",
    labelClass: "text-purple-400",
    skills: [
      { name: "HTML & CSS", level: 95 },
      { name: "JavaScript", level: 90 },
      { name: "React.js", level: 88 },
      { name: "Redux", level: 82 },
      { name: "Bootstrap", level: 80 },
    ],
  },
  {
    name: "Backend & Database",
    barGradient: "linear-gradient(90deg, #3b82f6, #60a5fa)",
    borderClass: "border-blue-500/15",
    labelClass: "text-blue-400",
    skills: [
      { name: "Node.js & Express.js", level: 85 },
      { name: "MongoDB & Mongoose", level: 82 },
      { name: "RESTful APIs", level: 88 },
      { name: "Socket.IO", level: 80 },
      { name: "Redis & Apache Kafka", level: 75 },
    ],
  },
  {
    name: "Generative AI & LLMs",
    barGradient: "linear-gradient(90deg, #06b6d4, #22d3ee)",
    borderClass: "border-cyan-500/15",
    labelClass: "text-cyan-400",
    skills: [
      { name: "LangChain", level: 82 },
      { name: "Google Gemini API", level: 85 },
      { name: "RAG & Agentic AI", level: 80 },
      { name: "Pinecone & Embeddings", level: 78 },
    ],
  },
  {
    name: "DevOps & Languages",
    barGradient: "linear-gradient(90deg, #8b5cf6, #c4b5fd)",
    borderClass: "border-violet-500/15",
    labelClass: "text-violet-400",
    skills: [
      { name: "Docker & CI/CD", level: 75 },
      { name: "C & C++", level: 78 },
      { name: "Python", level: 85 },
      { name: "Git & GitHub", level: 92 },
    ],
  },
];

const ALL_TECHS = [
  "HTML", "CSS", "JavaScript", "React.js", "Redux", "Bootstrap",
  "Node.js", "Express.js", "RESTful APIs", "Socket.IO", "MongoDB", "Mongoose",
  "Redis", "Apache Kafka", "Prompt Engineering", "RAG", "Agentic AI", "LangChain",
  "Pinecone", "Embeddings", "Context Engineering", "AI Agents", "Google Gemini API",
  "Python", "NumPy", "Pandas", "Matplotlib", "Seaborn", "Docker", "CI/CD",
  "C", "C++", "Git", "GitHub", "VS Code", "Postman", "Antigravity IDE",
  "OOPs", "DSA", "DBMS", "Operating Systems", "Computer Networks"
];

function Skills() {
  return (
    <section id="skills" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Skills"
          title="Technical Arsenal"
          subtitle="A curated toolkit refined through building production-grade applications and AI-powered systems."
        />

        <div className="grid md:grid-cols-2 gap-7 mb-10">
          {SKILL_CATEGORIES.map((cat, ci) => (
            <FadeIn key={cat.name} delay={ci * 0.1}>
              <div
                className={`p-7 rounded-2xl bg-black/[0.03] dark:bg-white/[0.03] border ${cat.borderClass} backdrop-blur h-full`}
              >
                <h3 className={`text-sm font-bold uppercase tracking-widest mb-6 ${cat.labelClass}`}>
                  {cat.name}
                </h3>
                <div className="space-y-4">
                  {cat.skills.map((skill, si) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-1.5">
                        <span className="text-sm font-medium text-foreground">{skill.name}</span>
                        <span className="text-xs text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-black/[0.06] dark:bg-white/[0.06] overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.1, delay: si * 0.06, ease: "easeOut" }}
                          className="h-full rounded-full"
                          style={{ background: cat.barGradient }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <div className="p-8 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/[0.06] dark:border-white/[0.06]">
            <p className="text-center text-xs font-semibold text-muted-foreground uppercase tracking-[0.18em] mb-6">
              All Technologies
            </p>
            <div className="flex flex-wrap gap-2.5 justify-center">
              {ALL_TECHS.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.018 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="px-3.5 py-1.5 rounded-lg bg-black/[0.05] dark:bg-white/[0.05] border border-black/[0.08] dark:border-white/[0.08] text-sm text-muted-foreground hover:text-foreground hover:border-purple-500/30 hover:bg-purple-500/[0.08] transition-all cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// â”€â”€ Projects â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const PROJECTS = [
  {
    title: "CollabSphere â€” Enterprise Collaboration Platform",
    desc: "A feature-rich, real-time collaborative workspace built for enterprise teams. Supports multi-user Kanban boards with drag-and-drop, live document editing, instant messaging with thread replies, video conferencing rooms, role-based access control, and activity dashboards â€” all in a sleek, dark-first UI powered by React, Redux, Socket.IO, and Node.js.",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=900&h=500&fit=crop&auto=format",
    tags: ["React.js", "Redux", "Socket.IO", "Node.js", "Express.js", "MongoDB", "Real-time", "WebRTC"],
    github: "https://github.com/sandhya8595",
    demo: "https://collabsphere-collaborative-workspace-and.onrender.com",
    featured: true,
    accentBorder: "hover:border-violet-500/40",
    accentGlow: "rgba(139,92,246,0.28)",
    tagClass: "bg-violet-500/10 text-violet-300 border-violet-500/20",
    btnGradient: "linear-gradient(135deg, #6d28d9, #a78bfa)",
  },
  {
    title: "AI Resume Analyzer",
    desc: "AI-powered resume evaluation platform using RAG architecture (LangChain + Pinecone + Google Gemini API) delivering ATS scoring, skill-gap analysis, and personalized recommendations. Reduced feedback generation time to under 5 seconds using vector embeddings for semantic search across 100+ resume chunks.",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=900&h=500&fit=crop&auto=format",
    tags: ["LangChain", "Pinecone", "Google Gemini API", "RAG", "Vector Embeddings", "Node.js", "React.js"],
    github: "https://github.com/sandhya8595",
    demo: "https://ai-resume-analyser-gen-ai.onrender.com",
    featured: true,
    accentBorder: "hover:border-purple-500/40",
    accentGlow: "rgba(124,58,237,0.25)",
    tagClass: "bg-purple-500/10 text-purple-300 border-purple-500/20",
    btnGradient: "linear-gradient(135deg, #7c3aed, #3b82f6)",
  },
  {
    title: "Airbnb Clone",
    desc: "Developed a full-stack property rental platform (MERN) with JWT-based authentication, location-aware search, and booking management for 100+ mock listings. Built 10+ RESTful API endpoints handling CRUD operations for users, properties, and bookings.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&h=500&fit=crop&auto=format",
    tags: ["MERN Stack", "React.js", "Node.js", "Express.js", "MongoDB", "JWT Auth", "RESTful APIs"],
    github: "https://github.com/sandhya8595",
    demo: "https://airbnb-project-2-1npu.onrender.com",
    featured: false,
    accentBorder: "hover:border-blue-500/40",
    accentGlow: "rgba(59,130,246,0.22)",
    tagClass: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    btnGradient: "linear-gradient(135deg, #2563eb, #3b82f6)",
  },
  {
    title: "RouteFlow",
    desc: "MERN Stack-based real-time bus tracking web app supporting 50+ routes, enabling commuters to view live bus locations on a map, check estimated arrival time (ETA), and find buses by source location, even between stops. Designed and integrated RESTful APIs for Driver, User, and Admin modules, reducing frontend data fetch time by 40%.",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=900&h=500&fit=crop&auto=format",
    tags: ["MERN Stack", "Socket.IO", "React.js", "Node.js", "Express.js", "MongoDB", "RESTful APIs"],
    github: "https://github.com/sandhya8595",
    demo: "#",
    featured: false,
    accentBorder: "hover:border-cyan-500/40",
    accentGlow: "rgba(6,182,212,0.22)",
    tagClass: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
    btnGradient: "linear-gradient(135deg, #0891b2, #06b6d4)",
  },
];

function Projects() {
  const collabFeatures = [
    { icon: "âš¡", label: "Real-time Sync", desc: "Instant updates via Socket.IO" },
    { icon: "ðŸ“‹", label: "Kanban Boards", desc: "Drag-and-drop task management" },
    { icon: "ðŸ’¬", label: "Live Chat", desc: "Threaded messaging & reactions" },
    { icon: "ðŸŽ¥", label: "Video Rooms", desc: "WebRTC powered conferencing" },
    { icon: "ðŸ”’", label: "RBAC Auth", desc: "Role-based access control" },
    { icon: "ðŸ“Š", label: "Analytics", desc: "Team activity dashboards" },
  ];

  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Projects"
          title="Featured Work"
          subtitle="Handpicked projects that demonstrate the full arc from idea to shipped, AI-powered product."
        />

        {/* â”€â”€ CollabSphere Spotlight â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <FadeIn delay={0} className="mb-12">
          <motion.div
            whileHover={{ boxShadow: "0 40px 120px rgba(139,92,246,0.35)" }}
            transition={{ duration: 0.4 }}
            className="relative rounded-3xl overflow-hidden border border-violet-500/25 hover:border-violet-500/50 transition-all duration-500"
          >
            {/* Background image + gradient overlay */}
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1600&h=700&fit=crop&auto=format"
                alt="CollabSphere â€” Enterprise Collaboration Platform"
                className="w-full h-full object-cover opacity-25"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(10,5,30,0.97) 0%, rgba(30,10,60,0.92) 50%, rgba(10,20,50,0.95) 100%)",
                }}
              />
              {/* Animated glow orbs */}
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl"
                style={{ background: "radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)" }}
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute bottom-0 left-0 w-72 h-72 rounded-full blur-3xl"
                style={{ background: "radial-gradient(circle, rgba(59,130,246,0.4) 0%, transparent 70%)" }}
              />
            </div>

            {/* Content */}
            <div className="relative z-10 p-10 md:p-14">
              <div className="flex flex-col lg:flex-row lg:items-center gap-10">
                {/* Left â€“ text */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="px-3 py-1 rounded-full bg-violet-500/20 border border-violet-500/35 text-[11px] font-bold text-violet-300 tracking-widest uppercase">
                      âœ¦ Spotlight Project
                    </span>
                    <span className="px-3 py-1 rounded-full bg-green-500/15 border border-green-500/25 text-[11px] font-bold text-green-400 tracking-widest uppercase flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      Live on Render
                    </span>
                  </div>

                  <h3
                    className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight bg-clip-text text-transparent"
                    style={{ backgroundImage: "linear-gradient(135deg, #c4b5fd 0%, #a78bfa 40%, #60a5fa 100%)" }}
                  >
                    CollabSphere
                  </h3>
                  <p className="text-base text-violet-200/70 font-medium mb-2 tracking-wide">
                    Enterprise Collaboration Platform
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-8 max-w-xl">
                    A production-ready, real-time collaborative workspace that brings teams together.
                    Built with <span className="text-violet-300 font-semibold">React + Redux</span> on the frontend
                    and <span className="text-blue-300 font-semibold">Node.js + Socket.IO</span> on the backend,
                    it delivers a seamless enterprise-grade experience â€” think Slack + Notion + Trello,
                    all in one dark-first, beautifully designed interface.
                  </p>

                  {/* Stats row */}
                  <div className="flex flex-wrap gap-8 mb-8">
                    {[
                      { value: "Real-time", label: "Multi-user sync" },
                      { value: "6+", label: "Core modules" },
                      { value: "RBAC", label: "Auth system" },
                      { value: "WebRTC", label: "Video calls" },
                    ].map(({ value, label }) => (
                      <div key={label}>
                        <div
                          className="text-2xl font-extrabold bg-clip-text text-transparent"
                          style={{ backgroundImage: "linear-gradient(135deg, #c4b5fd, #60a5fa)" }}
                        >
                          {value}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5 font-medium">{label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 mb-9">
                    {["React.js", "Redux", "Socket.IO", "Node.js", "Express.js", "MongoDB", "WebRTC", "Real-time"].map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg bg-violet-500/10 border border-violet-500/20 text-[12px] font-semibold text-violet-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA buttons */}
                  <div className="flex flex-wrap gap-4">
                    <motion.a
                      href="https://collabsphere-collaborative-workspace-and.onrender.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.06, boxShadow: "0 0 40px rgba(139,92,246,0.7)" }}
                      whileTap={{ scale: 0.97 }}
                      className="px-7 py-3.5 rounded-xl text-white font-bold flex items-center gap-2.5 text-sm"
                      style={{ background: "linear-gradient(135deg, #6d28d9, #7c3aed, #60a5fa)" }}
                    >
                      <ExternalLink size={15} /> Launch CollabSphere
                    </motion.a>
                    <motion.a
                      href="https://github.com/sandhya8595"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                      className="px-7 py-3.5 rounded-xl border border-violet-500/30 text-violet-300 font-bold flex items-center gap-2.5 text-sm hover:bg-violet-500/10 transition-all"
                    >
                      <Github size={15} /> View Code
                    </motion.a>
                  </div>
                </div>

                {/* Right â€“ feature grid */}
                <div className="lg:w-[380px] flex-shrink-0">
                  <div className="grid grid-cols-2 gap-3">
                    {collabFeatures.map((feat, i) => (
                      <motion.div
                        key={feat.label}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08 }}
                        whileHover={{ y: -4, scale: 1.03 }}
                        className="p-4 rounded-2xl bg-white/[0.04] border border-violet-500/15 hover:border-violet-500/35 transition-all duration-300 backdrop-blur-sm"
                      >
                        <div className="text-2xl mb-2">{feat.icon}</div>
                        <div className="text-sm font-bold text-foreground mb-0.5">{feat.label}</div>
                        <div className="text-xs text-muted-foreground">{feat.desc}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </FadeIn>

        {/* â”€â”€ Other Projects Grid â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.filter((p) => p.title !== "CollabSphere â€” Enterprise Collaboration Platform").map((proj, i) => (
            <FadeIn key={proj.title} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -12, scale: 1.02, boxShadow: `0 30px 80px ${proj.accentGlow}` }}
                transition={{ duration: 0.3 }}
                className={`group relative rounded-2xl overflow-hidden bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.08] dark:border-white/[0.08] ${proj.accentBorder} transition-all duration-300 flex flex-col h-full`}
              >
                {proj.featured && (
                  <div className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-[11px] font-bold text-purple-300 backdrop-blur">
                    âœ¦ Featured
                  </div>
                )}

                <div className="relative overflow-hidden h-48 bg-gray-950 flex-shrink-0">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(5,5,26,0.9) 0%, rgba(5,5,26,0.3) 50%, transparent 100%)",
                    }}
                  />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2">{proj.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                    {proj.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${proj.tagClass}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <motion.a
                      whileHover={{ scale: 1.04 }}
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 rounded-xl bg-black/[0.05] dark:bg-white/[0.05] border border-black/[0.09] dark:border-white/[0.09] text-sm font-semibold text-center flex items-center justify-center gap-2 hover:bg-black/[0.1] dark:bg-white/[0.1] transition-all"
                    >
                      <Github size={14} /> GitHub
                    </motion.a>
                    {proj.demo === "#" ? (
                      <span className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-center flex items-center justify-center gap-2 text-muted-foreground bg-black/[0.05] dark:bg-white/[0.05] border border-black/[0.09] dark:border-white/[0.09] opacity-60 cursor-not-allowed select-none">
                        <ExternalLink size={14} /> Coming Soon
                      </span>
                    ) : (
                      <motion.a
                        whileHover={{ scale: 1.04 }}
                        href={proj.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-center flex items-center justify-center gap-2 text-white transition-all"
                        style={{ background: proj.btnGradient }}
                      >
                        <ExternalLink size={14} /> Live Demo
                      </motion.a>
                    )}
                  </div>

                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// â”€â”€ Education â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const EDUCATION = [
  {
    degree: "B.Tech in Computer Science & Engineering (AIML)",
    institution: "KCC Institute of Technology & Management, Greater Noida",
    period: "2023 â€“ 2027",
    desc: "Specializing in Artificial Intelligence and Machine Learning. Actively building full-stack web applications and AI-powered platforms using LangChain, RAG, and Gemini API.",
    cgpa: "Current CGPA: 8.84",
  },
  {
    degree: "Senior Secondary Education (Class 12th)",
    institution: "SBMIC, Fatehpur",
    period: "2022",
    desc: "Completed Class 12th with a focus on science and mathematics.",
    cgpa: "Percentage: 87%",
  },
  {
    degree: "Secondary Education (Class 10th)",
    institution: "SBMIC, Fatehpur",
    period: "2020",
    desc: "Completed Class 10th with a strong foundation in science and mathematics.",
    cgpa: "Percentage: 85%",
  },
];

function Education() {
  return (
    <section id="education" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Education"
          title="Academic Qualifications"
          subtitle="My educational background and academic achievements."
        />

        <div className="relative max-w-3xl mx-auto">
          <div
            className="absolute left-[31px] top-4 bottom-4 w-px"
            style={{
              background: "linear-gradient(to bottom, rgba(124,58,237,0.6) 0%, rgba(6,182,212,0.3) 60%, transparent 100%)",
            }}
          />

          <div className="flex flex-col gap-8">
            {EDUCATION.map((edu, i) => (
              <FadeIn key={edu.degree} delay={i * 0.15}>
                <div className="relative flex gap-6">
                  {/* Node */}
                  <div className="relative flex-shrink-0 w-16 flex justify-center pt-1.5">
                    <div
                      className="w-4 h-4 rounded-full ring-4 ring-white dark:ring-[#05051a] flex-shrink-0"
                      style={{
                        background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
                        boxShadow: "0 0 16px rgba(124,58,237,0.5)",
                      }}
                    />
                  </div>

                  <motion.div
                    whileHover={{ x: 8, scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                    className="flex-1 p-6 rounded-2xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.07] hover:border-purple-500/25 transition-all duration-300"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="text-base font-bold text-foreground">{edu.degree}</h3>
                        <p className="text-purple-400 font-semibold text-sm mt-0.5 flex items-center gap-1.5">
                          <GraduationCap size={13} />
                          {edu.institution}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground bg-black/[0.05] dark:bg-white/[0.05] border border-black/[0.07] dark:border-white/[0.07] px-3 py-1 rounded-full flex-shrink-0">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{edu.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      <span
                        className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                      >
                        {edu.cgpa}
                      </span>
                    </div>
                  </motion.div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// â”€â”€ Achievements â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const ACHIEVEMENTS = [
  {
    emoji: "ðŸ†",
    stat: "200+",
    label: "Problems Solved",
    title: "LeetCode",
    desc: "Solved 200+ Data Structures & Algorithms problems on LeetCode, covering arrays, trees, graphs, and dynamic programming.",
    borderClass: "border-yellow-500/15 hover:border-yellow-500/35",
    statColor: "text-yellow-400",
    glowColor: "rgba(234,179,8,0.15)",
  },
  {
    emoji: "â­",
    stat: "4â˜…",
    label: "HackerRank Rating",
    title: "Problem Solving",
    desc: "Achieved a 4-star rating in Problem Solving, demonstrating strong analytical skills and proficiency in algorithms.",
    borderClass: "border-cyan-500/15 hover:border-cyan-500/35",
    statColor: "text-cyan-400",
    glowColor: "rgba(6,182,212,0.15)",
  },
  {
    emoji: "ðŸŽ¯",
    stat: "GFG",
    label: "Coding Practice",
    title: "GeeksforGeeks",
    desc: "Actively practice coding and problem-solving on GeeksforGeeks (GFG) and other competitive coding platforms.",
    borderClass: "border-purple-500/15 hover:border-purple-500/35",
    statColor: "text-purple-400",
    glowColor: "rgba(124,58,237,0.15)",
  },
  {
    emoji: "ðŸš€",
    stat: "100+",
    label: "GitHub Contributions",
    title: "Open Source",
    desc: "100+ contributions across public repositories, including AI agent templates and full-stack MERN projects.",
    borderClass: "border-blue-500/15 hover:border-blue-500/35",
    statColor: "text-blue-400",
    glowColor: "rgba(59,130,246,0.15)",
  },
];

function Achievements() {
  return (
    <section id="achievements" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Achievements"
          title="Milestones & Recognition"
          subtitle="Recognition earned through consistent dedication to craft, algorithmic thinking, and community contribution."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((ach, i) => (
            <FadeIn key={ach.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -10, scale: 1.02, boxShadow: `0 24px 60px ${ach.glowColor}` }}
                transition={{ duration: 0.25 }}
                className={`p-7 rounded-2xl bg-black/[0.03] dark:bg-white/[0.03] border ${ach.borderClass} backdrop-blur text-center transition-all duration-300 flex flex-col`}
              >
                <div className="text-4xl mb-4">{ach.emoji}</div>
                <div className={`text-4xl font-extrabold mb-1 ${ach.statColor}`}>{ach.stat}</div>
                <div className="text-xs text-muted-foreground mb-4">{ach.label}</div>
                <h3 className="text-sm font-bold text-foreground mb-2">{ach.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed flex-1">{ach.desc}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        {/* Certifications strip */}
        <FadeIn delay={0.3} className="mt-10">
          <div className="p-6 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/[0.06] dark:border-white/[0.06] flex flex-wrap gap-4 items-center justify-center">
            {[
              { icon: Award, text: "Meta Front-End Developer Certificate", color: "text-blue-400" },
              { icon: Award, text: "Google IT Automation with Python", color: "text-green-400" },
              { icon: Award, text: "AWS Cloud Practitioner Essentials", color: "text-yellow-400" },
            ].map(({ icon: Icon, text, color }) => (
              <div
                key={text}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.07]"
              >
                <Icon size={15} className={color} />
                <span className="text-sm text-muted-foreground">{text}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// â”€â”€ Contact â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    }, 1200);
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-black/[0.05] dark:bg-white/[0.05] border border-black/[0.08] dark:border-white/[0.08] text-foreground placeholder-muted-foreground focus:outline-none focus:border-purple-500/50 focus:bg-black/[0.08] dark:bg-white/[0.08] transition-all duration-200 text-sm font-medium";

  return (
    <section id="contact" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Contact"
          title="Let's Build Together"
          subtitle="Have an exciting project or just want to connect? My inbox is always open."
        />

        <div className="grid md:grid-cols-2 gap-14 max-w-5xl mx-auto">
          <FadeIn direction="left">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Get in Touch</h3>
              <p className="text-muted-foreground leading-relaxed mb-9">
                I&apos;m currently open to full-time roles, contract work, and interesting
                collaborations. Whether you have a project in mind or just want to say hi â€”
                let&apos;s talk.
              </p>

              <div className="space-y-4 mb-9">
                {[
                  { icon: Mail, label: "Email", value: "isandhya891@gmail.com" },
                  { icon: Phone, label: "Phone", value: "+918595451116" },
                  { icon: MapPin, label: "Location", value: "Greater Noida, Uttar Pradesh, India" },
                  { icon: Briefcase, label: "Availability", value: "Open to opportunities" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/25 flex items-center justify-center flex-shrink-0">
                      <Icon size={17} className="text-purple-400" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-0.5">{label}</div>
                      <div className="text-sm font-semibold text-foreground">{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-[0.18em] mb-4 font-semibold">
                  Find me on
                </p>
                <div className="flex gap-3">
                  {[
                    { icon: Github, label: "GitHub", href: "https://github.com/sandhya8595", hoverClass: "hover:border-slate-400/30 hover:text-slate-300" },
                    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/sandhya-lodhi", hoverClass: "hover:border-blue-500/40 hover:text-blue-400" },
                    { icon: Twitter, label: "Twitter", href: "#", hoverClass: "hover:border-sky-500/40 hover:text-sky-400" },
                    { icon: Terminal, label: "LeetCode", href: "https://leetcode.com/sandhya8595", hoverClass: "hover:border-yellow-500/40 hover:text-yellow-400" },
                    { icon: Mail, label: "Email", href: "mailto:isandhya891@gmail.com", hoverClass: "hover:border-red-500/40 hover:text-red-400" },
                  ].map(({ icon: Icon, label, href, hoverClass }) => (
                    <motion.a
                      key={label}
                      href={href}
                      title={label}
                      whileHover={{ scale: 1.12, y: -3 }}
                      transition={{ duration: 0.2 }}
                      className={`w-11 h-11 rounded-xl bg-black/[0.05] dark:bg-white/[0.05] border border-black/[0.08] dark:border-white/[0.08] flex items-center justify-center text-muted-foreground ${hoverClass} transition-all`}
                    >
                      <Icon size={17} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.15}>
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/[0.07] backdrop-blur space-y-5"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="John Doe"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="john@example.com"
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Subject</label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="Project collaboration, job opportunity..."
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your project or idea..."
                  className={`${inputClass} resize-none`}
                />
              </div>
              <motion.button
                type="submit"
                disabled={sending}
                whileHover={!sending ? { scale: 1.02, boxShadow: "0 0 36px rgba(124,58,237,0.45)" } : {}}
                whileTap={!sending ? { scale: 0.98 } : {}}
                className="w-full py-3.5 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-70"
                style={{ background: "linear-gradient(135deg, #7c3aed, #3b82f6)" }}
              >
                {sent ? (
                  "âœ“ Message Sent!"
                ) : sending ? (
                  "Sending..."
                ) : (
                  <>
                    <Send size={15} /> Send Message
                  </>
                )}
              </motion.button>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// â”€â”€ Footer â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-white/[0.05]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
        <button
          className="text-lg font-bold font-mono tracking-tight"
          style={{
            backgroundImage: "linear-gradient(135deg, #a78bfa, #38bdf8)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          {"<Dev />"}
        </button>

        <p className="text-sm text-muted-foreground">
          Designed & built with â™¥ by{" "}
          <span className="text-purple-400 font-semibold">Sandhya Lodhi</span>
          {" Â· "}
          {new Date().getFullYear()}
        </p>

        <div className="flex gap-4 items-center">
          {[
            { Icon: Github, href: "https://github.com/sandhya8595" },
            { Icon: Linkedin, href: "https://www.linkedin.com/in/sandhya-lodhi" },
            { Icon: Twitter, href: "#" },
            { Icon: Mail, href: "mailto:isandhya891@gmail.com" }
          ].map(({ Icon, href }, i) => (
            <motion.a
              key={i}
              href={href}
              whileHover={{ y: -2 }}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Icon size={16} />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// â”€â”€ App â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export default function App() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <div
      className="min-h-screen bg-background text-foreground transition-all duration-500 ease-in-out"
      style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      <Navbar toggleTheme={toggleTheme} theme={theme} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Achievements />
      <Contact />
      <Footer />
    </div>
  );
}

