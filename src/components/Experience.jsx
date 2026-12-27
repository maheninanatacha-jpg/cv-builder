const fields = [
  { name: "company", label: "Company", type: "text" },
  { name: "position", label: "Position", type: "text" },
  { name: "responsabilities", label: "Responsabilities", type: "textarea" },
  { name: "startDate", label: "Start Date", type: "date" },
  { name: "endDate", label: "End Date", type: "date" },
];

function Experience({ experience, onAdd, onChange, onRemove }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Expériences professionnelles</h2>

      {experience.map((item) => (
        <div key={item.id} className="space-y-4 rounded-lg border p-4">
          {fields.map(({ name, label, type }) => (
            <label key={name} className="block">
              {label}
              {type === "textarea" ? (
                <textarea
                  rows={4}
                  value={item[name]}
                  onChange={(e) => onChange(item.id, name, e.target.value)}
                  className="mt-1 block w-full rounded-lg border p-2"
                />
              ) : (
                <input
                  type={type}
                  value={item[name]}
                  onChange={(e) => onChange(item.id, name, e.target.value)}
                  className="mt-1 block w-full rounded-lg border p-2"
                />
              )}
            </label>
          ))}
          <button type="button" onClick={() => onRemove(item.id)}>
            Supprimer
          </button>
        </div>
      ))}

      <button type="button" onClick={onAdd}>
        + Ajouter une expérience
      </button>
    </section>
  )

}

export default Experience;
