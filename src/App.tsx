import { useState } from 'react'

const skills = [
  {
    name: 'Programming',
    items: ['C++', 'Python', 'SQL', 'JavaScript', 'TypeScript'],
    color: 'bg-[#FF4D8D]',
    size: 'lg:col-span-5',
  },
  {
    name: 'Problem Solving',
    description: '166 problems solved across LeetCode and GeeksforGeeks',
    items: ['Arrays', 'Binary Search', 'Trees', 'BST', 'Recursion'],
    color: 'bg-[#FFD21F]',
    size: 'lg:col-span-7',
  },
  {
    name: 'AI / ML',
    items: ['LLMs', 'RAG', 'LangChain', 'LangGraph', 'Gemini', 'Hugging Face', 'ChromaDB', 'FAISS', 'Agent Orchestration'],
    color: 'bg-[#4D7CFF] text-white',
    size: 'lg:col-span-7',
  },
  {
    name: 'Web / Database',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL', 'PostgreSQL', 'Supabase'],
    color: 'bg-[#B6FF2E]',
    size: 'lg:col-span-5',
  },
  {
    name: 'Tools',
    items: ['Git', 'GitHub', 'Linux', 'VS Code'],
    color: 'bg-[#A259FF] text-white',
    size: 'sm:col-span-2 lg:col-span-12',
  },
]

const projects = [
  {
    number: '01',
    name: 'MSME Blockchain Supply Chain Traceability Platform',
    type: 'CONTRIBUTOR',
    description:
      'Contributed to a supply-chain traceability platform across frontend functionality, database integration, schema and migrations, authentication, and server-side functionality.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
    repository: 'github.com/msme-supply-chain-blockchain-platform',
    color: 'bg-[#FF4D8D]',
  },
  {
    number: '02',
    name: 'CivicFork',
    type: 'CIVIC TECH',
    description:
      'A municipality-focused decision-support platform that helps urban planners evaluate development choices before committing public capital. It combines explainable simulation, infrastructure-gap analysis, counterfactual comparison, and Gemini-powered reports.',
    stack: ['FastAPI', 'React', 'Vite', 'Tailwind CSS', 'Leaflet', 'Python', 'Gemini'],
    repository: 'github.com/Nakul772006/civicfork',
    live: 'https://civicfork.vercel.app',
    color: 'bg-[#B6FF2E]',
  },
  {
    number: '03',
    name: 'ReviewInsight — Smart Customer Review Analyzer',
    type: 'PERSONAL PROJECT',
    description:
      'Built a review-analysis dashboard supporting CSV uploads, sentiment analysis, keyword extraction, and visualizations to identify recurring negative complaints and customer feedback patterns.',
    stack: ['Python', 'React', 'Tailwind CSS', 'TextBlob'],
    repository: 'github.com/Nakul772006/ai-review2',
    color: 'bg-[#4D7CFF] text-white',
  },
]

const certifications = [
  {
    title: 'Algorithm Design: Mastering Computational Problem Solving',
    issuer: 'BITS Pilani',
    link: 'coursera.org/account/accomplishments/verify/ZYAY8DJX3ADO',
    accent: '#FF4D8D',
  },
  {
    title: 'Data Structures in C',
    issuer: 'University of Michigan',
    link: 'coursera.org/account/accomplishments/verify/N4LGS21WYGOT',
    accent: '#FFD21F',
  },
  {
    title: 'Fundamentals of Network Communication',
    issuer: 'University of Colorado System',
    link: 'coursera.org/account/accomplishments/verify/0KWIQGB2TPHB',
    accent: '#B6FF2E',
  },
  {
    title: 'Hardware and Operating System Foundations I',
    issuer: 'Illinois Tech',
    link: 'coursera.org/account/accomplishments/verify/L3P6VWJY8RJL',
    accent: '#4D7CFF',
  },
  {
    title: 'Introduction to Software Engineering',
    issuer: 'IBM',
    link: 'coursera.org/account/accomplishments/verify/YPGLX5L94PQL',
    accent: '#A259FF',
  },
]

const navItems = ['About', 'Skills', 'Experience', 'Projects', 'Certifications']

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function ExternalLinkIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M14 5h5v5M19 5l-8 8" />
      <path d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  )
}

