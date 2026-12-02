export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-navy">About FloodWatch</h1>
      <p className="mt-3 text-slate-600">
        FloodWatch is a community flood reporting and alert platform designed to help residents share
        waterlogging information, view hotspot maps, and access safety guidance. This build is a
        college engineering project demonstration using sample data for Bengaluru areas.
      </p>

      <div className="mt-10 grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100">
          <h2 className="font-bold text-xl text-ocean mb-3">Mission</h2>
          <p className="text-sm text-slate-600">
            Empower communities to report floods quickly, surface risk information clearly, and reduce
            harm through timely awareness — starting with a transparent, easy-to-use frontend prototype.
          </p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100">
          <h2 className="font-bold text-xl text-ocean mb-3">Vision</h2>
          <p className="text-sm text-slate-600">
            A future where every neighbourhood can contribute verified local flood observations and
            receive actionable alerts that complement official emergency systems.
          </p>
        </div>
      </div>

      <section className="mt-10 bg-white rounded-2xl p-6 shadow-md border border-slate-100">
        <h2 className="font-bold text-xl text-navy mb-3">Why community flood reporting matters</h2>
        <p className="text-sm text-slate-600 mb-4">
          Official sensors and news cannot cover every street. Residents are often first to notice
          blocked drains, underpass flooding, or stranded vehicles. Structured community reports help
          others plan safer routes and support local response.
        </p>
        <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside">
          <li>Faster visibility of hyperlocal waterlogging</li>
          <li>Shared situational awareness during monsoon peaks</li>
          <li>Better preparation using photos, severity, and impact flags</li>
        </ul>
      </section>

      <section className="mt-8 bg-white rounded-2xl p-6 shadow-md border border-slate-100">
        <h2 className="font-bold text-xl text-navy mb-3">Project objectives</h2>
        <ol className="text-sm text-slate-600 space-y-2 list-decimal list-inside">
          <li>Provide a multi-page, responsive reporting interface</li>
          <li>Visualise incidents on an interactive map</li>
          <li>Demonstrate filters, search, and report lifecycle UI</li>
          <li>Keep the frontend ready for a future backend and database</li>
        </ol>
      </section>

      <section className="mt-8 bg-white rounded-2xl p-6 shadow-md border border-slate-100">
        <h2 className="font-bold text-xl text-navy mb-3">How the platform works</h2>
        <p className="text-sm text-slate-600">
          Users submit reports with location and severity. Reports appear on the map and list pages.
          This version stores data in the browser (localStorage) for demonstration only — it does not
          synchronise across users or replace official emergency channels.
        </p>
      </section>

      <section className="mt-8 bg-gradient-to-r from-ocean to-cyan rounded-2xl p-6 text-white">
        <h2 className="font-bold text-xl mb-3">Benefits</h2>
        <ul className="text-sm space-y-2">
          <li>• Clear severity colour coding and status tracking</li>
          <li>• Safety guidance and sample alert centre</li>
          <li>• Modular React structure suitable for academic presentation</li>
        </ul>
      </section>
    </div>
  );
}
