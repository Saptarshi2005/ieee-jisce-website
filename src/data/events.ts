import { EventItem } from '../types';

export const featuredEvent: EventItem = {
  id: 'featured-hack-2026',
  title: 'HACK-Innovate 2026: National Flagship Hackathon',
  category: 'HACKATHONS',
  date: 'October 18 - 19, 2026',
  time: '09:00 AM IST (36 Hours Non-Stop)',
  venue: 'JISCE Main Auditorium & Tech Hub, Kalyani',
  isUpcoming: true,
  isFeatured: true,
  shortDescription: 'A premier 36-hour national inter-college hackathon hosted by IEEE Student Branch JISCE focusing on AI for Social Good, IoT & Smart Cities, and Clean Tech solutions.',
  fullDescription: 'HACK-Innovate 2026 is the flagship annual hackathon of the IEEE Student Branch JIS College of Engineering. Bringing together over 300+ developers, innovators, and thinkers from across India, teams will build real-world working prototypes to solve industry challenges. Includes 1-on-1 mentorship from industry veterans, free food & swag, and prize pool worth ₹1,50,000+.',
  posterUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
  organizedBy: 'IEEE Student Branch JISCE & IEEE Computer Society Chapter',
  speaker: {
    name: 'Dr. Ananya Ray',
    title: 'Principal AI Researcher & IEEE Senior Member',
    organization: 'Global Tech Innovations'
  },
  registrationUrl: 'https://forms.gle/ieeeJisceHack2026',
  registrationOpen: true,
  capacity: '50 Teams (Max 4 Members/Team)',
  prerequisites: [
    'Open to all undergraduate & postgraduate engineering students',
    'Laptops with required SDKs pre-installed',
    'Valid student ID card required'
  ],
  highlights: [
    '₹1.5 Lakh Total Cash Prize & Certificates',
    'Direct Incubation Support for top 3 teams',
    'IEEE Region 10 Mentorship Session',
    'Free Food, Swag Bags & Networking Dinner'
  ]
};

export const eventsData: EventItem[] = [
  featuredEvent,
  {
    id: 'evt-ai-workshop',
    title: 'Generative AI & LLM Fine-Tuning Hands-On Workshop',
    category: 'WORKSHOPS',
    date: 'November 05, 2026',
    time: '10:00 AM - 04:00 PM IST',
    venue: 'Computer Lab 3, Department of CSE, JISCE',
    isUpcoming: true,
    shortDescription: 'Comprehensive hands-on workshop covering transformer architectures, LoRA fine-tuning, and building Retrieval-Augmented Generation (RAG) agents.',
    fullDescription: 'Learn to build and deploy custom Domain LLMs using PyTorch, Hugging Face, and LangChain. Participants will build a live full-stack RAG application from scratch.',
    posterUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    organizedBy: 'IEEE Computer Society Chapter JISCE',
    speaker: {
      name: 'Prof. Debashis Saha',
      title: 'Senior IEEE Member & Data Science Lead',
      organization: 'Tech-Vision Labs'
    },
    registrationUrl: 'https://forms.gle/genAiWorkshopJisce',
    registrationOpen: true,
    capacity: '60 Seats (First Come First Served)'
  },
  {
    id: 'evt-robotics-bot',
    title: 'RoboQuest: Line Follower & Maze Solver Competition',
    category: 'COMPETITIONS',
    date: 'November 22, 2026',
    time: '11:00 AM - 05:00 PM IST',
    venue: 'Central Quadrangle, JISCE Campus',
    isUpcoming: true,
    shortDescription: 'Autonomous robotics league testing speed, precision sensors, and PID control algorithms across intricate maze track layouts.',
    fullDescription: 'RoboQuest challenges student teams to build autonomous micro-controller bots capable of executing real-time line detection and maze navigation. High school and college teams are welcome.',
    posterUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
    organizedBy: 'IEEE Robotics & Automation Society (RAS)',
    registrationUrl: 'https://forms.gle/roboQuestJisce',
    registrationOpen: true,
    capacity: '30 Teams'
  },
  {
    id: 'evt-wie-symposium',
    title: 'Women Leaders in DeepTech & Quantum Computing',
    category: 'SEMINARS',
    date: 'December 10, 2026',
    time: '02:00 PM - 05:00 PM IST',
    venue: 'Seminar Hall 1, JIS College of Engineering',
    isUpcoming: true,
    shortDescription: 'Distinguished lecture series celebrating women scientists pioneering quantum algorithms, VLSI design, and photonics.',
    fullDescription: 'Jointly organized by IEEE WIE JISCE, featuring keynote addresses, panel discussions on career advancement, and networking high-tea.',
    posterUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    organizedBy: 'IEEE Women in Engineering (WIE) Affinity Group',
    registrationUrl: 'https://forms.gle/wieSymposium2026',
    registrationOpen: true,
    capacity: '120 Participants'
  },
  // Past Events
  {
    id: 'evt-past-iot',
    title: 'IoT & Edge Computing with ESP32 & Node-RED',
    category: 'WORKSHOPS',
    date: 'August 14, 2026',
    time: '10:00 AM - 04:00 PM IST',
    venue: 'ECE Microcontroller Lab, JISCE',
    isUpcoming: false,
    shortDescription: 'Practical session where students wired sensors, published MQTT data payloads, and visualized cloud telemetry dashboards.',
    fullDescription: 'Over 85 participants assembled IoT hardware kits and published sensor data to Cloud MQTT brokers. Guided by faculty mentors.',
    posterUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    organizedBy: 'IEEE Communications Society Chapter',
    registrationOpen: false
  },
  {
    id: 'evt-past-webinar-5g',
    title: 'Next-Gen Wireless: Road to 6G Communications',
    category: 'WEBINARS',
    date: 'July 02, 2026',
    time: '06:00 PM - 07:30 PM IST',
    venue: 'Virtual (IEEE WebEx)',
    isUpcoming: false,
    shortDescription: 'International webinar on terahertz frequencies, intelligent reflecting surfaces, and ultra-reliable low latency communications.',
    fullDescription: 'Global IEEE Distinguished Lecturer Dr. Michael Chen presented cutting-edge 6G standardization roadmaps to 180+ online attendees.',
    posterUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    organizedBy: 'IEEE ComSoc Chapter JISCE',
    registrationOpen: false
  },
  {
    id: 'evt-past-tech-paper',
    title: 'Masterclass on Writing High-Impact IEEE Research Papers',
    category: 'TECHNICAL EVENTS',
    date: 'May 20, 2026',
    time: '02:00 PM - 05:00 PM IST',
    venue: 'JISCE Conference Room',
    isUpcoming: false,
    shortDescription: 'Guidance on structuring conference papers, handling peer reviews, avoiding plagiarism, and selecting IEEE journals.',
    fullDescription: 'Designed for final-year thesis students and faculty research scholars aiming for IEEE Xplore indexing.',
    posterUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80',
    organizedBy: 'IEEE Student Branch JISCE Core',
    registrationOpen: false
  }
];
