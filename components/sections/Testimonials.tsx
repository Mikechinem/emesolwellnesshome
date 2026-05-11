import { SectionWrapper } from "../sales-page/SectionWrapper";
import { testimonials } from "../../data/testimonials";

export function Testimonials() {
  return (
    <SectionWrapper className="bg-white">
      <div className="text-center">
        <p className="text-sm font-black uppercase tracking-wide text-[#1F8A4C]">
          Customer stories
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
          What buyers are saying
        </h2>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {testimonials.map((item) => (
          <article key={item.name} className="rounded-3xl bg-[#F8FBF8] p-6">
            <p className="text-slate-700">“{item.text}”</p>
            <p className="mt-5 font-black">{item.name}</p>
            <p className="text-sm text-slate-500">{item.location}</p>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
