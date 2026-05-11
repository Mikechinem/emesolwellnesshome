import { painBullets } from "../../data/bullets";

export function PainBullets() {
  return (
    <ul className="space-y-3">
      {painBullets.map((item) => (
        <li key={item} className="rounded-2xl bg-white p-4 font-semibold shadow-sm">
          {item}
        </li>
      ))}
    </ul>
  );
}
