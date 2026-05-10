import { ReactNode } from "react";

type SectionWrapperProps = {
    id: string;
    children: ReactNode;
  };
  
  export default function SectionWrapper({
    id,
    children,
  }: SectionWrapperProps) {
    return (
      <section id={id} className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        {children}
      </section>
    );
  }
  
  