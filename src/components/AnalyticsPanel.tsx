import type { Deal, Property, Visit } from '../lib/types';
import { commissionEarned, commissionExpected, demandScore, liveListings, pipelineValue, portfolioValue, pkr, pkrFull } from '../lib/realestate';
import { Bar, SectionTitle } from './ui';

function groupSum<T>(items: T[], key: (i: T) => string, val: (i: T) => number) {
  const m = new Map<string, number>();
  items.forEach((i) => m.set(key(i), (m.get(key(i)) ?? 0) + val(i)));
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}
export default function AnalyticsPanel({ properties, visits, deals }: { properties: Property[]; visits: Visit[]; deals: Deal[] }) {
  const live = liveListings(properties);
  const byCity = groupSum(live, (p) => p.city, (p) => (p.status === 'For Rent' ? p.price * 12 : p.price));
  const byType = groupSum(properties, (p) => p.type, () => 1);
  const byStage = groupSum(deals, (d) => d.stage, (d) => d.value);
  const totalViews = properties.reduce((s, p) => s + p.views, 0);
  const totalInquiries = properties.reduce((s, p) => s + p.inquiries, 0);
  const avgDemand = live.length ? Math.round(live.reduce((s, p) => s + demandScore(p), 0) / live.length) : 0;
  const blocks: { title: string; rows: [string, number][]; fmt: (n: number) => string }[] = [
    { title: 'Live portfolio value by city', rows: byCity, fmt: pkr },
    { title: 'Listings by type', rows: byType, fmt: (n) => `${n}` },
    { title: 'Deal value by stage', rows: byStage, fmt: pkr },
  ];
  return (
    <div>
      <SectionTitle title="Analytics" sub="Portfolio, demand and pipeline performance at a glance. Sample data." />
      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[['Live portfolio value', pkr(portfolioValue(properties))], ['Open deal pipeline', pkr(pipelineValue(deals))],
          ['Commission earned / expected', `${pkr(commissionEarned(deals))} / ${pkr(commissionExpected(deals))}`],
          ['Views to inquiries', `${totalViews.toLocaleString()} → ${totalInquiries} (${totalViews ? ((totalInquiries / totalViews) * 100).toFixed(1) : 0}%)`],
          ['Average AI demand score', `${avgDemand}%`], ['Visits completed', `${visits.filter((v) => v.status === 'Completed').length}`],
          ['Live listings', `${live.length} of ${properties.length}`], ['Sold / rented', `${properties.filter((p) => p.status === 'Sold' || p.status === 'Rented').length}`],
        ].map(([l, v]) => <div key={l} className="card"><p className="text-xl font-extrabold text-[#172333]">{v}</p><p className="text-sm text-[#1d2227]/70">{l}</p></div>)}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {blocks.map((b) => (
          <div key={b.title} className="card"><h3 className="mb-3 font-extrabold text-[#172333]">{b.title}</h3>
            <div className="space-y-3">{b.rows.map(([k, v]) => (
              <div key={k}><div className="mb-1 flex justify-between text-sm"><span>{k}</span><b>{b.fmt(v)}</b></div>
                <Bar value={v} max={b.rows[0]?.[1] ?? 1} /></div>))}</div>
          </div>
        ))}
      </div>
      <button className="btn-primary mt-4" onClick={() => window.print()}>Print Management Report</button>
      <p className="mt-2 text-xs text-[#1d2227]/70">Commission earned so far: {pkrFull(commissionEarned(deals))}. Figures update live as listings, visits and deals change.</p>
    </div>
  );
}
