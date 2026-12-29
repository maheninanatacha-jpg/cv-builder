import FormField from "./FormField";
import { resizePhoto } from "../utils/resizePhoto";

const fields = [
  { name: "name", label: "Nom", type: "text" },
  { name: "title", label: "Métier visé", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "phone", label: "Téléphone", type: "tel" },
  { name: "city", label: "Ville", type: "text" },
  { name: "link", label: "LinkedIn ou site", type: "text" },
  { name: "summary", label: "Profil", type: "textarea" },
  { name: "skills", label: "Compétences (une par ligne)", type: "textarea" },
  { name: "languages", label: "Langues (une par ligne)", type: "textarea" },
];

export default function GeneralInfo({ info, onChange }) {
  async function handlePhoto(e) {
    const file = e.target.files[0];
    e.target.value = ""; // permet de rechoisir le même fichier
    if (!file) return;

    try {
      const photo = await resizePhoto(file);
      onChange((previous) => ({ ...previous, photo }));
    } catch {
      alert("Impossible de lire cette image. Essaie un fichier JPG ou PNG.");
    }
  }
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Informations générales</h2>
      {fields.map(({ name, label, type }) => (
        <FormField key={name} label={label} type={type}
          value={info[name] ?? ""}
          onChange={(value) => onChange({ ...info, [name]: value })} />
      ))}
      <label className="block text-sm font-semibold">
        Photo (facultative)
        <input type="file" accept="image/*" onChange={handlePhoto}
          className="mt-1 block w-full font-normal" />
      </label>

      {info.photo && (
        <button type="button"
          onClick={() => onChange({ ...info, photo: "" })}
          className="cursor-pointer text-sm font-semibold text-red-700">
          Retirer la photo
        </button>
      )}
    </section>
  );
}