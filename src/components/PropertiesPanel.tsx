import { useMemo, useState } from 'react';
import type { Agent, Property, PropertyStatus, PropertyType } from '../lib/types';
import { demandScore, matchScore, pkr } from '../lib/realestate';
import { Badge, SectionTitle } from './ui';

const CITIES = ['All Cities', 'Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad'];
const TYPES = ['All Types', 'House', 'Apartment', 'Plot', 'Commercial', 'Villa'];
const STATUSES = ['All Status', 'For Sale', 'For Rent', 'Under Offer', 'Sold', 'Rented'];

export default function PropertiesPanel({ properties, setProperties, agents, onWhatsApp }: {
  properties: Property[]; setProperties: (p: Property[]) => void; agents: Agent[];
  onWhatsApp: (to: string, template: string, message: string) => void;
}) {
  const [q, setQ] = useState(''); const [city, setCity] = useState('All Cities');
  const [type, setType] = useState('All Types'); const [status, setStatus] = useState('All Status');
  const [budgetCrore, setBudgetCrore] = useState(''); const [beds, setBeds] = useState('');
  const [sort, setSort] = useState('match');
  const [form, setForm] = useState({ title: '', city: 'Lahore', area: '', price: '', type: 'House' as PropertyType, beds: '3', size: '', agent: agents[0]?.name ?? '' });
  const budget = budgetCrore ? Number(budgetCrore) * 10000000 : 0;
  const results = useMemo(() => {
    const list = properties.filter((p) =>
      (city === 'All Cities' || p.city === city) && (type === 'All Types' || p.type === type)
      && (status === 'All Status' || p.status === status)
      && (!budget || p.status === 'For Rent' || p.price <= budget)
      && (`${p.title} ${p.area} ${p.city}`.toLowerCase().includes(q.toLowerCase())));
    return [...list].sort((a, b) =>
      sort === 'price-low' ? a.price - b.price : sort === 'price-high' ? b.price - a.price
      : sort === 'demand' ? demandScore(b) - demandScore(a)
      : matchScore(b, budget, Number(beds) || 0) - matchScore(a, budget, Number(beds) || 0));
  }, [properties, q, city, type, status, budget, beds, sort]);
  const cycle = (p: Property) => {
    const order: PropertyStatus[] = ['For Sale', 'Under Offer', 'Sold'];
    const next = p.status === 'For Rent' ? 'Rented' : order[(order.indexOf(p.status) + 1) % order.length] ?? 'For Sale';
    setProperties(properties.map((x) => x.id === p.id ? { ...x, status: next } : x));
  };
  const add = () => {
    if (!form.title.trim() || !Number(form.price)) return;
    setProperties([{ id: `P-${Date.now()}`, title: form.title, type: form.type, city: form.city, area: form.area || form.city,
      price: Number(form.price), beds: Number(form.beds) || 0, baths: 2, size: form.size || '—', status: 'For Sale',
      agent: form.agent, views: 0, inquiries: 0, featured: false, daysListed: 0 }, ...properties]);
    setForm({ ...form, title: '', area: '', price: '', size: '' });
  };
  return (
    <div>
      <SectionTitle title="Property Search" sub="Search by keyword, city, type, budget and beds. AI match score ranks the best fit first." />
      <div className="card mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div><label className="label">Search</label><input className="input" placeholder="DHA, Clifton, plot…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div><label className="label">City</label><select className="input" value={city} onChange={(e) => setCity(e.target.value)}>{CITIES.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div><label className="label">Type</label><select className="input" value={type} onChange={(e) => setType(e.target.value)}>{TYPES.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div><label className="label">Status</label><select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>{STATUSES.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div><label className="label">Max budget (crore PKR)</label><input className="input" type="number" min="0" step="0.1" placeholder="e.g. 5" value={budgetCrore} onChange={(e) => setBudgetCrore(e.target.value)} /></div>
        <div><label className="label">Min beds</label><input className="input" type="number" min="0" placeholder="e.g. 4" value={beds} onChange={(e) => setBeds(e.target.value)} /></div>
        <div><label className="label">Sort</label><select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="match">AI best match</option><option value="demand">Highest demand</option>
          <option value="price-low">Price low to high</option><option value="price-high">Price high to low</option></select></div>
        <div className="flex items-end"><p className="text-sm font-bold text-[#172333]">{results.length} properties found</p></div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((p) => (
          <article key={p.id} className="card flex flex-col">
            <div className="flex items-center justify-between gap-2"><Badge text={p.status} />
              <span className="text-xs font-bold text-[#172333]">AI match {matchScore(p, budget, Number(beds) || 0)}% · demand {demandScore(p)}%</span></div>
            <h3 className="mt-2 font-extrabold text-[#172333]">{p.title}</h3>
            <p className="text-sm">{p.area}, {p.city} · {p.type} · {p.size}{p.beds ? ` · ${p.beds} bed / ${p.baths} bath` : ''}</p>
            <p className="mt-1 text-xl font-extrabold text-[#172333]">{pkr(p.price)}{p.status === 'For Rent' ? ' / month' : ''}</p>
            <p className="text-xs text-[#1d2227]/70">{p.views.toLocaleString()} views · {p.inquiries} inquiries · {p.daysListed} days listed · Agent: {p.agent}{p.featured ? ' · Featured' : ''}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button className="btn-primary" onClick={() => onWhatsApp(p.agent, 'Property inquiry',
                `Assalam o Alaikum ${p.agent}, I am interested in "${p.title}" (${pkr(p.price)}). Please share details and a visit time.`)}>WhatsApp Agent</button>
              <button className="btn-soft" onClick={() => setProperties(properties.map((x) => x.id === p.id ? { ...x, featured: !x.featured } : x))}>{p.featured ? 'Unfeature' : 'Feature'}</button>
              <button className="btn-soft" onClick={() => cycle(p)}>Change Status</button>
            </div>
          </article>
        ))}
      </div>
      {results.length === 0 && <p className="card text-sm">No property matches this search. Widen the budget or clear a filter.</p>}
      <div className="card mt-4">
        <h3 className="mb-3 font-extrabold text-[#172333]">List a new property</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2"><label className="label">Title</label><input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="5 Marla House, DHA Phase 5" /></div>
          <div><label className="label">City</label><select className="input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })}>{CITIES.slice(1).map((c) => <option key={c}>{c}</option>)}</select></div>
          <div><label className="label">Area</label><input className="input" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} /></div>
          <div><label className="label">Price (PKR)</label><input className="input" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="35000000" /></div>
          <div><label className="label">Type</label><select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as PropertyType })}>{TYPES.slice(1).map((c) => <option key={c}>{c}</option>)}</select></div>
          <div><label className="label">Beds / Size</label><div className="flex gap-2"><input className="input" type="number" value={form.beds} onChange={(e) => setForm({ ...form, beds: e.target.value })} /><input className="input" value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })} placeholder="10 Marla" /></div></div>
          <div><label className="label">Agent</label><select className="input" value={form.agent} onChange={(e) => setForm({ ...form, agent: e.target.value })}>{agents.map((a) => <option key={a.id}>{a.name}</option>)}</select></div>
        </div>
        <button className="btn-primary mt-3" onClick={add}>Publish Listing</button>
      </div>
    </div>
  );
}
