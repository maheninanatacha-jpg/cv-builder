import formatPeriod from "../utils/formatPeriod";

export default function Preview({ info, education, experience }) {
    const filledEducation = education.filter((item) => item.school || item.degree);
    const filledExperience = experience.filter((item) => item.company || item.position);
    return (
        <article className="self-start rounded-lg bg-white p-8 wrap-break-word shadow-lg print:rounded-none print:p-[15mm] print:box-decoration-clone">
            <h1 className="text-3xl font-bold">{info.name || "Votre nom"}</h1>
            <p className="text-gray-600">
                {[info.email, info.phone].filter(Boolean).join(" · ")}
            </p>

            {education.length > 0 && (
                <section className="mt-6">
                    <h2 className="border-b text-xl font-bold">Formation</h2>
                    {filledEducation.map((item) => (
                        <div key={item.id} className="mt-3">
                            <h3 className="font-semibold">{item.degree}</h3>
                            <p>{item.school}</p>
                            <p className="text-sm text-gray-500">
                                {formatPeriod(item.startDate, item.endDate)}
                            </p>
                        </div>
                    ))}
                </section>
            )}

            {experience.length > 0 && (
                <section className="mt-6">
                    <h2 className="border-b text-xl font-bold">Expériences professionnelles</h2>
                    {filledExperience.map((item) => (
                        <div key={item.id} className="mt-3">
                            <h3 className="font-semibold">{item.position}</h3>
                            <p>{item.company}</p>
                            <p className="text-sm text-gray-500">
                                {formatPeriod(item.startDate, item.endDate)}
                            </p>
                            <p className="whitespace-pre-line">{item.responsabilities}</p>
                        </div>
                    ))}
                </section>
            )}


        </article>
    );
}