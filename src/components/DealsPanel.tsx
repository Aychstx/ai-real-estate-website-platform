import type { Deal, DealStage } from '../lib/types';
import { commissionEarned, commissionExpected, commissionOf, pipelineValue, pkr, pkrFull } from '../lib/realestate';
import { Badge, Bar, SectionTitle } from './ui';

const STAGES: DealStage[] = ['Inquiry', 'Negotiation', 'Offer', 'Token', 'Registry', 'Closed'];
export default function DealsPanel({ deals, setDeals, onWhatsApp }: {
  deals: Deal[]; setDeals: (d: Deal[]) => void;
  onWhatsApp: (to: string, template: string, message: string) => void;
}) {
  const advance = (d: Deal) => {
    const i = STAGES.indexOf(d.stage);
    if (i < 0 || i >= STAGES.length - 1) return;
    setDeals(deals.map((x) => x.id === d.id ? { ...x, stage: STAGES[i + 1] } : x));
  };
  return (
    <div>
      <SectionTitle title="Deals Pipeline" sub={`Open pipeline ${pkr(pipelineValue(deals))} · commission earned ${pkrFull(commissionEarned(deals))} · expected ${pkrFull(commissionExpected(deals))}.`} />
      <div className="grid gap-3">
        {deals.map((d) => (
          <div key={d.id} className="card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div><p className="font-extrabold text-[#172333]">{d.property}</p>
                <p className="text-sm">Buyer: {d.buyer} · Agent: {d.agent}</p></div>
              <div className="text-right"><p className="text-lg font-extrabold text-[#172333]">{pkr(d.value)}</p>
                <p className="text-xs">Commission {d.commissionRate}% = {pkrFull(commissionOf(d))}</p></div>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex-1"><Bar value={Math.max(0, STAGES.indexOf(d.stage)) + 1} max={STAGES.length} /></div>
              <Badge text={d.stage} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {d.stage !== 'Closed' && d.stage !== 'Lost' && <button className="btn-primary" onClick={() => advance(d)}>Move to Next Stage</button>}
              {d.stage !== 'Closed' && d.stage !== 'Lost' && <button className="btn-soft" onClick={() => setDeals(deals.map((x) => x.id === d.id ? { ...x, stage: 'Lost' } : x))}>Mark Lost</button>}
              <button className="btn-soft" onClick={() => onWhatsApp(d.buyer, 'Deal update',
                `Assalam o Alaikum ${d.buyer}, update on "${d.property}": your deal is now at the ${d.stage} stage. ${d.agent} will guide you on the next step.`)}>WhatsApp Buyer</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
