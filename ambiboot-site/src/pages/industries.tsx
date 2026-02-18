export default function Industries() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-3xl font-bold">Industries</h1>
      <p className="mt-3 text-gray-600 max-w-3xl">
        AmbiBoot supports staffing and services across IT, healthcare, operations, and digital growth.
      </p>

      <div className="mt-10 grid gap-6">
        <section className="rounded-2xl border p-7 bg-white">
          <h2 className="text-xl font-semibold">Healthcare IT</h2>
          <p className="mt-2 text-gray-600">
            AmbiBoot has a proven track record of supporting healthcare institutions and hospitals across the United
            States by addressing staffing needs in both clinical and IT healthcare roles.
          </p>
          <ul className="mt-4 list-disc pl-5 text-gray-700">
            <li>Medical coding</li>
            <li>Hospital administration and management</li>
            <li>Information security professionals</li>
            <li>Business intelligence</li>
            <li>EMR implementation consultants</li>
            <li>Interoperability analysts</li>
          </ul>
          <p className="mt-3 text-sm text-gray-500">
            (Add picture: place an image in /public/images/healthcare.jpg and reference it here later.)
          </p>
        </section>

        <section className="rounded-2xl border p-7 bg-white">
          <h2 className="text-xl font-semibold">Digital Marketing</h2>
          <p className="mt-2 text-gray-600">
            AmbiBoot is your digital growth partner. We boost visibility, attract the right audience, and drive
            real revenue through strategic marketing.
          </p>
          <p className="mt-3 text-gray-600">
            From SEO and social media to paid ads and content marketing, we create data-driven campaigns tailored
            to your goals — so you grow smarter, faster, and stronger online.
          </p>
          <div className="mt-4">
            <div className="font-semibold">Digital Marketing Services</div>
            <ul className="mt-2 list-disc pl-5 text-gray-700">
              <li>Search Engine Optimization (SEO)</li>
              <li>Social Media Marketing</li>
              <li>Email Marketing</li>
              <li>Content Marketing</li>
            </ul>
          </div>
          <p className="mt-3 text-sm text-gray-500">
            (Add picture: /public/images/marketing.jpg)
          </p>
        </section>

        <section className="rounded-2xl border p-7 bg-white">
          <h2 className="text-xl font-semibold">Non-IT (Engineering)</h2>
          <p className="mt-2 text-gray-600">
            We support engineering and operational hiring with role-aligned screening, fast turnarounds, and
            candidates who match your project needs.
          </p>
          <p className="mt-3 text-sm text-gray-500">
            (Add your specific non-IT roles later: civil, mechanical, field operations, manufacturing, etc.)
          </p>
        </section>
      </div>
    </main>
  );
}
