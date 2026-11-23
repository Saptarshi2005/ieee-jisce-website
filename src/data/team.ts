import { FacultyMentor, TeamMember } from '../types';

export const facultyMentors: FacultyMentor[] = [
  {
    id: 'fac-counselor',
    name: 'Dr. Bikash Chandra Rout',
    designation: 'Professor & Head of Department',
    department: 'Electronics & Communication Engineering',
    ieeeRole: 'Branch Counselor, IEEE SB JISCE',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    message: 'Engineering is not just about solving equations; it is about applying technological innovation to uplift human lives. Our IEEE Student Branch provides a launchpad for young minds to excel globally.',
    researchFocus: ['Signal Processing', 'Wireless Communications', 'Embedded Systems'],
    linkedinUrl: 'https://www.linkedin.com/in/dr-bikash-rout-ieee',
    email: 'counselor.ieee@jisce.ac.in'
  },
  {
    id: 'fac-advisor-cs',
    name: 'Dr. Swati Banerjee',
    designation: 'Associate Professor',
    department: 'Computer Science & Engineering',
    ieeeRole: 'Faculty Advisor, IEEE Computer Society',
    photoUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80',
    message: 'Guiding students through hands-on hackathons and research paper writing builds the confidence needed to thrive in top research labs and global tech leaders.',
    researchFocus: ['Artificial Intelligence', 'Data Science', 'Zero-Trust Networks'],
    linkedinUrl: 'https://www.linkedin.com/in/swati-banerjee-jisce',
    email: 'swati.banerjee@jisce.ac.in'
  },
  {
    id: 'fac-advisor-ee',
    name: 'Prof. Sourav Chakraborty',
    designation: 'Assistant Professor',
    department: 'Electrical Engineering',
    ieeeRole: 'Faculty Advisor, IEEE PES Chapter',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    message: 'Fostering clean energy engineering and sustainable grid automation among engineering scholars.',
    researchFocus: ['Smart Grid Automation', 'Renewable Energy', 'Power Electronics'],
    linkedinUrl: 'https://www.linkedin.com/in/sourav-chakraborty-ee',
    email: 'sourav.ee@jisce.ac.in'
  }
];

