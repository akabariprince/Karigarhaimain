import {
  Building2,
  Drill,
  Hammer,
  Paintbrush,
  ShieldCheck,
  Sparkles,
  Waves,
  Wrench,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { siteMedia } from './media';

type IconType = ComponentType<{ className?: string }>;

export const statItems = [
  '5–50 KM Smart Match Radius',
  'Aadhaar & PAN KYC Verified',
  '6-Digit Start OTP Security',
  'After-Work Photo Approval',
  'Itemized PDF Invoices',
  'English · Hindi · Gujarati',
];

export const categoryItems: {
  label: string;
  subcategories: string;
  tag: string;
  image: string;
  icon: IconType;
}[] = [
  {
    label: 'Electrician',
    subcategories: 'Short circuit repair, fan & switchboard, wiring',
    tag: 'Most booked',
    image: siteMedia.electrician,
    icon: Sparkles,
  },
  {
    label: 'Plumber',
    subcategories: 'Leakage fix, pipe fitting, bathroom & tap setup',
    tag: 'Same-day',
    image: siteMedia.plumber,
    icon: Waves,
  },
  {
    label: 'AC & Appliance',
    subcategories: 'AC repair, gas refill, washing machine & fridge',
    tag: 'Seasonal',
    image: siteMedia.electrician,
    icon: Drill,
  },
  {
    label: 'Painter',
    subcategories: 'Interior walls, waterproofing, texture & touch-ups',
    tag: 'Fixed / Daily',
    image: siteMedia.painter,
    icon: Paintbrush,
  },
  {
    label: 'Carpenter',
    subcategories: 'Furniture repair, door locks, modular fittings',
    tag: 'Custom quote',
    image: siteMedia.painter,
    icon: Hammer,
  },
  {
    label: 'Home Cleaner',
    subcategories: 'Deep cleaning, kitchen & bath sanitization',
    tag: 'Verified crew',
    image: siteMedia.cleaner,
    icon: ShieldCheck,
  },
  {
    label: 'Gardener',
    subcategories: 'Lawn care, pruning, terrace garden upkeep',
    tag: 'Flexible',
    image: siteMedia.gardener,
    icon: Wrench,
  },
  {
    label: 'Commercial & More',
    subcategories: 'Office maintenance, solar & multi-day projects',
    tag: '20+ trades',
    image: siteMedia.team,
    icon: Building2,
  },
];

export const featureItems = [
  '5-step job posting with photos, urgency & exact GPS map pin',
  'Compare nearby bids with labor, inspection fee & warranty breakdown',
  'Negotiate price & terms directly before accepting a quote',
  'Online checkout unlocks your unique 6-digit Start OTP',
  'Approve extra material requests & after-service photos before payout',
  'Available in English, Hindi, and Gujarati with live ticket support',
];

export const postRequestSteps = [
  {
    step: '01',
    title: 'Choose Category',
    detail: 'Pick your trade and specific service like AC Repair, Fan Repair, or Short Circuit.',
  },
  {
    step: '02',
    title: 'Job Details & Photos',
    detail: 'Describe the issue, upload photos, and set urgency: Flexible, This Week, Today, or Emergency.',
  },
  {
    step: '03',
    title: 'Budget & Schedule',
    detail: 'Choose Fixed, Hourly, or Daily pricing, estimated duration, preferred date, and time slot.',
  },
  {
    step: '04',
    title: 'Pin Exact Location',
    detail: 'Search an address, use GPS, or drag the map pin to set the exact job site.',
  },
  {
    step: '05',
    title: 'Review & Publish',
    detail: 'Verify every detail on one summary screen and publish to get a unique Job ID.',
  },
];

export const lifecycleStages = [
  {
    stage: '01',
    title: 'Post Request',
    actor: 'Customer',
    summary: 'Select category, upload photos, set Fixed/Hourly/Daily budget, pin exact map location, and publish.',
    highlight: 'Unique Job ID generated',
  },
  {
    stage: '02',
    title: 'Discover & Bid',
    actor: 'Service Provider',
    summary: 'Nearby verified providers within 5–50 km see distance indicators (e.g. 3.7 km away) and send itemized bids.',
    highlight: 'Labor + inspection + warranty',
  },
  {
    stage: '03',
    title: 'Compare, Negotiate & Pay',
    actor: 'Customer',
    summary: 'Compare ratings and quotes, request a price revision or chat, accept a bid, and complete secure online checkout.',
    highlight: 'Unlocks 6-digit Start OTP',
  },
  {
    stage: '04',
    title: 'On-Site Start OTP',
    actor: 'Both',
    summary: 'Customer shares the 6-digit Start OTP from Job Progress; the provider enters it on arrival to start work.',
    highlight: 'Verified on-site check-in',
  },
  {
    stage: '05',
    title: 'Live Progress & Materials',
    actor: 'Both',
    summary: 'Coordinate via 1-on-1 chat, track daily updates, and approve or decline any extra material requests mid-job.',
    highlight: 'Zero surprise billing',
  },
  {
    stage: '06',
    title: 'Completion Photo Approval',
    actor: 'Both',
    summary: 'Provider uploads after-work completion photos; customer inspects and approves before final sign-off.',
    highlight: 'Visual proof of work',
  },
  {
    stage: '07',
    title: 'Invoice, Review & Payout',
    actor: 'Both',
    summary: 'Customer gets an itemized PDF invoice and leaves a review; provider withdraws earnings to their verified bank.',
    highlight: 'Direct bank settlement',
  },
];

export const roleHighlights = {
  customer: {
    badge: 'For Customers',
    title: 'Hire with total clarity from first photo to PDF invoice.',
    description:
      'Post a request in 5 guided steps, compare nearby bids with transparent inspection fees, negotiate directly, and stay protected with Start OTP and photo approval.',
    bullets: [
      'Saved addresses & GPS map pinning for any home or office job',
      'Quote breakdown: labor cost, inspection fee, warranty & availability',
      'Mid-job extra material approvals — approve or decline before spending',
      'Wallet, refund tracking, itemized PDF invoices & dispute support',
    ],
    ctaLabel: 'Explore Customer Flow',
    ctaHref: '/how-it-works',
  },
  provider: {
    badge: 'For Service Providers',
    title: 'Control your radius, weekly schedule, bids, and bank payouts.',
    description:
      'Complete Aadhaar, PAN, and bank KYC once. Discover jobs within your 5–50 km radius with exact distance tags, submit bids, and withdraw earnings directly.',
    bullets: [
      'Service area presets (10, 20, 30, 50 km) + city & nearby scope',
      'Weekly availability slots: Morning (9–12), Afternoon (12–4), Evening (4–7)',
      'Bid management across Active, Accepted & Rejected tabs with revision history',
      'Withdrawable earnings balance & full payout history to verified bank',
    ],
    ctaLabel: 'Join as a Provider',
    ctaHref: '/for-professionals',
  },
  admin: {
    badge: 'Platform Governance',
    title: 'Every KYC check, dispute, and payout overseen by Admin.',
    description:
      'A dedicated 2FA-secured operations portal keeps the marketplace clean—verifying provider documents, moderating disputes, and tracking city-level health.',
    bullets: [
      'Provider KYC queue: Aadhaar, PAN & bank verification with rejection feedback',
      'Support & dispute resolution desk linked directly to active jobs',
      'Real-time revenue, commission & provider payout settlement tracking',
      'Category, city & WhatsApp Business broadcast management',
    ],
    ctaLabel: 'Trust & Safety',
    ctaHref: '/trust-and-safety',
  },
} as const;

export const faqPreviewItems = [
  {
    q: 'How do I post a service request and get quotes?',
    a: 'Use the 5-step flow: pick a category, add job details & photos with urgency, choose Fixed/Hourly/Daily budget, pin your exact location on the map, and submit. Nearby verified providers within your area will send itemized bids.',
  },
  {
    q: 'How are service providers verified on KarigarHai?',
    a: 'Every provider completes a guided multi-step onboarding including professional trade profile, Aadhaar verification, PAN card verification, and bank account details—reviewed and approved by an Administrator before they can bid.',
  },
  {
    q: 'What is the 6-digit Start OTP and why does it matter?',
    a: 'Once you accept a quote and complete online checkout, your job unlocks a unique 6-digit Start OTP. Share it with the provider only when they arrive on-site so work officially begins.',
  },
  {
    q: 'What happens if extra parts or materials are needed mid-job?',
    a: 'Providers cannot add surprise charges. They submit an Extra Material Request with item details and cost, which you can review and approve or decline directly from your job screen.',
  },
  {
    q: 'Which languages does the app support?',
    a: 'Customers and Service Providers can switch app language anytime between English, Hindi, and Gujarati in Settings.',
  },
];

export const blogHighlights = [
  {
    tag: 'Booking Guide',
    title: 'Fixed, Hourly, or Daily: Choosing the Right Budget Mode',
    summary: 'How to pick the right pricing style and urgency tag so nearby karigars send accurate quotes.',
  },
  {
    tag: 'Safety & OTP',
    title: 'Why Start OTP & Completion Photos Protect Every Home Visit',
    summary: 'A closer look at on-site check-ins, extra material approvals, and itemized PDF invoices.',
  },
  {
    tag: 'For Karigars',
    title: 'Setting Your 5–50 KM Radius & Weekly Slots for More Jobs',
    summary: 'How service area presets and Morning, Afternoon & Evening slots help providers win local bids.',
  },
];
