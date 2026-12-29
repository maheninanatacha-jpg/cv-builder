export default function FormField({ label, type, value, onChange }) {
  const Tag = type === "textarea" ? "textarea" : "input";

  return (
    <label className="block text-sm font-semibold">
      {label}
      <Tag
        type={Tag === "input" ? type : undefined}
        rows={Tag === "textarea" ? 4 : undefined}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-base font-normal focus:outline-2 focus:outline-pen"
      />
    </label>
  );
}