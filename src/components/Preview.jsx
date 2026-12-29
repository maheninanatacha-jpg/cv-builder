import  formatPeriod  from "../utils/formatPeriod";

const lines = (text = "") => text.split("\n").filter((l) => l.trim());

function Title({ children }) {
  return (
    <h2 className="mb-3 border-b-2 border-gold pb-1 font-serif text-lg font-bold">
      {children}
    </h2>
  );
}

function Entry({ title, place, item, children }) {
  return (
    <div className="relative mb-4 break-inside-avoid border-l border-gold pl-4">
      <span className="absolute top-1.5 -left-1 size-2 rounded-full bg-gold" />
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm">{place}</p>
      <p className="text-sm opacity-70">
        {formatPeriod(item.startDate, item.endDate)}
      </p>
      {children}
    </div>
  );
}

export default function Preview({ info, education, experience }) {
  const studies = education.filter((e) => e.school || e.degree);
  const jobs = experience.filter((e) => e.company || e.position);
  const contacts = [info.phone, info.email, info.city, info.link].filter(Boolean);

  return (
    <article className="grid min-h-[50rem] grid-cols-[35%_1fr] bg-white wrap-break-word shadow-lg [-webkit-print-color-adjust:exact] [print-color-adjust:exact] print:min-h-[296mm] print:shadow-none">
      <aside className="space-y-6 bg-ink box-decoration-clone p-5 text-white">
        {info.photo && (
          <img src={info.photo} alt={`Photo de ${info.name}`}
            className="mx-auto size-32 rounded-full border-4 border-gold object-cover" />
        )}
        {contacts.length > 0 && (
          <section>
            <Title>Contact</Title>
            {contacts.map((c, i) => <p key={i} className="mb-1 text-sm">{c}</p>)}
          </section>
        )}
        {studies.length > 0 && (
          <section>
            <Title>Formation</Title>
            {studies.map((e) => (
              <Entry key={e.id} title={e.degree} place={e.school} item={e} />
            ))}
          </section>
        )}
        {[["Compétences", info.skills], ["Langues", info.languages]].map(
          ([label, text]) =>
            lines(text).length > 0 && (
              <section key={label}>
                <Title>{label}</Title>
                <ul className="list-disc pl-4 text-sm">
                  {lines(text).map((l, i) => <li key={i}>{l}</li>)}
                </ul>
              </section>
            )
        )}
      </aside>

      <div className="min-w-0 space-y-6 box-decoration-clone p-7">
        <header>
          <h1 className={`font-serif text-4xl font-bold uppercase ${info.name ? "" : "print:hidden"}`}>
            {info.name || "Votre nom"}
          </h1>
          <p className="text-lg tracking-wide">{info.title}</p>
        </header>
        {info.summary && (
          <section>
            <Title>Profil</Title>
            <p className="text-sm whitespace-pre-line">{info.summary}</p>
          </section>
        )}
        {jobs.length > 0 && (
          <section>
            <Title>Expériences</Title>
            {jobs.map((e) => (
              <Entry key={e.id} title={e.position} place={e.company} item={e}>
                <ul className="mt-1 list-disc pl-4 text-sm">
                  {lines(e.responsabilities).map((l, i) => <li key={i}>{l}</li>)}
                </ul>
              </Entry>
            ))}
          </section>
        )}
      </div>
    </article>
  );
}