import { SectionWrapper } from "../sales-page/SectionWrapper";

const differences = [
  "Not another balm that finishes after a few uses",
  "Not another tablet you keep taking out of desperation",
  "Not another random device with no usage guidance",
  "A reusable device with WhatsApp support and a pain-area usage guide",
];

export function DifferenceSection() {
  return (
    <SectionWrapper>
      <div className="max-w-4xl">
        <p className="text-sm font-black uppercase tracking-wide text-[#1F8A4C]">
          What makes this different
        </p>

        <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
          Most sellers deliver a product. We deliver the product plus usage confidence.
        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {differences.map((item) => (
            <div key={item} className="rounded-2xl bg-white p-5 font-bold shadow-sm">
              {item}
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
