import type { Agent, Deal, Property, Visit } from '../lib/types';
import { demandScore, liveListings, openDeals, pkr, upcomingVisits } from '../lib/realestate';
import { Badge, SectionTitle } from './ui';

export default function OverviewPanel({ properties, visits, deals, agents, score }: {
  properties: Property[]; visits: Visit[]; deals: Deal[]; agents: Agent[]; score: number;
}) {
  const hot = [...liveListings(properties)].sort((a, b) => demandScore(b) - demandScore(a)).slice(0, 4);
  const stale = liveListings(properties).filter((p) => p.daysListed >= 30);
  const alerts: string[] = [
    ...deals.filter((d) => d.stage === 'Registry').map((d) => `Registry stage: ${d.property} — ${pkr(d.value)}`),
    ...stale.map((p) => `Stale listing ${p.daysListed} days: ${p.title} — refresh photos and price`),
    ...upcomingVisits(visits).slice(0, 2).map((v) => `Visit ${v.date} ${v.time}: ${v.client} with ${v.agent}`),
    ...agents.filter((a) => a.status === 'On Leave').map((a) => `Agent on leave: ${a.name} (${a.city}) — reassign inquiries`),
  ].slice(0, 5);
  const topAgents = [...agents].sort((a, b) => b.dealsClosed - a.dealsClosed).slice(0, 4);
  return (
    <div>
      <SectionTitle title="Overview" sub="Live website health, hottest listings and what needs attention today. Sample data." />
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card bg-[#172333] text-white">
          <p className="text-sm text-[#e8cfc0]">AI Website Health Score</p>
          <p className="mt-1 text-5xl font-extrabold">{score}<span className="text-xl text-[#e8cfc0]">/100</span></p>
          <p className="mt-2 text-sm text-[#e8cfc0]">From live inventory, buyer demand, visit flow, deal progress and agent cover.</p>
          <p className="mt-3 text-sm font-bold">{openDeals(deals).length} open deals · {upcomingVisits(visits).length} visits booked</p>
        </div>
        <div className="card">
          <h3 className="mb-3 font-extrabold text-[#172333]">Needs attention now</h3>
          <ul className="space-y-2">{alerts.map((a) => <li key={a} className="rounded-xl bg-[#f8ede5] px-3 py-2 text-sm">{a}</li>)}</ul>
        </div>
        <div className="card">
          <h3 className="mb-3 font-extrabold text-[#172333]">Top agents</h3>
          <ul className="space-y-2">{topAgents.map((a) => (
            <li key={a.id} className="flex items-center justify-between rounded-xl bg-[#f8ede5] px-3 py-2 text-sm">
              <span><b>{a.name}</b> · {a.city}</span><span>{a.dealsClosed} deals · ★ {a.rating.toFixed(1)}</span>
            </li>))}</ul>
        </div>
      </div>
      <div className="card mt-4">
        <h3 className="mb-3 font-extrabold text-[#172333]">Hottest listings by AI demand score</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {hot.map((p) => (
            <div key={p.id} className="rounded-2xl bg-[#f8ede5] p-4">
              <div className="flex items-start justify-between gap-2"><Badge text={p.status} /><span className="text-sm font-extrabold text-red-700">{demandScore(p)}%</span></div>
              <p className="mt-2 font-bold text-[#172333]">{p.title}</p>
              <p className="text-sm">{p.city} · {p.size}{p.beds ? ` · ${p.beds} bed` : ''}</p>
              <p className="mt-1 font-extrabold text-[#172333]">{pkr(p.price)}{p.status === 'For Rent' ? ' / month' : ''}</p>
              <p className="text-xs text-[#1d2227]/70">{p.views.toLocaleString()} views · {p.inquiries} inquiries · {p.agent}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
