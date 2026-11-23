import { SiteConfig } from '../types';

export const siteConfig: SiteConfig = {
  branchName: "IEEE Student Branch",
  parentInstitute: "JIS College of Engineering",
  location: "Kalyani, West Bengal, India",
  ieeeRegion: "Region 10 (Asia-Pacific)",
  ieeeSection: "Kolkata Section",
  establishedYear: "2018",
  tagline: "Connecting Students Through Technology, Innovation, Leadership and Professional Development.",
  description: "The IEEE Student Branch at JIS College of Engineering (JISCE) serves as a vibrant technological hub empowering students through hands-on technical workshops, national hackathons, research avenues, and expert seminars under the world's largest professional technical organization.",
  logoUrl: "/images/ieee-jisce-logo.png",
  
  // Easily editable impact statistics for the IEEE SB team
  stats: [
    {
      id: 'stat-members',
      label: 'ACTIVE STUDENT MEMBERS',
      value: '120+',
      subtext: 'Engaged across multiple technical domains',
      iconName: 'Users'
    },
    {
      id: 'stat-events',
      label: 'TECHNICAL EVENTS HELD',
      value: '45+',
      subtext: 'Workshops, hackathons & expert talks',
      iconName: 'Calendar'
    },
    {
      id: 'stat-participants',
      label: 'EVENT PARTICIPANTS',
      value: '2500+',
      subtext: 'From JISCE and colleges nationwide',
      iconName: 'Award'
    },
    {
      id: 'stat-chapters',
      label: 'SOCIETY CHAPTERS',
      value: '4',
      subtext: 'Specialized IEEE student chapters & WIE',
      iconName: 'Cpu'
    }
  ],

  socialLinks: {
    linkedin: "https://www.linkedin.com/company/ieee-student-branch-jisce/",
    instagram: "https://www.instagram.com/ieee_jisce/",
    facebook: "https://www.facebook.com/IEEEJISCE/",
    youtube: "https://www.youtube.com/@IEEE_JISCE",
    github: "https://github.com/ieee-jisce"
  },

  contactInfo: {
    email: "ieee.sb@jisce.ac.in",
    phone: "+91 33 2582 2865 / +91 98765 43210",
    address: "IEEE Student Branch Office, Block A, JIS College of Engineering",
    campusLocation: "Block A, Room 302, JIS College of Engineering, Block A, Phase III, Kalyani, Nadia, West Bengal - 741235",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3675.2917631985797!2d88.4357497761066!3d22.97628861868516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f8952b662e0329%3A0x884bf05b6fa72e5!2sJIS%20College%20of%20Engineering!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
  }
};
