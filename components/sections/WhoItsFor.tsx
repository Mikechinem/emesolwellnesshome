import { SectionWrapper } from "../sales-page/SectionWrapper";

const people = [
  {
    title: "Busy Workers",
    problem: "Long sitting or standing can leave the waist, neck, shoulders, and back feeling stressed.",
    help: "Use it at home to direct soothing warmth to tired areas.",
  },
  {
    title: "Traders & Shop Owners",
    problem: "Market and shop hours can leave the legs, knees, waist, and feet feeling heavy.",
    help: "Use it after work to support body comfort and relaxation.",
  },
  {
    title: "Drivers & Riders",
    problem: "Long hours on the road can disturb the lower back and waist.",
    help: "Use it as part of your evening comfort routine.",
  },
  {
    title: "Elderly Parents",
    problem: "Stiffness and body discomfort can make movement feel stressful.",
    help: "A simple home-use device they can use carefully with guidance.",
  },
];

export function WhoItsFor() {
  return (
    <SectionWrapper>
      <div className="text-center">
        <p className="text-sm font-black uppercase tracking-wide text-[#1F8A4C]">
          Built for you if you are
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
          The kind of person who wants body comfort close by at home
        </h2>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {people.map((item) => (
          <article key={item.title} className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-black">{item.title}</h3>
            <p className="mt-4 font-bold text-[#B42318]">The problem:</p>
            <p className="mt-1 text-slate-700">{item.problem}</p>
            <p className="mt-4 font-bold text-[#1F8A4C]">How it helps:</p>
            <p className="mt-1 text-slate-700">{item.help}</p>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
