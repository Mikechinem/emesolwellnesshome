import { SectionWrapper } from "../sales-page/SectionWrapper";
import { painBullets } from "../../data/bullets";

export function PainAgitation() {
  return (
    <SectionWrapper className="bg-white">
      <div className="max-w-4xl">
        <p className="text-sm font-black uppercase tracking-wide text-[#B42318]">
          The real problem
        </p>

        <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
          You are not just dealing with pain. You are dealing with the fear of what your body will do next.
        </h2>

        <p className="mt-5 text-lg leading-8 text-slate-700">
          The frustrating part is not only the discomfort. It is trying tablet after tablet,
          balm after balm, massage after massage, and still feeling like your body is controlling your day.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {painBullets.map((bullet) => (
            <div key={bullet} className="rounded-2xl bg-[#F8FBF8] p-5">
              <p className="font-semibold text-slate-800">{bullet}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
