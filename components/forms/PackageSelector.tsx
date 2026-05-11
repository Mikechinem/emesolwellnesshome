import { packages } from "../../data/packages";

export function PackageSelector() {
  return (
    <select name="packageId" required className="w-full rounded-2xl border p-4">
      {packages.map((item) => (
        <option key={item.id} value={item.id}>
          {item.name} — {item.price}
        </option>
      ))}
    </select>
  );
}