export const teamMembers: TeamMember[] = [
  // 2025-2026 Executive Committee (Current)
  {
    id: 'tm-chair',
    name: 'Saptarshi Ghosh',
    role: 'Chairperson',
    roleGroup: 'Student Leadership',
    department: 'Computer Science & Engineering',
    yearOfStudy: '4th Year, B.Tech',
    academicYear: '2025-2026',
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
    bio: 'Passionate about full-stack systems and student community building. Leading IEEE SB JISCE towards national recognition.',
    linkedinUrl: 'https://www.linkedin.com/',
    githubUrl: 'https://github.com/',
    email: 'chair.ieee@jisce.ac.in',
    ieeeMemberId: '98451234',
    isArchived: false
  },
  {
    id: 'tm-vchair',
    name: 'Ananya Mukherjee',
    role: 'Vice Chairperson',
    roleGroup: 'Student Leadership',
    department: 'Electronics & Communication Engg',
    yearOfStudy: '4th Year, B.Tech',
    academicYear: '2025-2026',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    bio: 'Robotics enthusiast and IEEE WIE lead. Organizer of flagship hackathons and tech symposiums.',
    linkedinUrl: 'https://www.linkedin.com/',
    email: 'vchair.ieee@jisce.ac.in',
    ieeeMemberId: '98455678',
    isArchived: false
  },
  {
    id: 'tm-sec',
    name: 'Aritra Sen',
    role: 'Secretary',
    roleGroup: 'Executive Committee',
    department: 'Information Technology',
    yearOfStudy: '3rd Year, B.Tech',
    academicYear: '2025-2026',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    bio: 'Oversees operational logistics, official communications, and IEEE VTools event reporting.',
    linkedinUrl: 'https://www.linkedin.com/',
    email: 'sec.ieee@jisce.ac.in',
    isArchived: false
  },
  {
    id: 'tm-treasurer',
    name: 'Priyanka Das',
    role: 'Treasurer',
    roleGroup: 'Executive Committee',
    department: 'Electrical Engineering',
    yearOfStudy: '3rd Year, B.Tech',
    academicYear: '2025-2026',
    photoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    bio: 'Manages financial budgets, sponsorship accounts, and event venue allocations.',
    linkedinUrl: 'https://www.linkedin.com/',
    email: 'treasurer.ieee@jisce.ac.in',
    isArchived: false
  },

  // Chapter Leads (2025-2026)
  {
    id: 'tm-cs-lead',
    name: 'Rohit Dutta',
    role: 'IEEE Computer Society Chair',
    roleGroup: 'Core Team',
    department: 'Computer Science & Engineering',
    yearOfStudy: '3rd Year, B.Tech',
    academicYear: '2025-2026',
    photoUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80',
    bio: 'AI researcher and competitive coder. Hosts weekly DSA and Machine Learning sessions.',
    linkedinUrl: 'https://www.linkedin.com/',
    isArchived: false
  },
  {
    id: 'tm-ras-lead',
    name: 'Sayan Majumder',
    role: 'IEEE Robotics Chapter Lead',
    roleGroup: 'Core Team',
    department: 'Electronics & Communication Engg',
    yearOfStudy: '3rd Year, B.Tech',
    academicYear: '2025-2026',
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    bio: 'Embedded Systems Developer & PCB Designer. Captain of JISCE Autonomous Rover team.',
    linkedinUrl: 'https://www.linkedin.com/',
    isArchived: false
  },
  {
    id: 'tm-wie-lead',
    name: 'Deblina Roy',
    role: 'IEEE WIE Affinity Lead',
    roleGroup: 'Core Team',
    department: 'Information Technology',
    yearOfStudy: '3rd Year, B.Tech',
    academicYear: '2025-2026',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    bio: 'Promoting female representation in engineering & cybersecurity research.',
    linkedinUrl: 'https://www.linkedin.com/',
    isArchived: false
  },
  {
    id: 'tm-web-lead',
    name: 'Subham Ghosh',
    role: 'Webmaster & Media Lead',
    roleGroup: 'Core Team',
    department: 'Computer Science & Engineering',
    yearOfStudy: '3rd Year, B.Tech',
    academicYear: '2025-2026',
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    bio: 'Full-stack UI designer & developer. Maintains the official IEEE JISCE digital platform.',
    linkedinUrl: 'https://www.linkedin.com/',
    isArchived: false
  },

  // 2024-2025 Archived Committee Records
  {
    id: 'tm-past-chair',
    name: 'Soumyadeep Roy',
    role: 'Former Chairperson',
    roleGroup: 'Student Leadership',
    department: 'Computer Science & Engineering',
    yearOfStudy: 'Alumnus (Graduated 2025)',
    academicYear: '2024-2025',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    bio: 'Spearheaded the 2024 IEEE Regional SB accreditation and state hackathon victories.',
    linkedinUrl: 'https://www.linkedin.com/',
    isArchived: true
  },
  {
    id: 'tm-past-vchair',
    name: 'Rishita Paul',
    role: 'Former Vice Chairperson',
    roleGroup: 'Student Leadership',
    department: 'Electronics & Communication Engg',
    yearOfStudy: 'Alumna (Graduated 2025)',
    academicYear: '2024-2025',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    bio: 'Pioneered the women in STEM school outreach initiative in Nadia district.',
    linkedinUrl: 'https://www.linkedin.com/',
    isArchived: true
  },
  {
    id: 'tm-past-sec',
    name: 'Tanmay Karmakar',
    role: 'Former Secretary',
    roleGroup: 'Executive Committee',
    department: 'Information Technology',
    yearOfStudy: 'Alumnus (Graduated 2025)',
    academicYear: '2024-2025',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    bio: 'Coordinated VTools reporting and membership drive growth of over 100 members.',
    linkedinUrl: 'https://www.linkedin.com/',
    isArchived: true
  }
];
