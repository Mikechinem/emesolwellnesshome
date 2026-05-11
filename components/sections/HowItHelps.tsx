import { SectionWrapper } from "../sales-page/SectionWrapper";
import { benefitBullets } from "../../data/bullets";

export function HowItHelps() {
  return (
    <SectionWrapper className="bg-white">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-black uppercase tracking-wide text-[#1F8A4C]">
            The simple solution
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
            A reusable home-use wellness blower for soothing body comfort
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-700">
            Instead of waiting until discomfort ruins your day, the Terahertz Blower gives you
            a simple way to direct soothing warmth to the area disturbing you.
          </p>
        </div>

        <div className="rounded-3xl bg-[#F8FBF8] p-6">
          <ul className="space-y-4">
            {benefitBullets.map((bullet) => (
              <li key={bullet} className="rounded-2xl bg-white p-4 font-bold shadow-sm">
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionWrapper>
  );
}
