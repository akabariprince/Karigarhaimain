export type GuideServiceCategory = {
  name: string;
  subcategories: string[];
  pricingModes: string;
  urgencyNote: string;
};

export const guideServiceCategories: GuideServiceCategory[] = [
  {
    name: 'Electrician',
    subcategories: ['AC Repair & Servicing', 'Fan Repair & Installation', 'Short Circuit Repair', 'Switchboard & Wiring'],
    pricingModes: 'Fixed · Hourly',
    urgencyNote: 'Supports Emergency & Today slots',
  },
  {
    name: 'Plumbing',
    subcategories: ['Pipe Leakage Fix', 'Tap & Mixer Setup', 'Bathroom Fitting', 'Water Tank & Motor'],
    pricingModes: 'Fixed · Hourly',
    urgencyNote: 'Same-day & Emergency ready',
  },
  {
    name: 'Appliance Repair',
    subcategories: ['Washing Machine', 'Refrigerator & Freezer', 'Microwave & Chimney', 'RO Water Purifier'],
    pricingModes: 'Fixed · Inspection + Repair',
    urgencyNote: 'Warranty & parts approval',
  },
  {
    name: 'Painter',
    subcategories: ['Interior Wall Painting', 'Exterior Weathercoat', 'Waterproofing', 'Texture & Touch-ups'],
    pricingModes: 'Fixed · Daily',
    urgencyNote: 'Flexible & Scheduled',
  },
  {
    name: 'Carpenter',
    subcategories: ['Furniture Repair', 'Door & Lock Fitting', 'Modular Kitchen Fix', 'Custom Woodwork'],
    pricingModes: 'Fixed · Hourly · Daily',
    urgencyNote: 'Photo-based quotes',
  },
  {
    name: 'Home Cleaning',
    subcategories: ['Deep Home Cleaning', 'Kitchen & Bath Sanitization', 'Sofa & Carpet Care', 'Move-in Cleanup'],
    pricingModes: 'Fixed',
    urgencyNote: 'Verified team slots',
  },
  {
    name: 'AC & Cooling',
    subcategories: ['Split & Window AC Service', 'Gas Refill & Leak Check', 'PCB & Compressor Repair', 'Uninstallation'],
    pricingModes: 'Fixed · Inspection',
    urgencyNote: 'Peak-season priority',
  },
  {
    name: 'Mason & Civil',
    subcategories: ['Tile & Flooring Repair', 'Plaster & Crack Fill', 'False Ceiling Patch', 'Waterproofing'],
    pricingModes: 'Fixed · Daily',
    urgencyNote: 'Multi-day progress tracking',
  },
  {
    name: 'Welder & Fabrication',
    subcategories: ['Gate & Grill Repair', 'Railing & Shed Work', 'Hinge & Latch Welding'],
    pricingModes: 'Fixed · Hourly',
    urgencyNote: 'On-site inspection',
  },
  {
    name: 'Pest Control',
    subcategories: ['Cockroach & Ant Control', 'Termite Treatment', 'Mosquito & Bedbug Care'],
    pricingModes: 'Fixed',
    urgencyNote: 'Scheduled slots',
  },
  {
    name: 'Gardener & Outdoor',
    subcategories: ['Lawn Maintenance', 'Planting & Pruning', 'Terrace Garden Setup'],
    pricingModes: 'Hourly · Daily',
    urgencyNote: 'Flexible scheduling',
  },
  {
    name: 'Solar & Inverter',
    subcategories: ['Inverter & Battery Setup', 'Solar Panel Cleaning', 'Backup Wiring Check'],
    pricingModes: 'Fixed · Inspection',
    urgencyNote: 'Certified technicians',
  },
];

