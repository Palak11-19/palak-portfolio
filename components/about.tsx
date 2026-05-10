export default function About() {
    return (
      <section id="about" className="border-b border-white/10 py-24">
        <div className="container-main grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-sm uppercase tracking-[0.3em] text-white/45">
              About
            </p>
          </div>
  
          <div className="md:col-span-8">
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight text-white md:text-5xl">
              I’m focused on building web interfaces that are simple, modern, and useful.
            </h2>
  
            <div className="mt-8 max-w-3xl space-y-6 text-base leading-8 text-white/65">
              <p>
                I’m an MCA student with internship experience in React.js and Next.js development. My current focus is improving my frontend and full stack skills by building real projects and sharpening my design sense.
              </p>
              <p>
                I enjoy creating responsive interfaces, clean layouts, and product-style web experiences that feel professional and easy to use. I’m especially interested in opportunities where I can keep learning while contributing to meaningful web products.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }