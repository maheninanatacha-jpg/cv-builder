
const fields = [
  { name: "school", label: "School", type: "text" },
  { name: "degree", label: "Degree", type: "text" },
  { name: "startDate", label: "Start Date", type: "date" },
  { name: "endDate", label: "End Date", type: "date" },
];
function Education({ education, onAdd, onChange, onRemove }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Formation</h2>

      {education.map((item) => (
        <div key={item.id} className="space-y-4 rounded-lg border p-4">
          {fields.map(({ name, label, type }) => (
            <label key={name} className="block">
              {label}
              <input
                type={type}
                value={item[name]}
                onChange={(e) => onChange(item.id, name, e.target.value)}
                className="mt-1 block w-full rounded-lg border p-2"
              />
            </label>
          ))}
          <button type="button" onClick={() => onRemove(item.id)}>
            Supprimer
          </button>
        </div>
      ))}

      <button type="button" onClick={onAdd}>
        + Ajouter un diplôme
      </button>
    </section>
  );
}

export default Education;