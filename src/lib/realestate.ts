import type { Agent, Deal, Property, Visit } from './types';

export const pkr = (n: number) =>
  n >= 10000000 ? `PKR ${(n / 10000000).toFixed(2)} crore`
  : n >= 100000 ? `PKR ${(n / 100000).toFixed(1)} lakh`
  : `PKR ${n.toLocaleString('en-PK')}`;
export const pkrFull = (n: number) => `PKR ${Math.round(n).toLocaleString('en-PK')}`;

/** AI-style demand score 0-99 from views, inquiries, freshness and featured boost. */
export function demandScore(p: Property): number {
  const inquiryRate = p.views > 0 ? (p.inquiries / p.views) * 100 : 0;
  const raw = Math.min(40, p.views / 60) + Math.min(35, inquiryRate * 6)
    + Math.max(0, 15 - p.daysListed / 4) + (p.featured ? 10 : 0);
  return Math.max(1, Math.min(99, Math.round(raw)));
}
/** How well a property matches a buyer budget and bed requirement, 0-100. */
export function matchScore(p: Property, budget: number, beds: number): number {
  if (budget <= 0) return demandScore(p);
  const priceFit = p.price <= budget ? 55 : Math.max(0, 55 - ((p.price - budget) / budget) * 120);
  const bedFit = beds <= 0 ? 25 : p.beds >= beds ? 25 : Math.max(0, 25 - (beds - p.beds) * 10);
  return Math.min(100, Math.round(priceFit + bedFit + demandScore(p) * 0.2));
}
export const liveListings = (ps: Property[]) => ps.filter((p) => p.status === 'For Sale' || p.status === 'For Rent');
export const portfolioValue = (ps: Property[]) => liveListings(ps).reduce((s, p) => s + (p.status === 'For Rent' ? p.price * 12 : p.price), 0);
export const openDeals = (ds: Deal[]) => ds.filter((d) => d.stage !== 'Closed' && d.stage !== 'Lost');
export const pipelineValue = (ds: Deal[]) => openDeals(ds).reduce((s, d) => s + d.value, 0);
export const commissionOf = (d: Deal) => (d.value * d.commissionRate) / 100;
export const commissionEarned = (ds: Deal[]) => ds.filter((d) => d.stage === 'Closed').reduce((s, d) => s + commissionOf(d), 0);
export const commissionExpected = (ds: Deal[]) => openDeals(ds).reduce((s, d) => s + commissionOf(d), 0);
export const upcomingVisits = (vs: Visit[]) => vs.filter((v) => v.status === 'Scheduled');

/** Whole-website health 0-100: live inventory, demand, visit flow, deal progress, agent cover. */
export function platformScore(ps: Property[], vs: Visit[], ds: Deal[], as: Agent[]): number {
  const live = liveListings(ps).length;
  const inventory = Math.min(25, live * 2.5);
  const demand = live ? (liveListings(ps).reduce((s, p) => s + demandScore(p), 0) / live) * 0.25 : 0;
  const visitFlow = Math.min(20, upcomingVisits(vs).length * 4 + vs.filter((v) => v.status === 'Completed').length * 2);
  const dealFlow = Math.min(20, openDeals(ds).length * 3 + ds.filter((d) => d.stage === 'Closed').length * 4);
  const cover = Math.min(10, as.filter((a) => a.status === 'Active').length * 2);
  return Math.max(1, Math.min(100, Math.round(inventory + demand + visitFlow + dealFlow + cover)));
}
export const waLink = (phone: string, message: string) =>
  `https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
