import type { Agent, Deal, Property, Visit, WaLog } from './types';

// Sample data, clearly labelled in the UI. Replace with live listings in production.
export const seedProperties: Property[] = [
  { id: 'P-101', title: '10 Marla Designer House, DHA Phase 6', type: 'House', city: 'Lahore', area: 'DHA Phase 6', price: 48500000, beds: 5, baths: 6, size: '10 Marla', status: 'For Sale', agent: 'Fatima Noor', views: 2840, inquiries: 96, featured: true, daysListed: 12 },
  { id: 'P-102', title: '3 Bed Sea-Facing Apartment, Clifton Block 5', type: 'Apartment', city: 'Karachi', area: 'Clifton', price: 62000000, beds: 3, baths: 4, size: '2,400 sq ft', status: 'For Sale', agent: 'Bilal Ahmed', views: 2310, inquiries: 71, featured: true, daysListed: 18 },
  { id: 'P-103', title: '1 Kanal Corner House, F-7/2', type: 'House', city: 'Islamabad', area: 'F-7', price: 165000000, beds: 6, baths: 7, size: '1 Kanal', status: 'Under Offer', agent: 'Ayesha Qaisar', views: 1980, inquiries: 54, featured: true, daysListed: 25 },
  { id: 'P-104', title: '5 Marla Brand New House, Bahria Town Phase 8', type: 'House', city: 'Rawalpindi', area: 'Bahria Town', price: 21500000, beds: 3, baths: 4, size: '5 Marla', status: 'For Sale', agent: 'Usman Tariq', views: 1765, inquiries: 88, featured: false, daysListed: 9 },
  { id: 'P-105', title: '2 Bed Furnished Apartment, Gulberg III', type: 'Apartment', city: 'Lahore', area: 'Gulberg', price: 145000, beds: 2, baths: 2, size: '1,100 sq ft', status: 'For Rent', agent: 'Fatima Noor', views: 1420, inquiries: 63, featured: false, daysListed: 6 },
  { id: 'P-106', title: '10 Marla Residential Plot, DHA Phase 9 Prism', type: 'Plot', city: 'Lahore', area: 'DHA Phase 9', price: 19800000, beds: 0, baths: 0, size: '10 Marla', status: 'For Sale', agent: 'Hassan Raza', views: 1190, inquiries: 41, featured: false, daysListed: 31 },
  { id: 'P-107', title: '4 Bed Villa with Pool, Emaar Canyon Views', type: 'Villa', city: 'Islamabad', area: 'DHA Phase 5', price: 92000000, beds: 4, baths: 5, size: '14 Marla', status: 'For Sale', agent: 'Ayesha Qaisar', views: 1640, inquiries: 38, featured: true, daysListed: 21 },
  { id: 'P-108', title: 'Commercial Shop, Main Boulevard DHA', type: 'Commercial', city: 'Lahore', area: 'DHA Main Boulevard', price: 38000000, beds: 0, baths: 1, size: '450 sq ft', status: 'For Sale', agent: 'Hassan Raza', views: 860, inquiries: 22, featured: false, daysListed: 44 },
  { id: 'P-109', title: '3 Bed Apartment, Bahria Town Karachi Precinct 19', type: 'Apartment', city: 'Karachi', area: 'Bahria Town', price: 16500000, beds: 3, baths: 3, size: '1,650 sq ft', status: 'For Sale', agent: 'Bilal Ahmed', views: 1315, inquiries: 57, featured: false, daysListed: 14 },
  { id: 'P-110', title: '7 Marla House, Wapda City', type: 'House', city: 'Faisalabad', area: 'Wapda City', price: 17800000, beds: 4, baths: 4, size: '7 Marla', status: 'Sold', agent: 'Usman Tariq', views: 990, inquiries: 49, featured: false, daysListed: 52 },
  { id: 'P-111', title: '1 Kanal Plot, Bahria Enclave Sector C', type: 'Plot', city: 'Islamabad', area: 'Bahria Enclave', price: 26500000, beds: 0, baths: 0, size: '1 Kanal', status: 'For Sale', agent: 'Ayesha Qaisar', views: 1085, inquiries: 33, featured: false, daysListed: 27 },
  { id: 'P-112', title: 'Office Floor, Blue Area Jinnah Avenue', type: 'Commercial', city: 'Islamabad', area: 'Blue Area', price: 450000, beds: 0, baths: 2, size: '3,200 sq ft', status: 'For Rent', agent: 'Fatima Noor', views: 720, inquiries: 19, featured: false, daysListed: 16 },
];
export const seedAgents: Agent[] = [
  { id: 'A-1', name: 'Ayesha Qaisar', city: 'Islamabad', phone: '+92 371 3581114', dealsClosed: 34, rating: 5.0, status: 'Active' },
  { id: 'A-2', name: 'Fatima Noor', city: 'Lahore', phone: '+92 300 1234567', dealsClosed: 27, rating: 4.9, status: 'Active' },
  { id: 'A-3', name: 'Bilal Ahmed', city: 'Karachi', phone: '+92 321 2345678', dealsClosed: 22, rating: 4.8, status: 'Active' },
  { id: 'A-4', name: 'Usman Tariq', city: 'Rawalpindi', phone: '+92 333 3456789', dealsClosed: 19, rating: 4.7, status: 'Active' },
  { id: 'A-5', name: 'Hassan Raza', city: 'Lahore', phone: '+92 345 4567890', dealsClosed: 15, rating: 4.6, status: 'On Leave' },
];
export const seedVisits: Visit[] = [
  { id: 'V-1', property: '10 Marla Designer House, DHA Phase 6', client: 'Ahmed Raza', agent: 'Fatima Noor', date: '2027-01-02', time: '11:00', status: 'Scheduled', phone: '+92 300 9876543' },
  { id: 'V-2', property: '5 Marla Brand New House, Bahria Town Phase 8', client: 'Maryam Khan', agent: 'Usman Tariq', date: '2027-01-02', time: '13:30', status: 'Scheduled', phone: '+92 321 8765432' },
  { id: 'V-3', property: '4 Bed Villa with Pool, Emaar Canyon Views', client: 'Overseas Buyer - Dubai', agent: 'Ayesha Qaisar', date: '2027-01-03', time: '10:00', status: 'Scheduled', phone: '+971 50 1234567' },
  { id: 'V-4', property: '3 Bed Sea-Facing Apartment, Clifton Block 5', client: 'Sana Iqbal', agent: 'Bilal Ahmed', date: '2027-01-03', time: '16:00', status: 'Scheduled', phone: '+92 333 7654321' },
  { id: 'V-5', property: '2 Bed Furnished Apartment, Gulberg III', client: 'Ali Hamza', agent: 'Fatima Noor', date: '2026-12-31', time: '12:00', status: 'Completed', phone: '+92 345 6543210' },
  { id: 'V-6', property: '1 Kanal Plot, Bahria Enclave Sector C', client: 'Investor Group', agent: 'Ayesha Qaisar', date: '2026-12-30', time: '15:00', status: 'Completed', phone: '+92 300 5432109' },
];
export const seedDeals: Deal[] = [
  { id: 'D-1', property: '1 Kanal Corner House, F-7/2', buyer: 'Chaudhry Family', agent: 'Ayesha Qaisar', value: 158000000, stage: 'Registry', commissionRate: 1 },
  { id: 'D-2', property: '10 Marla Designer House, DHA Phase 6', buyer: 'Ahmed Raza', agent: 'Fatima Noor', value: 47200000, stage: 'Negotiation', commissionRate: 1 },
  { id: 'D-3', property: '3 Bed Sea-Facing Apartment, Clifton Block 5', buyer: 'Sana Iqbal', agent: 'Bilal Ahmed', value: 60500000, stage: 'Offer', commissionRate: 1 },
  { id: 'D-4', property: '5 Marla Brand New House, Bahria Town Phase 8', buyer: 'Maryam Khan', agent: 'Usman Tariq', value: 21000000, stage: 'Token', commissionRate: 1 },
  { id: 'D-5', property: '7 Marla House, Wapda City', buyer: 'Rana Shahid', agent: 'Usman Tariq', value: 17400000, stage: 'Closed', commissionRate: 1 },
  { id: 'D-6', property: '4 Bed Villa with Pool, Emaar Canyon Views', buyer: 'Overseas Buyer - Dubai', agent: 'Ayesha Qaisar', value: 90000000, stage: 'Inquiry', commissionRate: 1 },
];
export const seedWaLog: WaLog[] = [];
