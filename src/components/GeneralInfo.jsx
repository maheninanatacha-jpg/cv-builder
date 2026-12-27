const fields = [
  { name: "name", label: "Nom", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "phone", label: "Téléphone", type: "tel" },
];

export default function GeneralInfo({ info, onChange }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Informations générales</h2>
      {fields.map(({ name, label, type }) => (
        <label key={name} className="block">
          {label}
          <input
            type={type}
            value={info[name]}
            onChange={(e) => onChange({ ...info, [name]: e.target.value })}
            className="mt-1 block w-full rounded-lg border p-2"
          />
        </label>
      ))}
    </section>
  );
}