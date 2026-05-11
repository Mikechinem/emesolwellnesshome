import { benefitBullets } from "../../data/bullets";

export function BenefitBullets() {
  return (
    <ul className="space-y-3">
      {benefitBullets.map((item) => (
        <li key={item} className="rounded-2xl bg-white p-4 font-semibold shadow-sm">
          {item}
        </li>
      ))}
    </ul>
  );
}
