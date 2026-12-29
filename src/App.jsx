import { useState } from "react";
import GeneralInfo from "./components/GeneralInfo";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Preview from "./components/Preview";

function App() {
  const [info, setInfo] = useState({ name: "", email: "", phone: "" });
  const [education, setEducation] = useState([]);
  const [experience, setExperience] = useState([]);

  //#################education#############################################################""
  function addEducation() {
    setEducation([
      ...education,
      { id: crypto.randomUUID(), school: "", degree: "", startDate: "", endDate: "" },
    ]);
  }

  function updateEducation(id, field, value) {
    setEducation(
      education.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  }

  function removeEducation(id) {
    setEducation(education.filter((item) => item.id !== id));
  }

  //############################experiences##########################################################
  function addExperience() {
    setExperience([
      ...experience,
      { id: crypto.randomUUID(), company: "", position: "", responsabilities: "", startDate: "", endDate: "" },
    ]);
  }

  function updateExperience(id, field, value) {
    setExperience(
      experience.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  }

  function removeExperience(id) {
    setExperience(experience.filter((item) => item.id !== id));
  }

  //##############################################################################################
  return (
   <main className="mx-auto grid max-w-6xl gap-8 p-6 lg:grid-cols-[2fr_3fr] print:block print:p-0">
  <div className="space-y-8 print:hidden">
    <button type="button" onClick={() => window.print()}
      className="rounded-md bg-pen px-4 py-2 font-semibold text-white">
      Télécharger en PDF
    </button>
    <GeneralInfo info={info} onChange={setInfo} />
    <Education education={education} onAdd={addEducation}
      onChange={updateEducation} onRemove={removeEducation} />
    <Experience experience={experience} onAdd={addExperience}
      onChange={updateExperience} onRemove={removeExperience} />
  </div>

  <div className="self-start lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-auto print:static print:max-h-none print:overflow-visible">
    <Preview info={info} education={education} experience={experience} />
  </div>
</main>
  );
}

export default App;