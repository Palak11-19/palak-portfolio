export default function Contact() {
    return (
      <section id="contact" className="py-24">
        <div className="container-main grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-sm uppercase tracking-[0.3em] text-white/45">
              Contact
            </p>
          </div>
  
          <div className="md:col-span-8">
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight text-white md:text-5xl">
              Let’s build something useful together.
            </h2>
  
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/60">
              I’m currently open to internships, learning opportunities, and frontend or full stack roles where I can continue growing and building meaningful work.
            </p>
  
            <div className="mt-10 flex flex-col gap-4 text-base text-white/75">
              <a
                href="mailto:ashas43642@gmail.com"
                className="w-fit transition hover:text-white"
              >
                ashas43642@gmail.com
              </a>
              <a
                href="https://github.com/Palak11-19"
                target="_blank"
                rel="noreferrer"
                className="w-fit transition hover:text-white"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/palak-sharma-06660738a"
                target="_blank"
                rel="noreferrer"
                className="w-fit transition hover:text-white"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }