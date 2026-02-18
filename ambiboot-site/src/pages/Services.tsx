const staffing = [
  {
    title: "Direct Placement Services",
    desc: "We connect you with top-tier talent that integrates seamlessly into your organization."
  },
  {
    title: "Contract Staffing Solutions",
    desc: "Flexible staffing to adapt to changing project needs without compromising quality."
  },
  {
    title: "Project-Based Recruitment",
    desc: "Project-specific teams with the right mix of skills to execute successfully."
  },
  {
    title: "Consulting Services",
    desc: "Expert guidance to optimize your IT workforce and accelerate business growth."
  }
];

const itTech = [
  "App Development",
  "Cloud Consulting (AWS / Azure)",
  "Salesforce",
  "Big Data / Hadoop",
  "Artificial Intelligence",
  "Blockchain",
  "Data Science",
  "Automation",
  "ServiceNow"
];

export default function Services() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-3xl font-bold">Services</h1>
      <p className="mt-3 text-gray-600 max-w-3xl">
        Partner with AmbiBoot LLC and experience the difference exceptional staffing and consulting can make.
        Your success is our mission — let’s achieve it together.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Staffing & Consulting</h2>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          {staffing.map((s) => (
            <div key={s.title} className="rounded-2xl border p-6 bg-white">
              <div className="font-semibold">{s.title}</div>
              <p className="mt-2 text-sm text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">IT Technologies</h2>
        <p className="mt-2 text-sm text-gray-600 max-w-3xl">
          We support modern technology teams across application development, cloud platforms, data engineering,
          automation, and enterprise tools — aligned to your goals and timeline.
        </p>
        <div className="mt-4 grid sm:grid-cols-2 md:grid-cols-3 gap-3">
          {itTech.map((t) => (
            <div key={t} className="rounded-xl border p-4 text-sm bg-white">
              {t}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
