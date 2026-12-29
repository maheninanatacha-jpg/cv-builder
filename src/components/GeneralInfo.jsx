import FormField from "./FormField";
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
                  <FormField
                    key={name}
                    label={label}
                    type={type}
                    value={info[name]}
                    onChange={(value) => onChange({ ...info, [name]: value })}
                  />
                ))}
    </section>
  );
}