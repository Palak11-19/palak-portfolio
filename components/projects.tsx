import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="border-b border-white/10 py-24">
      <div className="container-main">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/45">
              Selected Work
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-white md:text-5xl">
              Projects I’ve built.
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-7 text-white/55">
            A small but growing set of projects that reflect how I approach interface design, responsiveness, and clean user experience.
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="grid gap-8 border-t border-white/10 py-10 md:grid-cols-12"
            >
              <div className="md:col-span-2">
                <p className="text-2xl font-semibold text-white/35">
                  {project.number}
                </p>
              </div>

              <div className="md:col-span-6">
                <h3 className="text-2xl font-semibold text-white md:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/60">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/70"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-4 md:col-span-4 md:justify-end">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 px-5 py-3 text-sm text-white transition hover:bg-white/10"
                >
                  GitHub
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:opacity-90"
                >
                  Live Site
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}