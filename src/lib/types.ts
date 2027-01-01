export type PropertyStatus = 'For Sale' | 'For Rent' | 'Under Offer' | 'Sold' | 'Rented';
export type PropertyType = 'House' | 'Apartment' | 'Plot' | 'Commercial' | 'Villa';
export interface Property {
  id: string; title: string; type: PropertyType; city: string; area: string;
  price: number; beds: number; baths: number; size: string;
  status: PropertyStatus; agent: string; views: number; inquiries: number;
  featured: boolean; daysListed: number;
}
export interface Agent {
  id: string; name: string; city: string; phone: string;
  dealsClosed: number; rating: number; status: 'Active' | 'On Leave';
}
export type VisitStatus = 'Scheduled' | 'Completed' | 'Cancelled' | 'No Show';
export interface Visit {
  id: string; property: string; client: string; agent: string;
  date: string; time: string; status: VisitStatus; phone: string;
}
export type DealStage = 'Inquiry' | 'Negotiation' | 'Offer' | 'Token' | 'Registry' | 'Closed' | 'Lost';
export interface Deal {
  id: string; property: string; buyer: string; agent: string;
  value: number; stage: DealStage; commissionRate: number;
}
export interface WaLog { id: string; to: string; template: string; message: string; at: string; }
export type Tab = 'Overview' | 'Properties' | 'Agents' | 'Visits' | 'Deals' | 'Analytics' | 'WhatsApp';
