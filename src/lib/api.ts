export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
export const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || '';

export const INTEREST_OPTIONS = [
  'AI & Technology Services',
  'Software Development',
  'Website Development',
  'Upcoming Products',
  'Business Collaboration',
  'General Enquiry',
] as const;

export const LEAD_STATUSES = [
  'New',
  'Contacted',
  'In Progress',
  'Follow-up',
  'Converted',
  'Closed',
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export interface LeadItem {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  company_name: string;
  interest_type: string;
  service_required: string;
  message: string;
  status: LeadStatus;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

export interface LeadStats {
  total: number;
  New: number;
  Contacted: number;
  'In Progress': number;
  'Follow-up': number;
  Converted: number;
  Closed: number;
}

export const TESTIMONIAL_STATUSES = [
  'Pending',
  'Approved',
  'Published',
  'Unpublished',
  'Rejected',
] as const;

export type TestimonialStatus = (typeof TESTIMONIAL_STATUSES)[number];

export interface TestimonialItem {
  id: string;
  customer_name: string;
  company_name: string;
  designation: string;
  rating: number;
  review: string;
  photo_url: string;
  status: TestimonialStatus;
  featured: boolean;
  email?: string;
  consent?: boolean;
  created_at: string;
  updated_at: string;
}

export interface TestimonialStats {
  total: number;
  Pending: number;
  Approved: number;
  Published: number;
  Unpublished: number;
  Rejected: number;
  featured: number;
}
