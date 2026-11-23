import { SponsorBenefit, SponsorTier } from '../types';

export const sponsorBenefits: SponsorBenefit[] = [
  {
    title: 'Top Engineering Talent Recruitment',
    description: 'Direct access to high-performing engineering students, competitive coders, and hardware innovators from JIS College of Engineering.'
  },
  {
    title: 'Brand Visibility & IEEE Reach',
    description: 'Promote your brand logos across event banners, website, social media, IEEE newsletters, and participant certificates.'
  },
  {
    title: 'Product Demos & API Workshops',
    description: 'Host dedicated technology demonstrations, developer keynotes, or API challenges during flagship hackathons and workshops.'
  },
  {
    title: 'Industry-Academia Collaboration',
    description: 'Collaborate with faculty mentors on joint R&D projects, student internships, and capstone engineering challenges.'
  }
];

export const sponsorTiers: SponsorTier[] = [
  {
    id: 'tier-title',
    tierName: 'Title Sponsor',
    badgeColor: 'from-amber-400 to-yellow-600',
    benefits: [
      'Exclusive "Powered by [Sponsor Name]" naming rights on Flagship Hackathon',
      'Keynote speech slot at Opening & Closing ceremonies',
      'Dedicated booth space at JISCE Tech Hub for recruitment & demos',
      'Prominent logo placement on all posters, T-shirts, banners & website hero',
      'Custom track/problem statement creation for hackathon teams',
      'Full participant resume database access'
    ],
    idealFor: 'Tier 1 Tech Enterprises & Lead Technology Platforms'
  },
  {
    id: 'tier-platinum',
    tierName: 'Platinum Partner',
    badgeColor: 'from-cyan-400 to-blue-500',
    benefits: [
      'Co-sponsor status across major technical workshops & seminars',
      '15-minute product presentation slot during event technical sessions',
      'Logo on event backdrop, website, participant badges & social posts',
      'Distribute promotional materials, swag & trial credits to attendees',
      'Access to top hackathon winner profiles'
    ],
    idealFor: 'Cloud Providers, Hardware Firms & Software Solutions'
  },
  {
    id: 'tier-gold',
    tierName: 'Gold Sponsor',
    badgeColor: 'from-blue-500 to-indigo-600',
    benefits: [
      'Special category prize sponsor (e.g. Best Women in Tech, Best IoT Build)',
      'Logo display on website sponsor wall & event certificates',
      'Social media shoutouts & featured posts across IEEE JISCE channels',
      'Distribution of digital vouchers, merchandise, or swag'
    ],
    idealFor: 'Emerging Startups, Local Tech Agencies & EdTech Networks'
  }
];