export const providerOnboardingSteps = [
  {
    step: '01',
    title: 'Personal Details',
    detail: 'Verify your mobile number with a 6-digit OTP and add your full name, profile photo, and contact details.',
  },
  {
    step: '02',
    title: 'Professional Profile',
    detail: 'Set your primary trade, specific skills, years of experience, short bio, and standard inspection/visiting fee.',
  },
  {
    step: '03',
    title: 'Work Preferences',
    detail: 'Choose your travel radius (5–50 km presets: 10, 20, 30, 50 km), city/nearby scope, and weekly Morning/Afternoon/Evening slots.',
  },
  {
    step: '04',
    title: 'Aadhaar Verification',
    detail: 'Enter your Aadhaar details and upload clear document images for identity verification.',
  },
  {
    step: '05',
    title: 'PAN Card Verification',
    detail: 'Enter your PAN number and upload your PAN card image for tax & compliance checks.',
  },
  {
    step: '06',
    title: 'Bank Account Details',
    detail: 'Add account holder name, account number, and IFSC code so payouts settle directly to your bank.',
  },
  {
    step: '07',
    title: 'Admin KYC Review',
    detail: 'Platform administrators review your submission. Once approved, job discovery, bidding, and withdrawals unlock immediately.',
  },
];

export type CategorizedFaq = {
  category: string;
  items: { q: string; a: string }[];
};

export const categorizedFaqs: CategorizedFaq[] = [
  {
    category: 'Onboarding & Account',
    items: [
      {
        q: 'How do I sign in to KarigarHai?',
        a: 'Choose whether you want to continue as a Customer or Service Provider on the Welcome screen, enter your mobile number, and verify with a 6-digit OTP.',
      },
      {
        q: 'Which languages are available in the app?',
        a: 'Both Customers and Service Providers can switch the app language anytime between English, Hindi, and Gujarati in Settings.',
      },
      {
        q: 'Can I save multiple addresses like home and office?',
        a: 'Yes. Customers can save multiple addresses on the map, switch their active service location anytime, or pin a completely different address when posting a job.',
      },
    ],
  },
  {
    category: 'Posting Jobs & Quotes',
    items: [
      {
        q: 'What are the 5 steps to post a service request?',
        a: '1) Choose Category & specific service, 2) Add Job Details, photos & urgency (Flexible, This Week, Today, or Emergency), 3) Set Fixed/Hourly/Daily budget & schedule, 4) Pin exact Service Location on the map, and 5) Review & Submit to receive a unique Job ID.',
      },
      {
        q: 'What information is shown in a provider quote?',
        a: 'Every quote displays a full breakdown of labor cost, inspection fee, total quote amount, warranty offered, provider rating, availability date/time, and a proposal note.',
      },
      {
        q: 'Can I negotiate the price before accepting a bid?',
        a: 'Yes. If you want revised pricing or terms, you can send a negotiation request or chat directly with the provider, then review their revised quote before accepting.',
      },
    ],
  },
  {
    category: 'Start OTP, Materials & Completion',
    items: [
      {
        q: 'How does the 6-digit Start OTP work?',
        a: 'Completing online payment checkout unlocks a unique 6-digit Start OTP in Job Progress. Share it with the provider only when they arrive at your location so they can enter it to officially start the job.',
      },
      {
        q: 'What if extra parts or materials are needed mid-job?',
        a: 'The provider sends an Extra Material Request with item details and cost. You can review and approve or decline it directly in the app—no surprise charges.',
      },
      {
        q: 'How do I confirm that work is completed properly?',
        a: 'When finished, the provider uploads after-work completion photos and notes, moving the job to Approval Pending. Once you inspect and approve the photos, you can rate and review the provider.',
      },
    ],
  },
  {
    category: 'Payments, Invoices & Support',
    items: [
      {
        q: 'Do I receive an invoice for my booking?',
        a: 'Yes. Every paid booking generates an itemized invoice showing the invoice number, paid status badge, service & provider details, payment method, and labor/fee breakdown—ready to print or save as PDF.',
      },
      {
        q: 'How do cancellations, refunds, and disputes work?',
        a: 'You can cancel an active request if plans change, track refund status in your Wallet & Transactions, or raise a dispute / support ticket linked directly to that job.',
      },
    ],
  },
  {
    category: 'For Service Providers',
    items: [
      {
        q: 'How do providers get approved to bid on jobs?',
        a: 'Providers complete Personal Details, Professional Profile, Work Preferences (5–50 km radius & weekly schedule), Aadhaar, PAN, and Bank Account details. An Administrator reviews and approves the KYC application.',
      },
      {
        q: 'How do providers find nearby jobs and get paid?',
        a: 'Find Jobs shows open requests within your configured 5–50 km radius with exact km distance indicators (e.g., 3.7 km away). After completion approval, withdrawable earnings can be requested directly to your verified bank account.',
      },
    ],
  },
];

