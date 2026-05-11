import { SectionWrapper } from "../sales-page/SectionWrapper";
import { bodyAreas } from "../../data/body-areas";

export function BodyAreas() {
  return (
    <SectionWrapper>
      <div className="text-center">
        <p className="text-sm font-black uppercase tracking-wide text-[#1F8A4C]">
          Body areas
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
          Use it around the common areas that disturb your movement and comfort
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {bodyAreas.map((area) => (
          <div key={area} className="rounded-3xl bg-white p-6 text-center text-xl font-black shadow-sm">
            {area}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
