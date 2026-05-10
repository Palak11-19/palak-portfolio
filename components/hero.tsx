import { stats } from "@/lib/data";

export default function Hero() {
  return (
    <section id="home" className="border-b border-white/10">
      <div className="container-main flex min-h-[92vh] flex-col justify-center py-24">
        <p className="mb-6 text-sm uppercase tracking-[0.3em] text-white/50">
          Frontend / Full Stack Developer
        </p>

        <h1 className="max-w-5xl text-5xl font-semibold leading-tight tracking-tight text-white md:text-7xl">
          I build clean, responsive web experiences with a strong focus on modern UI and practical products.
        </h1>

        <p className="mt-8 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
          I’m Palak Sharma, an MCA student with hands-on experience in React.js and Next.js development. I enjoy creating websites that feel smooth, useful, and visually polished.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:opacity-90"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
          >
            Contact Me
          </a>
          <a
            href="https://github.com/Palak11-19"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
          >
            GitHub
          </a>
        </div>

        <div className="mt-20 grid gap-6 border-t border-white/10 pt-10 md:grid-cols-3">
          {stats.map((item) => (
            <div key={item.label}>
              <h3 className="text-3xl font-semibold text-white md:text-4xl">
                {item.value}
              </h3>
              <p className="mt-2 text-sm text-white/55">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}