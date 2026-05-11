import { SectionWrapper } from "../sales-page/SectionWrapper";

export function Guarantee() {
  return (
    <SectionWrapper className="bg-white">
      <div className="mx-auto max-w-4xl rounded-[2rem] border-2 border-[#1F8A4C] bg-[#F8FBF8] p-8 text-center">
        <p className="text-sm font-black uppercase tracking-wide text-[#1F8A4C]">
          Your protection
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
          Faulty Product Replacement Guarantee
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-700">
          If your Terahertz Blower arrives faulty or damaged, contact our support team
          within the stated guarantee period for replacement support.
        </p>
      </div>
    </SectionWrapper>
  );
}
