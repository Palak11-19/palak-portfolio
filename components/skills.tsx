import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="border-b border-white/10 py-24">
      <div className="container-main grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="text-sm uppercase tracking-[0.3em] text-white/45">
            Technical Stack
          </p>
        </div>

        <div className="md:col-span-8">
          <h2 className="text-3xl font-semibold text-white md:text-5xl">
            Tools I work with.
          </h2>

          <div className="mt-10 flex flex-wrap gap-4">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/10 px-5 py-3 text-sm text-white/75 transition hover:bg-white/10"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}