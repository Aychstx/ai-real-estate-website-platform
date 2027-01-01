export default function StatsBar({ items }: { items: { value: string; label: string }[] }) {
  return (
    <section className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 pt-5 lg:grid-cols-4">
      {items.map((i) => (
        <div key={i.label} className="card"><p className="text-2xl font-extrabold text-[#172333]">{i.value}</p><p className="text-sm text-[#1d2227]/70">{i.label}</p></div>
      ))}
    </section>
  );
}
