import { useState } from 'react';
import type { Agent, Property, Visit, VisitStatus } from '../lib/types';
import { Badge, SectionTitle } from './ui';

export default function VisitsPanel({ visits, setVisits, properties, agents, onWhatsApp }: {
  visits: Visit[]; setVisits: (v: Visit[]) => void; properties: Property[]; agents: Agent[];
  onWhatsApp: (to: string, template: string, message: string) => void;
}) {
  const [form, setForm] = useState({ property: properties[0]?.title ?? '', client: '', agent: agents[0]?.name ?? '', date: '2027-01-04', time: '11:00', phone: '' });
  const [error, setError] = useState('');
  const setStatus = (id: string, status: VisitStatus) => setVisits(visits.map((v) => v.id === id ? { ...v, status } : v));
  const add = () => {
    if (!form.client.trim()) { setError('Please enter the client name.'); return; }
    const clash = visits.some((v) => v.status === 'Scheduled' && v.date === form.date && v.time === form.time
      && (v.agent === form.agent || v.property === form.property));
    if (clash) { setError(`Double booking blocked: ${form.agent} or this property already has a visit on ${form.date} at ${form.time}. Pick another time.`); return; }
    setError('');
    setVisits([{ id: `V-${Date.now()}`, ...form, status: 'Scheduled' }, ...visits]);
    setForm({ ...form, client: '', phone: '' });
  };
  return (
    <div>
      <SectionTitle title="Site Visits" sub="Book, complete and remind — double booking for the same agent or property is blocked automatically." />
      <div className="grid gap-3">
        {visits.map((v) => (
          <div key={v.id} className="card flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-extrabold text-[#172333]">{v.property}</p>
              <p className="text-sm">{v.client} · with {v.agent} · {v.date} at {v.time} · {v.phone}</p>
            </div>
            <div className="flex items-center gap-2"><Badge text={v.status} />
              {v.status === 'Scheduled' && <>
                <button className="btn-primary" onClick={() => onWhatsApp(v.client, 'Visit reminder',
                  `Assalam o Alaikum ${v.client}, reminder: your visit for "${v.property}" is on ${v.date} at ${v.time} with ${v.agent}. Please confirm.`)}>WhatsApp Reminder</button>
                <button className="btn-soft" onClick={() => setStatus(v.id, 'Completed')}>Complete</button>
                <button className="btn-soft" onClick={() => setStatus(v.id, 'Cancelled')}>Cancel</button>
              </>}
            </div>
          </div>
        ))}
      </div>
      <div className="card mt-4">
        <h3 className="mb-3 font-extrabold text-[#172333]">Book a visit</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div><label className="label">Property</label><select className="input" value={form.property} onChange={(e) => setForm({ ...form, property: e.target.value })}>{properties.map((p) => <option key={p.id}>{p.title}</option>)}</select></div>
          <div><label className="label">Client</label><input className="input" value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} /></div>
          <div><label className="label">Agent</label><select className="input" value={form.agent} onChange={(e) => setForm({ ...form, agent: e.target.value })}>{agents.map((a) => <option key={a.id}>{a.name}</option>)}</select></div>
          <div><label className="label">Date</label><input className="input" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></div>
          <div><label className="label">Time</label><input className="input" type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} /></div>
          <div><label className="label">Client WhatsApp</label><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+92 3xx xxxxxxx" /></div>
        </div>
        {error && <p className="mt-3 rounded-xl bg-red-100 px-3 py-2 text-sm font-semibold text-red-800">{error}</p>}
        <button className="btn-primary mt-3" onClick={add}>Book Visit</button>
      </div>
    </div>
  );
}
