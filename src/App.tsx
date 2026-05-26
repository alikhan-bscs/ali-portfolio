import { useEffect, useState, type InputHTMLAttributes } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { experience, projects, skills } from "./data";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Enter a valid email"),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [typedText, setTypedText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);

  const words = ["React", "Node.js", "TypeScript", "MongoDB", "Vite"];

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  useEffect(() => {
    const currentWord = words[wordIndex];
    let i = 0;

    const interval = setInterval(() => {
      setTypedText(currentWord.slice(0, i + 1));
      i++;

      if (i === currentWord.length) {
        clearInterval(interval);
        setTimeout(() => {
          setWordIndex((prev) => (prev + 1) % words.length);
        }, 1200);
      }
    }, 120);

    return () => clearInterval(interval);
  }, [wordIndex]);

  const onSubmit = (data: ContactForm) => {
    console.log(data);
    alert("Message submitted successfully!");
    reset();
  };

  const themeClass = darkMode
    ? "bg-slate-950 text-white"
    : "bg-slate-50 text-slate-950";

  const navClass = darkMode
    ? "border-white/10 bg-slate-950/80"
    : "border-slate-200 bg-white/80";

  const cardClass = darkMode
    ? "border-white/10 bg-white/5"
    : "border-slate-200 bg-white";

  const mutedText = darkMode ? "text-slate-400" : "text-slate-600";

  return (
    <main className={`min-h-screen ${themeClass} transition-colors duration-500`}>
      <nav
        className={`fixed left-0 top-0 z-50 w-full border-b ${navClass} backdrop-blur-xl`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="text-xl font-bold tracking-tight">
            Ali<span className="text-cyan-400">.</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {["Projects", "Skills", "Experience", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`text-sm transition hover:text-cyan-400 ${
                  darkMode ? "text-slate-300" : "text-slate-700"
                }`}
              >
                {item}
              </a>
            ))}

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="rounded-full border border-white/10 px-3 py-2 transition hover:bg-white/10"
              aria-label="Toggle theme"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-white/10 px-3 py-2 md:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <div
            className={`border-t px-6 py-4 md:hidden ${
              darkMode
                ? "border-white/10 bg-slate-950"
                : "border-slate-200 bg-white"
            }`}
          >
            {["Projects", "Skills", "Experience", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="block py-3 transition hover:text-cyan-400"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24">
        <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute bottom-20 right-10 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
              Full-Stack Software Engineer
            </p>

            <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight md:text-6xl">
              Building clean, scalable, and premium digital products.
            </h1>

            <p className={`mt-6 max-w-xl text-lg leading-8 ${mutedText}`}>
              I create modern web applications using{" "}
              <span className="font-semibold text-cyan-400">
                {typedText}
                <span className="animate-pulse">|</span>
              </span>
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Hire Me
              </a>

              <a
                href="/cv.pdf"
                className={`rounded-full border px-6 py-3 font-semibold transition ${
                  darkMode
                    ? "border-white/10 text-white hover:bg-white/10"
                    : "border-slate-300 text-slate-950 hover:bg-slate-100"
                }`}
              >
                Download CV
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className={`rounded-3xl border ${cardClass} p-6 shadow-2xl backdrop-blur-xl`}
          >
            <div className="aspect-[4/3] rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-6">
              <div className="mb-6 flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>

              <pre className="overflow-x-auto text-sm leading-7 text-slate-300">
{`const developer = {
  name: "Ali",
  role: "Full-Stack Engineer",
  stack: ["React", "Node", "TypeScript"],
  focus: "Premium Web Apps"
};`}
              </pre>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-6 py-24">
        <SectionTitle
          title="Featured Projects"
          subtitle="Selected work built with modern technologies."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-3xl border ${cardClass} p-6 backdrop-blur-xl transition hover:-translate-y-2 hover:border-cyan-400/50`}
            >
              <div className="mb-6 aspect-video rounded-2xl bg-gradient-to-br from-cyan-400/20 to-emerald-400/10" />

              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className={`mt-3 text-sm leading-6 ${mutedText}`}>
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-4">
                <a href={project.github} className="hover:text-cyan-400">
                  GitHub
                </a>
                <a href={project.demo} className="hover:text-cyan-400">
                  Live Demo
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-7xl px-6 py-24">
        <SectionTitle
          title="Skills"
          subtitle="My technical toolkit for building production-ready apps."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className={`rounded-3xl border ${cardClass} p-6 backdrop-blur-xl`}
            >
              <h3 className="text-xl font-bold text-cyan-400">{category}</h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-xl border px-4 py-2 text-sm ${
                      darkMode
                        ? "border-white/10 text-slate-300"
                        : "border-slate-200 text-slate-700"
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-4xl px-6 py-24">
        <SectionTitle
          title="Experience Timeline"
          subtitle="Career milestones, work, and learning journey."
        />

        <div className="mt-12 border-l border-cyan-400/30 pl-6">
          {experience.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative mb-10"
            >
              <span className="absolute -left-[34px] top-1 h-4 w-4 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50" />
              <p className="text-sm font-semibold text-cyan-400">{item.year}</p>
              <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
              <p className={mutedText}>{item.company}</p>
              <p className={`mt-3 text-sm leading-6 ${mutedText}`}>
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-3xl px-6 py-24">
        <SectionTitle
          title="Contact Me"
          subtitle="Have a project or opportunity? Let’s talk."
        />

        <form
          onSubmit={handleSubmit(onSubmit)}
          className={`mt-12 rounded-3xl border ${cardClass} p-8 backdrop-blur-xl`}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <Input label="Name" error={errors.name?.message} {...register("name")} />
            <Input label="Email" error={errors.email?.message} {...register("email")} />
          </div>

          <div className="mt-5">
            <Input
              label="Subject"
              error={errors.subject?.message}
              {...register("subject")}
            />
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm text-slate-400">Message</label>
            <textarea
              {...register("message")}
              rows={5}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-cyan-400"
            />
            {errors.message && (
              <p className="mt-2 text-sm text-red-400">
                {errors.message.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Send Message
          </button>

          <div className="mt-6 flex justify-center gap-5">
            <a href="#" className="text-slate-400 hover:text-cyan-400">
              GitHub
            </a>
            <a href="#" className="text-slate-400 hover:text-cyan-400">
              LinkedIn
            </a>
          </div>
        </form>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500">
        © 2026 Ali Portfolio. Built with React, Vite, Tailwind CSS, and Framer Motion.
      </footer>
    </main>
  );
}

function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="text-center">
      <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
        Portfolio
      </p>
      <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
        {title}
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-slate-400">{subtitle}</p>
    </div>
  );
}

function Input({
  label,
  error,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm text-slate-400">{label}</label>
      <input
        {...props}
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none transition focus:border-cyan-400"
      />
      {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
    </div>
  );
}

export default App;