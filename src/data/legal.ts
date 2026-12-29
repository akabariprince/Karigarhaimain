type LegalSection = { heading: string; body: string };

const privacySections: LegalSection[] = [
  { heading: 'Information collected', body: 'We collect only the details needed to create accounts, process bookings, and provide support.' },
  { heading: 'Personal data', body: 'This includes your name, phone number, email, saved addresses, and profile details you choose to share.' },
  { heading: 'Identity documents', body: 'Provider KYC requires Aadhaar, PAN, professional profile, and bank account details for verification and payouts.' },
  { heading: 'Location', body: 'Location data is used to pin job sites, match nearby providers within 5–50 km, and show distance indicators.' },
  { heading: 'Payments & Wallet', body: 'Payment and payout transactions are processed securely for online checkout, invoices, refunds, and bank withdrawals.' },
  { heading: 'Communications', body: 'In-app chats, support tickets, and notifications are stored to coordinate jobs and resolve disputes.' },
  { heading: 'Security & Retention', body: 'We use access controls and encryption safeguards to protect records for operational and legal compliance.' },
  { heading: 'Contact information', body: 'Questions about privacy can be sent to hello@karigarhai.com or via the Contact page.' },
];

const termsSections: LegalSection[] = [
  { heading: 'Eligibility & Accounts', body: 'Users sign in via mobile number and 6-digit OTP and must provide accurate profile and location details.' },
  { heading: 'Marketplace Role', body: 'KarigarHai connects Customers with KYC-verified Service Providers, overseen by Platform Administration.' },
  { heading: 'Bidding & Negotiation', body: 'Providers submit itemized bids (labor, inspection fee, warranty); customers may negotiate or accept before checkout.' },
  { heading: 'Start OTP & Execution', body: 'Online checkout unlocks a 6-digit Start OTP which the customer shares on-site to begin work.' },
  { heading: 'Extra Materials & Completion', body: 'Mid-job extra material requests require customer approval. Completion photos must be reviewed and approved by the customer.' },
  { heading: 'Cancellations, Refunds & Disputes', body: 'Active requests may be cancelled or disputed in-app; refunds and disputes are reviewed using job logs, chats, and photos.' },
  { heading: 'Contact information', body: 'Questions about these terms can be sent to hello@karigarhai.com or via the Contact page.' },
];

const cookieSections: LegalSection[] = [
  { heading: 'Cookie overview', body: 'Cookies help the site remember sessions, language preferences (English, Hindi, Gujarati), and usability settings.' },
  { heading: 'Essential cookies', body: 'Required for basic navigation, authentication state, and security protections.' },
  { heading: 'Functional & Preference cookies', body: 'Remember display preferences and active service locations.' },
  { heading: 'Browser controls', body: 'You can clear or block cookies anytime in your browser settings.' },
];

export const legalPages: Record<string, { title: string; subtitle: string; sections: LegalSection[] }> = {
  '/privacy-policy': {
    title: 'Privacy Policy',
    subtitle:
      'How KarigarHai collects, verifies, stores, and protects personal, location, payment, and KYC records.',
    sections: privacySections,
  },
  '/terms-of-service': {
    title: 'Terms of Service',
    subtitle:
      'Marketplace rules governing Customer bookings, Provider KYC, Start OTP, extra materials, and dispute resolution.',
    sections: termsSections,
  },
  '/cookie-policy': {
    title: 'Cookie Policy',
    subtitle:
      'How KarigarHai uses essential and preference cookies for session security and multi-language settings.',
    sections: cookieSections,
  },
};
