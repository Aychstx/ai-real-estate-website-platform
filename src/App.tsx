import { useState } from 'react';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import OverviewPanel from './components/OverviewPanel';
import PropertiesPanel from './components/PropertiesPanel';
import AgentsPanel from './components/AgentsPanel';
import VisitsPanel from './components/VisitsPanel';
import DealsPanel from './components/DealsPanel';
import AnalyticsPanel from './components/AnalyticsPanel';
import WhatsAppPanel from './components/WhatsAppPanel';
import { useLocalStorage } from './hooks/useLocalStorage';
import { seedAgents, seedDeals, seedProperties, seedVisits, seedWaLog } from './lib/data';
import { liveListings, pipelineValue, platformScore, pkr, upcomingVisits } from './lib/realestate';
import type { Tab, WaLog } from './lib/types';

export default function App() {
  const [tab, setTab] = useState<Tab>('Overview');
  const [properties, setProperties] = useLocalStorage('re-website-properties', seedProperties);
  const [agents, setAgents] = useLocalStorage('re-website-agents', seedAgents);
  const [visits, setVisits] = useLocalStorage('re-website-visits', seedVisits);
  const [deals, setDeals] = useLocalStorage('re-website-deals', seedDeals);
  const [waLog, setWaLog] = useLocalStorage<WaLog[]>('re-website-walog', seedWaLog);
  const score = platformScore(properties, visits, deals, agents);
  const onWhatsApp = (to: string, template: string, message: string) =>
    setWaLog((prev) => [{ id: `W-${Date.now()}`, to, template, message, at: new Date().toLocaleString('en-PK') }, ...prev]);
  return (
    <div className="min-h-screen">
      <Header tab={tab} setTab={setTab} />
      <StatsBar items={[
        { value: `${score}/100`, label: 'AI website health score' },
        { value: `${liveListings(properties).length}`, label: 'Live listings for sale / rent' },
        { value: pkr(pipelineValue(deals)), label: 'Open deal pipeline value' },
        { value: `${upcomingVisits(visits).length}`, label: 'Site visits booked' },
      ]} />
      <main className="mx-auto max-w-7xl px-4 py-6">
        {tab === 'Overview' && <OverviewPanel properties={properties} visits={visits} deals={deals} agents={agents} score={score} />}
        {tab === 'Properties' && <PropertiesPanel properties={properties} setProperties={setProperties} agents={agents} onWhatsApp={onWhatsApp} />}
        {tab === 'Agents' && <AgentsPanel agents={agents} setAgents={setAgents} properties={properties} onWhatsApp={onWhatsApp} />}
        {tab === 'Visits' && <VisitsPanel visits={visits} setVisits={setVisits} properties={properties} agents={agents} onWhatsApp={onWhatsApp} />}
        {tab === 'Deals' && <DealsPanel deals={deals} setDeals={setDeals} onWhatsApp={onWhatsApp} />}
        {tab === 'Analytics' && <AnalyticsPanel properties={properties} visits={visits} deals={deals} />}
        {tab === 'WhatsApp' && <WhatsAppPanel properties={properties} log={waLog} onWhatsApp={onWhatsApp} />}
      </main>
      <footer className="bg-[#172333] py-6 text-center text-sm text-[#e8cfc0]">
        AI Real Estate Website Platform by Ayesha Qaisar — Professional Web Developer, Researcher and Mentor · aychstx@gmail.com
        <br />Sample data for demonstration. Custom full-stack version with logins, database, maps, online payments and WhatsApp Business API available on request.
      </footer>
    </div>
  );
}
