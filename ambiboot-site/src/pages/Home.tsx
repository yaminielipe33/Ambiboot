import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl font-bold leading-tight">
              AmbiBoot LLC — Where Talent Meets Technology
            </h1>
            <p className="mt-4 text-gray-600">
              Your strategic partner in staffing and IT solutions. We connect organizations with exceptional talent
              and deliver technology services that drive measurable outcomes.
            </p>

            <div className="mt-6 flex gap-3">
              <Link className="px-5 py-3 rounded-lg bg-orange-500 text-white font-semibold" to="/contact">
                Contact Us
              </Link>
              <Link className="px-5 py-3 rounded-lg border font-semibold" to="/careers">
                View Jobs
              </Link>
            </div>

            <p className="mt-6 text-sm text-gray-500">
              USA Office: Sunrise, FL · +1 415-604-2820
            </p>
          </div>

          <div className="rounded-2xl border p-8">
            <h2 className="text-lg font-semibold">Staffing & Consulting</h2>
            <ul className="mt-3 space-y-2 text-gray-700 text-sm list-disc pl-5">
              <li>Direct placement services</li>
              <li>Contract staffing solutions</li>
              <li>Project-based recruitment</li>
              <li>IT consulting services</li>
            </ul>
            <p className="mt-4 text-sm text-gray-600">
              Partner with AmbiBoot to scale faster with the right people and the right strategy.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-bold">Our Focus Areas</h2>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "IT Staffing", desc: "Build teams across cloud, data, engineering, and apps." },
              { title: "Healthcare IT", desc: "Clinical + IT roles for hospitals and institutions." },
              { title: "Digital Marketing", desc: "SEO, social, ads, and content to grow revenue." },
              { title: "Non-IT / Engineering", desc: "Operational and engineering staffing support." }
            ].map((c) => (
              <div key={c.title} className="rounded-xl border bg-white p-5">
                <div className="font-semibold">{c.title}</div>
                <div className="mt-2 text-sm text-gray-600">{c.desc}</div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link className="text-orange-600 font-semibold" to="/services">
              Explore services →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
