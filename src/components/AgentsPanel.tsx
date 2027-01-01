import { useState } from 'react';
import type { Agent, Property } from '../lib/types';
import { Badge, SectionTitle } from './ui';

export default function AgentsPanel({ agents, setAgents, properties, onWhatsApp }: {
  agents: Agent[]; setAgents: (a: Agent[]) => void; properties: Property[];
  onWhatsApp: (to: string, template: string, message: string) => void;
}) {
  const [form, setForm] = useState({ name: '', city: 'Lahore', phone: '' });
  const listingsOf = (name: string) => properties.filter((p) => p.agent === name && (p.status === 'For Sale' || p.status === 'For Rent')).length;
  const add = () => {
    if (!form.name.trim()) return;
    setAgents([...agents, { id: `A-${Date.now()}`, name: form.name, city: form.city, phone: form.phone || '+92 300 0000000', dealsClosed: 0, rating: 5.0, status: 'Active' }]);
    setForm({ name: '', city: 'Lahore', phone: '' });
  };
  return (
    <div>
      <SectionTitle title="Agents" sub="Your sales team by city, with live listings, closed deals and ratings." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {agents.map((a) => (
          <div key={a.id} className="card">
            <div className="flex items-center justify-between"><h3 className="font-extrabold text-[#172333]">{a.name}</h3><Badge text={a.status} /></div>
            <p className="text-sm">{a.city} · {a.phone}</p>
            <p className="mt-1 text-sm"><b>{listingsOf(a.name)}</b> live listings · <b>{a.dealsClosed}</b> deals closed · ★ {a.rating.toFixed(1)}</p>
            <div className="mt-3 flex gap-2">
              <button className="btn-primary" onClick={() => onWhatsApp(a.name, 'Agent message', `Assalam o Alaikum ${a.name}, please share today's visit and inquiry update.`)}>WhatsApp</button>
              <button className="btn-soft" onClick={() => setAgents(agents.map((x) => x.id === a.id ? { ...x, status: x.status === 'Active' ? 'On Leave' : 'Active' } : x))}>
                {a.status === 'Active' ? 'Mark On Leave' : 'Mark Active'}</button>
            </div>
          </div>
        ))}
      </div>
      <div className="card mt-4">
        <h3 className="mb-3 font-extrabold text-[#172333]">Add an agent</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          <div><label className="label">Name</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><label className="label">City</label><input className="input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></div>
          <div><label className="label">Phone / WhatsApp</label><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+92 3xx xxxxxxx" /></div>
        </div>
        <button className="btn-primary mt-3" onClick={add}>Add Agent</button>
      </div>
    </div>
  );
}
