import FormField from "./FormField";

const fields = [
  { name: "school", label: "Ecole", type: "text" },
  { name: "degree", label: "Diplôme", type: "text" },
  { name: "startDate", label: "Date de début", type: "date" },
  { name: "endDate", label: "Date de fin", type: "date" },
];
function Education({ education, onAdd, onChange, onRemove }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Formation</h2>

      {education.map((item) => (
        <div key={item.id} className="space-y-4 rounded-lg bg-white/60 p-4">
          {fields.map(({ name, label, type }) => (
            <FormField
              key={name}
              label={label}
              type={type}
              value={item[name]}
              onChange={(value) => onChange(item.id, name, value)}
            />
          ))}
          {item.endDate && item.startDate && new Date(item.endDate) < new Date(item.startDate) && (
            <p className="text-sm text-red-700">
              La date de fin doit être après la date de début.
            </p>
          )}
          <button type="button" onClick={() => onRemove(item.id)} className="cursor-pointer text-sm font-semibold text-red-700 hover:underline">
            Supprimer
          </button>
        </div>
      ))}

      <button type="button" onClick={onAdd} className="w-full cursor-pointer rounded-md border-2 border-dashed border-pen px-4 py-2 font-semibold text-pen hover:bg-white">
        + Ajouter un diplôme
      </button>
    </section>
  );
}

export default Education;