function Spark({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 80 80" className={className} fill="none">
      <path d="M40 3c1 25 12 36 37 37-25 1-36 12-37 37C39 52 28 41 3 40 28 39 39 28 40 3Z" fill="currentColor" stroke="black" strokeWidth="2" />
    </svg>
  )
}

function SectionTitle({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return (
    <div className="mb-10 md:mb-14">
      <p className="mb-3 font-mono text-xs font-bold tracking-[0.22em] uppercase">{eyebrow}</p>
      <h2 className="max-w-4xl text-5xl leading-[0.88] font-black tracking-[-0.055em] uppercase sm:text-6xl md:text-8xl">
        {children}
      </h2>
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen overflow-hidden bg-[#FFF6E9] text-black">
      <header className="sticky top-0 z-50 border-b-2 border-black bg-[#FFF6E9]/95 backdrop-blur">
        <nav className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-5 md:px-8 lg:px-12" aria-label="Main navigation">
          <a href="#top" className="text-xl font-black tracking-[-0.04em]">
            NAKUL<span className="text-[#FF4D8D]">.</span>
          </a>
          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link text-sm font-bold">
                {item}
              </a>
            ))}
          </div>
          <a href="#contact" className="sticker-button hidden bg-[#B6FF2E] px-5 py-2.5 text-sm font-black md:flex">
            LET&apos;S TALK <ArrowIcon />
          </a>
          <button
            type="button"
            className="sticker-button flex h-11 w-11 items-center justify-center bg-[#FFD21F] lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="flex w-5 flex-col gap-1.5">
              <span className={`h-0.5 w-full bg-black transition ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`h-0.5 w-full bg-black transition ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-full bg-black transition ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
            </span>
          </button>
        </nav>
        {menuOpen && (
          <div id="mobile-menu" className="border-t-2 border-black bg-[#FFD21F] px-5 py-5 lg:hidden">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block border-b border-black/20 py-3 text-xl font-black uppercase"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <a href="#contact" className="mt-4 flex items-center gap-2 font-black" onClick={() => setMenuOpen(false)}>
              LET&apos;S TALK <ArrowIcon />
            </a>
          </div>
        )}
      </header>

      <main id="top">
        <section className="relative mx-auto max-w-[1400px] px-5 pt-12 pb-16 md:px-8 md:pt-20 md:pb-24 lg:px-12 lg:pt-24">
          <div className="relative">
            <p className="mb-5 font-mono text-xs font-bold tracking-[0.2em] uppercase md:text-sm">Hello, world — I&apos;m</p>
            <h1 className="hero-name relative z-0 inline-block text-[18vw] leading-[0.85] font-black tracking-[-0.075em] whitespace-nowrap uppercase sm:text-[15vw] lg:text-[120px]">
              <span className="relative z-10">Nakul G S</span>
            </h1>
            <Spark className="absolute -top-8 right-[1%] hidden w-20 rotate-12 text-[#FF4D8D] md:block lg:w-24" />
          </div>

          <p className="mt-9 max-w-5xl text-xl leading-tight font-black tracking-[-0.025em] md:mt-12 md:text-3xl">
            B.E. Computer Science <span className="text-[#FF4D8D]">|</span> P.E.S. College of Engineering, Mandya <span className="text-[#FF4D8D]">|</span> CGPA 9.04/10
          </p>
          <p className="mt-5 max-w-4xl text-base leading-relaxed font-medium md:text-xl">
            166 problems solved across LeetCode and GeeksforGeeks. Building with LLMs, RAG, and full-stack web.
          </p>

          <div className="mt-9 flex flex-wrap gap-4 md:mt-11">
            <span className="hero-badge -rotate-1 bg-[#FF4D8D]">OPEN TO INTERNSHIPS</span>
            <span className="hero-badge rotate-1 bg-[#B6FF2E]">CLASS XII 97.33% (584/600)</span>
            <span className="hero-badge -rotate-1 bg-[#4D7CFF] text-white">AGENTIC AI 4/4 EXPERT</span>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#projects" className="sticker-button bg-black px-6 py-3.5 font-black text-white">
              VIEW PROJECTS <ArrowIcon />
            </a>
            <a
              href="https://github.com/Nakul772006"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Nakul's GitHub"
              className="sticker-button bg-white px-6 py-3.5 font-black"
            >
              GITHUB <ArrowIcon />
            </a>
          </div>
        </section>

        <div className="ticker border-y-2 border-black bg-black py-3.5 text-white">
          <div className="ticker-track font-mono text-sm font-black tracking-[0.14em] whitespace-nowrap uppercase">
            NAKUL G S • DSA • C++ • PYTHON • LLMs • RAG • NEXT.JS • NAKUL G S • DSA • C++ • PYTHON • LLMs • RAG • NEXT.JS •
          </div>
        </div>

        <section id="about" className="scroll-mt-24 px-5 py-20 md:px-8 md:py-28 lg:px-12">
          <div className="mx-auto max-w-[1400px]">
            <SectionTitle eyebrow="01 / ABOUT ME">Not your average CS student.</SectionTitle>
            <div className="grid gap-6 lg:grid-cols-[1.35fr_.65fr]">
              <div className="sticker-card bg-white p-7 md:p-10">
                <p className="max-w-4xl text-2xl leading-tight font-bold tracking-[-0.03em] md:text-4xl">
                  I&apos;m a Computer Science student at <span className="marker-pink">P.E.S. College of Engineering, Mandya</span> who likes making complicated ideas feel simple, useful, and fun.
                </p>
                <p className="mt-7 max-w-3xl text-base leading-relaxed font-medium md:text-lg">
                  Currently exploring data structures, modern web development, and agentic AI. I learn by building, break things with intention, and come back smarter every time.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-5 lg:grid-cols-1">
                <div className="sticker-card flex flex-col justify-between bg-[#FFD21F] p-6">
                  <span className="font-mono text-xs font-bold uppercase">Academic score</span>
                  <strong className="mt-8 text-5xl font-black tracking-[-0.06em] md:text-6xl">9.04</strong>
                  <span className="font-bold">CGPA / 10</span>
                </div>
                <div className="sticker-card flex flex-col justify-between bg-[#B6FF2E] p-6">
                  <span className="font-mono text-xs font-bold uppercase">The journey</span>
                  <strong className="mt-8 text-4xl font-black tracking-[-0.05em] md:text-5xl">2024—28</strong>
                  <span className="font-bold">B.E. Computer Science</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="scroll-mt-24 border-y-2 border-black bg-[#FFD21F] px-5 py-20 md:px-8 md:py-28 lg:px-12">
          <div className="mx-auto max-w-[1400px]">
            <SectionTitle eyebrow="02 / MY TOOLKIT">Skills that pay the bills. Eventually.</SectionTitle>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:gap-7">
              {skills.map((skill, index) => (
                <article
                  key={skill.name}
                  className={`skill-card sticker-card border-[3px] ${skill.color} ${skill.size} p-7 md:p-9`}
                  style={{ rotate: `${index % 2 === 0 ? -1 : 1}deg` }}
                >
                  <div className="flex items-start justify-between gap-5">
                    <h3 className="text-3xl font-black tracking-[-0.045em] uppercase md:text-4xl">{skill.name}</h3>
                    <span className="font-mono text-xs font-bold">0{index + 1}</span>
                  </div>
                  {'description' in skill && skill.description && (
                    <p className="mt-6 max-w-xl text-base leading-snug font-bold md:text-lg">{skill.description}</p>
                  )}
                  <div className="mt-8 flex flex-wrap gap-2.5">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="border-2 border-black bg-[#FFF6E9] px-3 py-1.5 font-mono text-[11px] font-bold text-black shadow-[3px_3px_0_#000] uppercase"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="scroll-mt-24 px-5 py-20 md:px-8 md:py-28 lg:px-12">
          <div className="mx-auto max-w-[1400px]">
            <SectionTitle eyebrow="03 / EXPERIENCE">Learning loud. Building louder.</SectionTitle>
            <article className="sticker-card -rotate-[0.35deg] border-[3px] bg-[#FFD21F] p-6 md:p-10 lg:p-12">
              <div className="grid gap-9 lg:grid-cols-[.75fr_1.25fr] lg:gap-14">
                <div>
                  <div className="flex flex-wrap gap-3">
                    <span className="border-2 border-black bg-[#FF4D8D] px-3 py-1.5 font-mono text-[11px] font-bold shadow-[3px_3px_0_#000] uppercase">
                      Sep 2026
                    </span>
                    <span className="border-2 border-black bg-white px-3 py-1.5 font-mono text-[11px] font-bold shadow-[3px_3px_0_#000] uppercase">
                      6 weeks
                    </span>
                  </div>
                  <h3 className="mt-8 text-4xl leading-[0.95] font-black tracking-[-0.055em] uppercase md:text-5xl lg:text-6xl">
                    Agentic AI Intern
                  </h3>
                  <p className="mt-4 text-xl leading-tight font-black md:text-2xl">XPro Agentic AI Programme</p>
                  <p className="mt-5 max-w-xl text-base leading-relaxed font-semibold">
                    Federation University Australia, in collaboration with Employability.life
                  </p>
                </div>

                <div className="border-t-2 border-black pt-7 lg:border-t-0 lg:border-l-2 lg:pt-0 lg:pl-12">
                  <ul className="space-y-5">
                    {[
                      'Worked with LLMs and RAG pipelines for contextual AI workflows.',
                      'Explored agent development with LangChain, LangGraph, and Gemini.',
                      'Worked with ChromaDB, FAISS, and Hugging Face for vector retrieval.',
                      'Achieved 4/4 (Expert) in technical assessment covering Agent Foundations, RAG & Persistent Memory Systems, Agent Orchestration & Production Deployment.',
                    ].map((item) => (
                      <li key={item} className="flex gap-4 text-base leading-relaxed font-bold md:text-lg">
                        <span className="mt-2 h-3 w-3 shrink-0 border-2 border-black bg-[#A259FF] shadow-[2px_2px_0_#000]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="https://verify.employability.life/verify?data=U2FsdGVkX1%2FeY%2F6n13RSQmXuYuPL8Zy7cLdFCRR9WIwMyGMO3hL8qg99Tt7CFkivstht5aNdvQn1qxbkdBoPWwfRhUO800d7NLJNpor0%2F80%3D"
                    target="_blank"
                    rel="noreferrer"
                    className="sticker-button mt-9 inline-flex rotate-1 items-center gap-3 bg-[#B6FF2E] px-4 py-3 font-mono text-[10px] leading-relaxed font-bold uppercase md:text-xs"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-black bg-white" aria-hidden="true">
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="m3 8 3 3 7-7" />
                      </svg>
                    </span>
                    Verified certificate and work readiness profile
                    <span className="shrink-0"><ExternalLinkIcon /></span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section id="projects" className="scroll-mt-24 border-y-2 border-black bg-[#FFF6E9] px-5 py-20 text-black md:px-8 md:py-28 lg:px-12">
          <div className="mx-auto max-w-[1400px]">
            <SectionTitle eyebrow="04 / SELECTED WORK">Things I&apos;ve brought to life.</SectionTitle>
            <div className="grid items-stretch gap-8 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.name}
                  className={`project-card flex h-full min-h-[620px] flex-col border-2 border-black shadow-[8px_8px_0_#000] ${project.color}`}
                >
                  <div className="flex items-start justify-between gap-5 border-b-2 border-black p-6">
                    <span className="text-6xl leading-none font-black tracking-[-0.08em]">{project.number}</span>
                    <span className="border-2 border-black bg-white px-3 py-1 font-mono text-[10px] font-bold text-black shadow-[3px_3px_0_#000]">{project.type}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <h3 className="text-3xl leading-[1.02] font-black tracking-[-0.045em] uppercase">{project.name}</h3>
                    <p className="mt-5 text-base leading-relaxed font-semibold">{project.description}</p>
                    <div className="mt-auto flex flex-wrap gap-2 pt-8">
                      {project.stack.map((item) => (
                        <span key={item} className="rounded-full border-2 border-black bg-white px-3 py-1 font-mono text-[10px] font-bold text-black uppercase">{item}</span>
                      ))}
                    </div>
                    <div className={`mt-7 grid gap-3 border-t-2 border-black pt-5 ${'live' in project && project.live ? 'grid-cols-2' : 'grid-cols-1'}`}>
                      {'live' in project && project.live ? (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="sticker-button justify-between bg-[#FFD21F] px-4 py-3 text-xs font-black text-black uppercase"
                        >
                          Live <ExternalLinkIcon />
                        </a>
                      ) : null}
                      <a
                        href={`https://${project.repository}`}
                        target="_blank"
                        rel="noreferrer"
                        className="sticker-button justify-between bg-black px-4 py-3 text-xs font-black text-white uppercase"
                      >
                        GitHub <ExternalLinkIcon />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="certifications" className="scroll-mt-24 px-5 py-20 md:px-8 md:py-28 lg:px-12">
          <div className="mx-auto max-w-[1400px]">
            <SectionTitle eyebrow="05 / VERIFIED LEARNING">Certifications</SectionTitle>
            <div className="space-y-5">
              {certifications.map((certificate, index) => (
                <a
                  key={certificate.link}
                  href={`https://${certificate.link}`}
                  target="_blank"
                  rel="noreferrer"
                  className="certification-row group grid gap-5 border-2 border-l-[10px] border-black bg-white p-5 shadow-[6px_6px_0_#000] transition sm:grid-cols-[auto_1fr_auto] sm:items-center md:p-6"
                  style={{ borderLeftColor: certificate.accent }}
                >
                  <span className="font-mono text-xs font-bold">0{index + 1}</span>
                  <span>
                    <strong className="block text-xl leading-tight font-black tracking-[-0.025em] md:text-2xl">{certificate.title}</strong>
                    <span className="mt-2 block font-mono text-[11px] font-bold uppercase md:text-xs">{certificate.issuer}</span>
                  </span>
                  <span
                    className="flex h-11 w-11 items-center justify-center border-2 border-black shadow-[3px_3px_0_#000] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ backgroundColor: certificate.accent }}
                    aria-label="View certificate"
                  >
                    <ExternalLinkIcon />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t-2 border-black bg-[#FFF6E9] px-5 pt-20 md:px-8 md:pt-28 lg:px-12">
          <div className="mx-auto max-w-[1400px]">
            <p className="font-mono text-xs font-bold tracking-[0.22em] uppercase">06 / GET IN TOUCH</p>
            <div className="mt-6">
              <h2 className="text-6xl leading-[0.86] font-black tracking-[-0.065em] text-black uppercase sm:text-7xl md:text-[80px]">
                Let&apos;s Connect
              </h2>
              <p className="mt-6 max-w-2xl text-lg font-semibold md:text-xl">
                Open to internships, projects, and collaborations.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  label: 'LinkedIn',
                  value: 'linkedin.com/in/nakul-g-s-b55032333',
                  href: 'https://linkedin.com/in/nakul-g-s-b55032333',
                  color: 'bg-[#4D7CFF]',
                  text: 'text-white',
                },
                {
                  label: 'GitHub',
                  value: 'github.com/Nakul772006',
                  href: 'https://github.com/Nakul772006',
                  color: 'bg-black',
                  text: 'text-white',
                },
                {
                  label: 'LeetCode',
                  value: 'leetcode.com/u/4PS24CS119',
                  href: 'https://leetcode.com/u/4PS24CS119',
                  color: 'bg-[#FFD21F]',
                  text: 'text-black',
                },
                {
                  label: 'GeeksforGeeks',
                  value: 'nakulgspyfq',
                  href: 'https://www.geeksforgeeks.org/user/nakulgspyfq',
                  color: 'bg-[#B6FF2E]',
                  text: 'text-black',
                },
                {
                  label: 'Email',
                  value: 'nakulgs772006@gmail.com',
                  href: 'mailto:nakulgs772006@gmail.com',
                  color: 'bg-[#FF4D8D]',
                  text: 'text-black',
                },
              ].map((contact) => (
                <a
                  key={contact.label}
                  href={contact.href}
                  target={contact.href.startsWith('http') ? '_blank' : undefined}
                  rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}
                  className={`sticker-button min-w-0 justify-between p-5 ${contact.color} ${contact.text}`}
                >
                  <span className="min-w-0">
                    <strong className="block text-xl font-black uppercase">{contact.label}</strong>
                    <span className="mt-1 block overflow-hidden font-mono text-[10px] font-bold text-ellipsis whitespace-nowrap opacity-80">
                      {contact.value}
                    </span>
                  </span>
                  <span className="shrink-0"><ExternalLinkIcon /></span>
                </a>
              ))}
            </div>

            <footer className="mt-20 border-t-2 border-black py-7 text-center font-mono text-[11px] font-bold uppercase md:mt-28">
              Built by Nakul G S - nakulgs.dev
            </footer>
          </div>
        </section>
      </main>
    </div>
  )
}
