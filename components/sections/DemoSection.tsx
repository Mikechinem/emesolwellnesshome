import { SectionWrapper } from "../sales-page/SectionWrapper";

export function DemoSection() {
  return (
    <SectionWrapper className="bg-white">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div className="rounded-[2rem] bg-[#102A1E] p-4">
          <div className="grid aspect-video place-items-center rounded-[1.5rem] bg-black text-center text-white">
            <div>
              <p className="font-black text-[#F6B443]">Demo Video</p>
              <p className="mt-2 text-white/70">Place product demo here.</p>
            </div>
          </div>
        </div>

        <div>
          <p className="text-sm font-black uppercase tracking-wide text-[#1F8A4C]">
            See how simple it is
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
            Switch it on, direct it to the area, and use as guided
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-700">
            The point is not to complicate pain relief. The point is to give your buyer
            a simple home routine they can understand and repeat safely.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
