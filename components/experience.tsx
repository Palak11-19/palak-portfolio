import { experiences } from "@/lib/data";
import SectionHeading from "./section-heading";
import SectionWrapper from "./ui/section-wrapper";

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <SectionHeading
        title="Experience"
        subtitle="My internship journey and practical development experience."
      />

      <div className="relative mx-auto max-w-3xl border-l border-white/10 pl-8">
        {experiences.map((item) => (
          <div key={item.title} className="relative mb-10">
            <div className="absolute -left-[41px] top-1 h-4 w-4 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50" />
            <div className="glass rounded-2xl p-6">
              <p className="text-sm text-cyan-400">{item.duration}</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-1 text-sm text-gray-400">{item.company}</p>
              <p className="mt-4 leading-7 text-gray-300">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}