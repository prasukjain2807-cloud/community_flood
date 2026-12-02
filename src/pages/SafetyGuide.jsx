export default function SafetyGuide() {
  const sections = [
    {
      title: 'Before a flood',
      items: [
        'Know your area\u2019s flood history and low-lying roads.',
        'Prepare an emergency kit: water, torch, medicines, documents, power bank.',
        'Clear drains and gutters around your home when safe to do so.',
        'Store valuables and important papers on higher shelves.',
        'Identify a safe meeting point for family members.',
      ],
    },
    {
      title: 'During a flood',
      items: [
        'Move to higher ground immediately if water rises.',
        'Do not walk, swim, or drive through flood water.',
        'Avoid electrical equipment if floors are wet.',
        'Listen to local advisories when available.',
        'Help neighbours who may need assistance if it is safe.',
      ],
    },
    {
      title: 'After a flood',
      items: [
        'Return home only when authorities say it is safe.',
        'Watch for damaged roads, debris, and contaminated water.',
        'Document damage with photos for insurance if needed.',
        'Clean and disinfect surfaces carefully.',
        'Seek medical help for injuries or water-borne illness symptoms.',
      ],
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold text-navy">Flood Safety Guide</h1>
      <p className="text-slate-500 mt-2 text-sm">
        General preparedness information for educational use. Always follow official emergency
        instructions in a real event.
      </p>

      <div className="mt-8 space-y-6">
        {sections.map((s) => (
          <section key={s.title} className="bg-white rounded-2xl border border-slate-100 shadow-md p-6">
            <h2 className="font-bold text-xl text-ocean mb-3">{s.title}</h2>
            <ul className="space-y-2 text-sm text-slate-600 list-disc list-inside">
              {s.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="mt-8 bg-navy text-white rounded-2xl p-6">
        <h2 className="font-bold text-xl mb-3">Emergency preparedness checklist</h2>
        <ul className="grid sm:grid-cols-2 gap-2 text-sm text-white/90">
          <li>☐ Drinking water (3 days)</li>
          <li>☐ Non-perishable food</li>
          <li>☐ Torch & batteries</li>
          <li>☐ First-aid kit</li>
          <li>☐ Charged phone & power bank</li>
          <li>☐ Copies of ID / documents</li>
          <li>☐ Cash in small notes</li>
          <li>☐ Whistle / signalling device</li>
        </ul>
      </section>

      <section className="mt-6 bg-lightbg rounded-2xl p-6 border border-slate-100">
        <h2 className="font-semibold text-navy mb-2">Important note</h2>
        <p className="text-sm text-slate-600">
          FloodWatch is a demonstration platform. For real emergencies in India, contact local
          police (100), fire (101), ambulance (108), or disaster management helplines as applicable
          in your area.
        </p>
      </section>
    </div>
  );
}
