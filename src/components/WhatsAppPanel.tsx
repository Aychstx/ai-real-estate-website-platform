import { useState } from 'react';
import type { Property, WaLog } from '../lib/types';
import { pkr, waLink } from '../lib/realestate';
import { SectionTitle } from './ui';

const TEMPLATES = ['New listing alert', 'Visit reminder', 'Price drop', 'Deal update', 'Thank you'];
export default function WhatsAppPanel({ properties, log, onWhatsApp }: {
  properties: Property[]; log: WaLog[];
  onWhatsApp: (to: string, template: string, message: string) => void;
}) {
  const [template, setTemplate] = useState(TEMPLATES[0]);
  const [propertyId, setPropertyId] = useState(properties[0]?.id ?? '');
  const [client, setClient] = useState('Valued Client');
  const [phone, setPhone] = useState('+92 300 1234567');
  const p = properties.find((x) => x.id === propertyId) ?? properties[0];
  const message = !p ? '' :
    template === 'Visit reminder' ? `Assalam o Alaikum ${client}, reminder: your visit for "${p.title}" is booked. Our agent ${p.agent} will meet you there. Please confirm.`
    : template === 'Price drop' ? `Assalam o Alaikum ${client}, good news: "${p.title}" in ${p.city} is now available at ${pkr(p.price)}. Book your visit today.`
    : template === 'Deal update' ? `Assalam o Alaikum ${client}, update on "${p.title}": your deal is moving forward. ${p.agent} will share the next step shortly.`
    : template === 'Thank you' ? `Assalam o Alaikum ${client}, thank you for trusting us with "${p.title}". We are here for your next property need.`
    : `Assalam o Alaikum ${client}, new listing: "${p.title}" in ${p.area}, ${p.city} at ${pkr(p.price)}${p.status === 'For Rent' ? ' per month' : ''}. Reply to book a visit with ${p.agent}.`;
  return (
    <div>
      <SectionTitle title="WhatsApp Centre" sub="Personalised buyer and seller messages with a full log. Demo note: messages open in WhatsApp for you to send; no live WhatsApp Business API is connected in this demo." />
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card">
          <div className="grid gap-3 sm:grid-cols-2">
            <div><label className="label">Template</label><select className="input" value={template} onChange={(e) => setTemplate(e.target.value)}>{TEMPLATES.map((t) => <option key={t}>{t}</option>)}</select></div>
            <div><label className="label">Property</label><select className="input" value={propertyId} onChange={(e) => setPropertyId(e.target.value)}>{properties.map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}</select></div>
            <div><label className="label">Client name</label><input className="input" value={client} onChange={(e) => setClient(e.target.value)} /></div>
            <div><label className="label">Client WhatsApp</label><input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
          </div>
          <label className="label mt-3">Preview</label>
          <p className="rounded-2xl bg-[#dcf8c6] p-4 text-sm text-[#1d2227]">{message}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a className="btn-primary inline-block" href={waLink(phone, message)} target="_blank" rel="noreferrer"
              onClick={() => onWhatsApp(client, template, message)}>Open in WhatsApp</a>
            <button className="btn-soft" onClick={() => onWhatsApp(client, template, message)}>Log Message</button>
          </div>
        </div>
        <div className="card">
          <h3 className="mb-3 font-extrabold text-[#172333]">Message log</h3>
          {log.length === 0 ? <p className="text-sm text-[#1d2227]/70">No messages logged yet. Send or log a message and it will appear here.</p>
            : <ul className="space-y-2">{log.slice(0, 8).map((l) => (
              <li key={l.id} className="rounded-xl bg-[#f8ede5] px-3 py-2 text-sm"><b>{l.template}</b> to {l.to} · {l.at}<br />{l.message}</li>))}</ul>}
        </div>
      </div>
    </div>
  );
}
