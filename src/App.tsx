import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

const roles = ["Android Developer", "UI/UX Designer", "Problem Solver"];

const skills = [
  "Kotlin",
  "Java",
  "Python",
  "C",
  "Android Studio",
  "Mobile UI",
  "Debugging",
  "Networking",
  "Cybersecurity",
  "Computer Hardware",
];

const projects = [
  {
    number: "01",
    category: "Google-supported internship",
    title: "Android Developer Internship",
    description:
      "Built responsive mobile interfaces in Android Studio using Java and Kotlin, with a focus on contemporary UI/UX patterns, debugging, and runtime stability.",
    tags: ["Android", "Java", "Kotlin", "UI/UX"],
    visual: "phone",
  },
  {
    number: "02",
    category: "Independent development",
    title: "Custom Utility App",
    description:
      "Conceptualized and wireframed a standalone utility app, then translated the high-fidelity structure into fluid Android interface components.",
    tags: ["Wireframing", "Mobile UI", "Prototyping"],
    visual: "canvas",
  },
  {
    number: "03",
    category: "Tech symposium",
    title: "Innoverse Prototype",
    description:
      "Presented technical innovation prototypes and problem-solving milestones at the CSD & CSIT departments' core competition at SRKR Engineering College.",
    tags: ["Innovation", "Presentation", "Problem Solving"],
    visual: "pulse",
  },
];

const education = [
  {
    period: "2023 — 2027",
    degree: "B.Tech in Computer Science and Information Technology",
    place: "Sagi Ramakrishnam Raju (SRKR) Engineering College",
  },
  {
    period: "2021 — 2023",
    degree: "Intermediate (Higher Secondary Education)",
    place: "Sri Chaitanya Junior College",
  },
  {
    period: "Graduated 2021",
    degree: "Secondary School Certificate",
    place: "Wonder Kids EM School",
  },
];

const certifications = [
  "Android Developer Virtual Internship — 2025",
  "Python Essentials 1 — Cisco & OpenEDG — 2024",
  "Introduction to Cybersecurity — Cisco — 2024",
  "Computer Hardware Basics — Cisco — 2024",
];

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-5-5 5 5-5 5" />
    </svg>
  );
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({
  index,
  eyebrow,
  title,
  copy,
}: {
  index: string;
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="mb-8 md:mb-10">
      <div className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-violet-300">
        <span className="text-violet-400/55">{index}</span>
        <span className="h-px w-8 bg-violet-400/40" />
        {eyebrow}
      </div>
      <h2 className="max-w-4xl text-3xl font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {copy && (
        <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">{copy}</p>
      )}
    </div>
  );
}

