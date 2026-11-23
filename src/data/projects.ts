import { ProjectItem } from '../types';

export const projectsData: ProjectItem[] = [
  {
    id: 'proj-agro-bot',
    title: 'Solar-Powered Autonomous Agri-Rover with AI Pest Detection',
    shortDescription: 'IoT-enabled precision farming rover equipped with computer vision edge sensors for early crop disease diagnosis.',
    fullDescription: 'Developed under the IEEE RAS student chapter, this rover uses a Raspberry Pi 4 running YOLOv8 nano model to scan leaf patterns in real-time, sending geo-tagged soil moisture and health alerts to a mobile app.',
    technologies: ['Python', 'YOLOv8', 'Raspberry Pi', 'OpenCV', 'MQTT', 'Solar Power'],
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    teamMembers: ['Rohan Roy (ECE)', 'Subham Dutta (CSE)', 'Priya Das (EE)'],
    mentors: ['Dr. Bikash Chandra Rout (Faculty Advisor)'],
    githubUrl: 'https://github.com/ieee-jisce/agri-rover-ai',
    liveDemoUrl: 'https://agri-rover-demo.jisce.ac.in',
    award: 'Best Technical Innovation - IEEE Kolkata Section SB Congress',
    year: '2026'
  },
  {
    id: 'proj-smart-grid',
    title: 'Micro-Grid Energy Analytics & Load Forecasting Portal',
    shortDescription: 'Web dashboard analyzing real-time power consumption, predicting grid peaks using LSTM neural networks.',
    fullDescription: 'Built by IEEE PES chapter members to assist campus facility management in monitoring solar panel generation versus campus energy demand, optimizing battery storage cycles.',
    technologies: ['React', 'TypeScript', 'Python', 'TensorFlow', 'FastAPI', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80',
    teamMembers: ['Animesh Sen (EE)', 'Srijita Ghosh (IT)', 'Akash Mukherjee (CSE)'],
    mentors: ['Prof. Swati Banerjee'],
    githubUrl: 'https://github.com/ieee-jisce/smart-grid-forecaster',
    year: '2026'
  },
  {
    id: 'proj-sign-lang',
    title: 'Real-Time Indian Sign Language (ISL) Translator Glove',
    shortDescription: 'Wearable flex-sensor glove paired with BLE app to convert sign gestures into audible speech in English & Bengali.',
    fullDescription: 'An accessibility innovation developed under IEEE WIE. Flex sensors track finger deflections while an MPU6050 gyroscope tracks hand orientation, translating gestures into instant voice output.',
    technologies: ['Arduino Nano', 'BLE 5.0', 'Embedded C++', 'Flutter', 'Speech Synth'],
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
    teamMembers: ['Sneha Mondal (ECE)', 'Debolina Chatterjee (BME)', 'Arpan Biswas (CSE)'],
    award: '1st Runner Up - Regional Hardware Hackathon 2025',
    year: '2025'
  },
  {
    id: 'proj-packet-sniffer',
    title: 'CyberShield: Lightweight Zero-Trust Network Intrusion Monitor',
    shortDescription: 'eBPF-based Linux kernel packet inspector detecting DDoS and anomaly traffic patterns in real-time.',
    fullDescription: 'Developed by IEEE CS chapter students, CyberShield isolates compromised network nodes without performance degradation, utilizing eBPF probes and Prometheus monitoring.',
    technologies: ['C++', 'eBPF', 'Go', 'Docker', 'Prometheus', 'Grafana'],
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    teamMembers: ['Tuhin Samanta (CSE)', 'Kaustav Roy (IT)'],
    githubUrl: 'https://github.com/ieee-jisce/cybershield-ebpf',
    year: '2025'
  }
];
