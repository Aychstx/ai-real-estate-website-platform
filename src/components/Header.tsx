import type { Tab } from '../lib/types';
const TABS: Tab[] = ['Overview', 'Properties', 'Agents', 'Visits', 'Deals', 'Analytics', 'WhatsApp'];
export default function Header({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
  return (
    <header className="bg-[#172333] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-6 pb-4">
        <p className="text-xs font-bold tracking-[0.25em] text-[#e8cfc0] uppercase">Build smarter. Think deeper.</p>
        <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">AI Real Estate Website Platform</h1>
        <p className="mt-1 text-sm text-[#e8cfc0]">by Ayesha Qaisar — Professional Web Developer, Researcher and Mentor. Property search, agents, visits, deals, analytics and WhatsApp in one flagship website.</p>
        <nav className="mt-4 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${tab === t ? 'bg-[#e8cfc0] text-[#172333]' : 'bg-[#24344d] text-white hover:bg-[#2f4462]'}`}>{t}</button>
          ))}
        </nav>
      </div>
    </header>
  );
}