function ProjectVisual({ type }: { type: string }) {
  if (type === "phone") {
    return (
      <div className="relative mx-auto h-52 w-32 rounded-[2rem] border border-white/15 bg-[#090b10] p-2 shadow-[0_28px_70px_rgba(0,0,0,.45)]">
        <div className="absolute left-1/2 top-3 h-1 w-10 -translate-x-1/2 rounded-full bg-slate-700" />
        <div className="h-full rounded-[1.75rem] bg-gradient-to-b from-violet-500/30 via-slate-900 to-[#090b10] p-3 pt-9">
          <div className="h-16 rounded-2xl bg-gradient-to-br from-violet-300/35 to-fuchsia-500/20" />
          <div className="mt-4 space-y-2">
            <div className="h-2 w-20 rounded-full bg-white/30" />
            <div className="h-2 w-14 rounded-full bg-white/12" />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <div className="h-14 rounded-xl bg-white/[0.07]" />
            <div className="h-14 rounded-xl bg-white/[0.07]" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "canvas") {
    return (
      <div className="relative h-52 overflow-hidden rounded-2xl border border-white/10 bg-[#090b10] p-4">
        <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-violet-500/25 blur-3xl" />
        <div className="relative mb-4 flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-400/70" />
          <span className="h-2 w-2 rounded-full bg-amber-300/70" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
        </div>
        <div className="relative grid grid-cols-[1fr_2fr] gap-3">
          <div className="space-y-2">
            {[0, 1, 2, 3].map((item) => (
              <div key={item} className="h-8 rounded-lg bg-white/[0.06]" />
            ))}
          </div>
          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-violet-400/15 to-fuchsia-500/10 p-3">
            <div className="h-24 rounded-lg bg-white/[0.07]" />
            <div className="mt-3 h-2 w-2/3 rounded-full bg-white/20" />
            <div className="mt-2 h-2 w-1/2 rounded-full bg-white/10" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-52 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#090b10]">
      <div className="absolute h-44 w-44 rounded-full border border-violet-400/20" />
      <div className="absolute h-32 w-32 rounded-full border border-violet-400/25" />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-500 shadow-[0_0_55px_rgba(139,92,246,.42)]"
      >
        <span className="text-xl font-bold text-white">IN</span>
      </motion.div>
    </div>
  );
}

export default function App() {
  const [roleIndex, setRoleIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(
      () => setRoleIndex((current) => (current + 1) % roles.length),
      2600,
    );
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <div className="min-h-screen overflow-hidden bg-[#05030a] text-slate-300 selection:bg-violet-400 selection:text-white">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-1/2 top-[-18rem] h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-violet-600/[0.11] blur-[120px]" />
        <div className="absolute -right-40 top-[42rem] h-[32rem] w-[32rem] rounded-full bg-fuchsia-600/[0.07] blur-[120px]" />
      </div>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#05030a]/75 backdrop-blur-xl">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8"
        >
          <a href="#top" className="text-sm font-bold tracking-[0.22em] text-white">
            JP<span className="text-violet-400">.</span>
          </a>
          <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
            <a className="transition hover:text-white" href="#about">About</a>
            <a className="transition hover:text-white" href="#experience">Experience</a>
            <a className="transition hover:text-white" href="#projects">Projects</a>
            <a className="transition hover:text-white" href="#skills">Skills</a>
          </div>
          <a
            href="mailto:tejat8770@gmail.com"
            className="rounded-full border border-violet-400/20 bg-violet-400/[0.08] px-4 py-2 text-xs font-semibold text-violet-200 transition hover:border-violet-300/40 hover:bg-violet-400/[0.14]"
          >
            Let&apos;s talk
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="grid-bg relative flex min-h-[calc(100svh-4rem)] items-center px-5 pb-12 pt-24 sm:pb-16 sm:pt-28 md:px-8">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1fr_0.8fr_0.9fr] lg:gap-12">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mb-4 text-sm font-medium text-violet-300">Hello, I&apos;m</p>
              <h1 className="text-4xl font-semibold leading-[0.92] tracking-[-0.055em] text-white sm:text-5xl xl:text-6xl">
                Jaswanth
                <br />
                Pasupuleti
              </h1>
              <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">
                Computer Science student building thoughtful Android experiences
                through clean code and modern interface design.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-violet-400 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-300"
                >
                  View work
                  <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/[0.05]"
                >
                  Contact
                </a>
              </div>
              <div className="mt-5 flex items-center gap-2 text-sm lg:hidden">
                <span className="text-slate-500">Creative</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[roleIndex]}
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    aria-live="polite"
                    className="font-semibold text-violet-300"
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.div
              aria-hidden="true"
              className="relative mx-auto flex h-64 w-full max-w-[22rem] items-center justify-center sm:h-72"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
              animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.15 }}
            >
              <div className="absolute h-56 w-56 rounded-full bg-violet-500/20 blur-[75px] sm:h-64 sm:w-64" />
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="glass-card relative grid h-56 w-56 place-items-center rounded-[2.5rem] sm:h-64 sm:w-64"
              >
                <div className="absolute inset-3 rounded-[2.5rem] border border-white/[0.06]" />
                <div className="relative text-center">
                  <div className="mx-auto grid h-24 w-24 place-items-center rounded-full border border-violet-300/20 bg-gradient-to-br from-violet-400/25 to-fuchsia-500/10 sm:h-28 sm:w-28">
                    <span className="text-4xl font-semibold tracking-[-0.08em] text-white sm:text-5xl">JP</span>
                  </div>
                  <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-violet-300">
                    Android · UI/UX
                  </p>
                </div>
              </motion.div>
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-0 top-12 rounded-2xl border border-violet-300/15 bg-violet-400/10 px-4 py-3 backdrop-blur-xl"
              >
                <p className="text-xs text-violet-200">Clean UI</p>
              </motion.div>
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                className="absolute bottom-12 left-0 rounded-2xl border border-fuchsia-300/15 bg-fuchsia-400/10 px-4 py-3 backdrop-blur-xl"
              >
                <p className="text-xs text-fuchsia-100">Reliable code</p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: 24 }}
              animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="hidden lg:block lg:pl-5"
            >
              <p className="text-sm font-medium text-violet-300">Creative</p>
              <div className="mt-2 h-8 overflow-hidden text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[roleIndex]}
                    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -18 }}
                    transition={{ duration: 0.35 }}
                    className="block"
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="mt-8 space-y-4 border-l border-white/10 pl-5 text-sm text-slate-400">
                <p>Android Studio</p>
                <p>Java & Kotlin</p>
                <p>Mobile UI Design</p>
              </div>
              <a
                href="#about"
                className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-violet-300 transition hover:text-violet-200"
              >
                Explore profile
                <ArrowIcon className="h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </section>

        <section id="about" className="px-5 py-16 sm:py-20 md:px-8 md:py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <SectionTitle
                index="01"
                eyebrow="About"
                title="Engineering mobile experiences with clarity."
                copy="A focused Computer Science and Information Technology student with hands-on Android development experience and a strong foundation in problem-solving."
              />
            </Reveal>
            <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
              <Reveal>
                <div className="glass-card h-full rounded-[2rem] p-5 sm:p-7">
                  <p className="text-xl leading-8 text-slate-300 sm:text-2xl sm:leading-9">
                    I enjoy turning practical ideas into responsive mobile interfaces.
                    My work combines Android engineering, visual hierarchy, and systematic
                    debugging to create products that are easy to use and reliable to run.
                  </p>
                  <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/[0.07] pt-7 sm:grid-cols-4">
                    {[
                      ["2025", "Android internship"],
                      ["4+", "Core languages"],
                      ["4", "Certifications"],
                      ["3", "Core soft skills"],
                    ].map(([value, label]) => (
                      <div key={label}>
                        <p className="text-2xl font-semibold text-white">{value}</p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.12}>
                <div className="glass-card h-full rounded-[2rem] p-5 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
                    Currently
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold text-white">
                    Building mobile skills and growing as an engineer.
                  </h3>
                  <div className="mt-6 space-y-4 text-sm leading-6 text-slate-400">
                    <p>Studying B.Tech in CS & IT at SRKR Engineering College.</p>
                    <p>Exploring modern Android development and user-centered interface design.</p>
                    <p>Open to internships, collaborations, and practical engineering opportunities.</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="experience" className="px-5 py-16 sm:py-20 md:px-8 md:py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <SectionTitle
                index="02"
                eyebrow="Experience"
                title="Hands-on work, grounded in real development."
              />
            </Reveal>
            <div className="grid gap-5 lg:grid-cols-2">
              <Reveal>
                <article className="glass-card h-full rounded-[2rem] p-5 sm:p-7">
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
                        2025 · Internship
                      </p>
                      <h3 className="mt-4 text-2xl font-semibold text-white">
                        Android Developer Intern
                      </h3>
                      <p className="mt-2 text-sm text-slate-500">Google-supported Virtual Internship</p>
                    </div>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-violet-300/15 bg-violet-400/[0.08] text-sm font-semibold text-violet-200">
                      01
                    </span>
                  </div>
                  <ul className="mt-7 space-y-4 text-sm leading-6 text-slate-400">
                    <li>Built mobile application interfaces in Android Studio using Java and Kotlin.</li>
                    <li>Designed responsive layouts aligned with contemporary UI/UX standards.</li>
                    <li>Applied structured debugging and error handling to improve runtime behavior.</li>
                  </ul>
                </article>
              </Reveal>
              <Reveal delay={0.12}>
                <article className="glass-card h-full rounded-[2rem] p-5 sm:p-7">
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
                        2025 · Independent
                      </p>
                      <h3 className="mt-4 text-2xl font-semibold text-white">
                        UI/UX Mobile Design
                      </h3>
                      <p className="mt-2 text-sm text-slate-500">Custom standalone utility app</p>
                    </div>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-violet-300/15 bg-violet-400/[0.08] text-sm font-semibold text-violet-200">
                      02
                    </span>
                  </div>
                  <ul className="mt-7 space-y-4 text-sm leading-6 text-slate-400">
                    <li>Conceptualized and wireframed the visual layout for a utility application.</li>
                    <li>Converted high-fidelity structural prototypes into fluid Android components.</li>
                    <li>Focused on clear hierarchy, usability, and consistent visual patterns.</li>
                  </ul>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="projects" className="px-5 py-16 sm:py-20 md:px-8 md:py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <SectionTitle
                index="03"
                eyebrow="Selected work"
                title="Projects and milestones shaped by practice."
                copy="A concise view of development work, interface design, and technical innovation from my current journey."
              />
            </Reveal>
            <div className="grid gap-5 lg:grid-cols-2">
              {projects.map((project, index) => (
                <Reveal
                  key={project.title}
                  delay={index * 0.1}
                  className={index === 0 ? "lg:col-span-2" : ""}
                >
                  <motion.article
                    whileHover={reduceMotion ? undefined : { y: -6 }}
                    transition={{ duration: 0.35 }}
                    className="glass-card group h-full overflow-hidden rounded-[2rem] p-5 sm:p-7"
                  >
                    <div className={`grid h-full gap-7 ${index === 0 ? "lg:grid-cols-[1fr_0.85fr]" : ""}`}>
                      <div className="flex h-full flex-col">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
                            {project.category}
                          </p>
                          <span className="text-xs text-slate-600">{project.number}</span>
                        </div>
                        <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                          {project.title}
                        </h3>
                        <p className="mt-4 max-w-xl text-sm leading-6 text-slate-400">
                          {project.description}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/[0.08] bg-white/[0.035] px-3 py-1 text-xs text-slate-400"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <motion.div
                        whileHover={reduceMotion ? undefined : { scale: 1.025 }}
                        transition={{ duration: 0.45 }}
                      >
                        <ProjectVisual type={project.visual} />
                      </motion.div>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="px-5 py-16 sm:py-20 md:px-8 md:py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <SectionTitle
                index="04"
                eyebrow="Toolkit"
                title="A practical stack for building and improving."
                copy="Technical fundamentals and mobile development skills developed through coursework, certifications, internships, and independent practice."
              />
            </Reveal>
            <div className="grid gap-5 lg:grid-cols-[1fr_0.7fr]">
              <Reveal>
                <div className="glass-card rounded-[2rem] p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
                    Technologies
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {skills.map((skill, index) => (
                      <motion.div
                        key={skill}
                        initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
                        whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.04 }}
                        whileHover={reduceMotion ? undefined : { scale: 1.035 }}
                        className="rounded-xl border border-white/[0.07] bg-white/[0.035] px-3 py-4 text-center text-sm text-slate-300"
                      >
                        {skill}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.12}>
                <div className="glass-card h-full rounded-[2rem] p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
                    Soft skills
                  </p>
                  <div className="mt-6 space-y-3">
                    {["Communication", "Teamwork", "Problem-Solving", "Time Management", "Debugging"].map(
                      (skill) => (
                        <div
                          key={skill}
                          className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.035] px-4 py-3"
                        >
                          <span className="text-sm text-slate-300">{skill}</span>
                          <span className="h-1.5 w-1.5 rounded-full bg-violet-300" />
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:py-20 md:px-8 md:py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <SectionTitle
                index="05"
                eyebrow="Education & credentials"
                title="Learning continuously, building steadily."
              />
            </Reveal>
            <div className="grid gap-5 lg:grid-cols-[1fr_0.85fr]">
              <Reveal>
                <div className="glass-card rounded-[2rem] p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
                    Education
                  </p>
                  <div className="mt-7 divide-y divide-white/[0.07]">
                    {education.map((item) => (
                      <div key={item.degree} className="grid gap-2 py-5 first:pt-0 last:pb-0 sm:grid-cols-[8rem_1fr]">
                        <p className="text-xs text-slate-500">{item.period}</p>
                        <div>
                          <h3 className="text-base font-semibold text-white">{item.degree}</h3>
                          <p className="mt-1 text-sm leading-6 text-slate-400">{item.place}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.12}>
                <div className="glass-card h-full rounded-[2rem] p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
                    Certifications
                  </p>
                  <div className="mt-7 space-y-3">
                    {certifications.map((certification) => (
                      <div
                        key={certification}
                        className="rounded-xl border border-white/[0.07] bg-white/[0.035] px-4 py-4 text-sm leading-6 text-slate-300"
                      >
                        {certification}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="contact" className="px-5 pb-8 pt-16 sm:pt-20 md:px-8 md:pb-12 md:pt-24">
          <Reveal>
            <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-violet-300/10 bg-gradient-to-br from-violet-400/[0.12] via-white/[0.035] to-fuchsia-500/[0.07] p-5 sm:p-8 md:p-10">
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-400/15 blur-[90px]" />
              <div className="relative grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
                <div>
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-violet-300">
                    Start a conversation
                  </p>
                  <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
                    Have an idea? Let&apos;s build it thoughtfully.
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-7 text-slate-400">
                    I&apos;m currently exploring internship opportunities and practical mobile
                    projects. Tell me what you&apos;re working on.
                  </p>
                </div>
                <div className="flex flex-col items-start gap-3">
                  <a
                    href="mailto:tejat8770@gmail.com"
                    className="group inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-violet-200"
                  >
                    tejat8770@gmail.com
                    <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                  </a>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="https://github.com/jaswanth743"
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-300 transition hover:border-violet-300/30 hover:text-violet-200"
                    >
                      GitHub
                    </a>
                    <a
                      href="https://www.linkedin.com/in/jaswanth-ramana-teja-pasupuleti-72aa172b9/"
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-300 transition hover:border-violet-300/30 hover:text-violet-200"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
              <div className="relative mt-12 flex flex-col gap-3 border-t border-white/[0.08] pt-6 text-sm text-slate-500 sm:flex-row sm:justify-between">
                <p>Bhimavaram, Andhra Pradesh · +91 6303148424</p>
                <p>Open to internships & collaborations</p>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="px-5 py-8 text-center text-xs text-slate-600">
        © {new Date().getFullYear()} Jaswanth Ramana Teja Pasupuleti
      </footer>
    </div>
  );
}