export type BlogPost = {
  slug: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  takeaways: string[];
};

export const blogArticles: BlogPost[] = [
  {
    slug: '5-step-job-posting-guide',
    category: 'Customer Guide',
    readTime: '3 min read',
    title: 'How to Write a 5-Step Service Request That Gets Faster, Better Bids',
    excerpt:
      'Uploading clear photos, picking the right urgency tag (Flexible to Emergency), and pinning your exact GPS location helps nearby karigars quote accurately.',
    takeaways: [
      'Include 2–3 clear photos of the issue so providers can estimate parts.',
      'Choose Fixed, Hourly, or Daily pricing based on the scope of work.',
      'Use the map pin if the job site differs from your saved home address.',
    ],
  },
  {
    slug: 'start-otp-and-photo-approval',
    category: 'Trust & Safety',
    readTime: '4 min read',
    title: 'Start OTP & Completion Photos: How Every Home Visit Stays Accountable',
    excerpt:
      'Why KarigarHai locks job start behind a 6-digit Start OTP and requires after-service photo inspection before final sign-off.',
    takeaways: [
      'Your 6-digit Start OTP is unlocked only after secure online checkout.',
      'Providers log progress updates and send extra material requests for your approval.',
      'Completion photos give visual proof before you submit your rating and review.',
    ],
  },
  {
    slug: 'provider-radius-and-schedule',
    category: 'For Karigars',
    readTime: '3 min read',
    title: 'Optimizing Your 5–50 KM Radius & Weekly Availability Slots',
    excerpt:
      'How using 10, 20, 30, or 50 km radius presets and Morning/Afternoon/Evening slots keeps your schedule full without long commutes.',
    takeaways: [
      'Toggle Morning (9–12), Afternoon (12–4), and Evening (4–7) slots per day.',
      'Filter Find Jobs by distance, Fixed vs Hourly mode, and urgency.',
      'Keep your inspection fee and warranty terms clear in every bid.',
    ],
  },
  {
    slug: 'comparing-quotes-and-negotiation',
    category: 'Smart Hiring',
    readTime: '3 min read',
    title: 'Comparing Quotes Beyond Price: Inspection Fees, Warranty & Ratings',
    excerpt:
      'Learn how to read itemized quote breakdowns and use in-app negotiation when you need revised terms or timelines.',
    takeaways: [
      'Check labor cost vs inspection fee side by side.',
      'Review the provider’s completed work portfolio and public ratings.',
      'Use one-on-one chat to confirm arrival windows before checkout.',
    ],
  },
  {
    slug: 'itemized-invoices-and-wallet',
    category: 'Payments',
    readTime: '2 min read',
    title: 'Tracking Wallet Transactions, Refunds & Itemized PDF Invoices',
    excerpt:
      'Where to find your paid status badges, download PDF invoices for home or business records, and monitor refund status.',
    takeaways: [
      'Every completed booking generates an itemized invoice with payment method.',
      'Wallet filters help track payments and refunds in one view.',
      'Raise a job-linked support ticket anytime from Help & Support.',
    ],
  },
  {
    slug: 'kyc-verification-for-tradespeople',
    category: 'For Karigars',
    readTime: '4 min read',
    title: 'Preparing Your Aadhaar, PAN & Bank Details for Fast KYC Approval',
    excerpt:
      'A checklist for skilled technicians to pass Admin KYC verification on the first attempt and unlock bidding.',
    takeaways: [
      'Ensure Aadhaar and PAN photos are sharp and match your profile name.',
      'Double-check your IFSC and bank account number for smooth payouts.',
      'If rejected, read the exact admin feedback and resubmit corrected details.',
    ],
  },
];
