/**
 * IEEE Student Branch, JIS College of Engineering (STB 98451)
 * Pure Client-Side Data Store & Seed Initialization (Zero PHP / Zero External Backend Required)
 */

const DEFAULT_IEEE_DATA = {
  "adminUsers": [
    {
      "id": "usr-superadmin",
      "username": "ieee_admin",
      "name": "Branch Counselor & Admin",
      "email": "counselor.ieee@jisce.ac.in",
      "role": "superadmin",
      "passwordHash": "a94a8fe5ccb19ba61c4c0873d391e987982fbbd3:3693e506ab1a3a69966ef625b018b14e661be49be482c3dc8ef634421b8c6f1a8c88bf2e28a9b6d510f81d1e57c6b5b5463f25c760410f9b33a7e58df227918d",
      "salt": "a94a8fe5ccb19ba61c4c0873d391e987982fbbd3",
      "hash": "3693e506ab1a3a69966ef625b018b14e661be49be482c3dc8ef634421b8c6f1a8c88bf2e28a9b6d510f81d1e57c6b5b5463f25c760410f9b33a7e58df227918d",
      "createdAt": "2026-09-01T00:00:00.000Z",
      "lastLogin": "2026-11-14T19:00:00.000Z"
    },
    {
      "id": "usr-editor",
      "username": "ieee_editor",
      "name": "Webmaster & Content Lead",
      "email": "chair.ieee@jisce.ac.in",
      "role": "editor",
      "passwordHash": "a94a8fe5ccb19ba61c4c0873d391e987982fbbd3:3693e506ab1a3a69966ef625b018b14e661be49be482c3dc8ef634421b8c6f1a8c88bf2e28a9b6d510f81d1e57c6b5b5463f25c760410f9b33a7e58df227918d",
      "salt": "a94a8fe5ccb19ba61c4c0873d391e987982fbbd3",
      "hash": "3693e506ab1a3a69966ef625b018b14e661be49be482c3dc8ef634421b8c6f1a8c88bf2e28a9b6d510f81d1e57c6b5b5463f25c760410f9b33a7e58df227918d",
      "createdAt": "2026-09-01T00:00:00.000Z",
      "lastLogin": "2026-11-14T18:30:00.000Z"
    }
  ],
  "siteConfig": {
    "branchName": "IEEE Student Branch",
    "parentInstitute": "JIS College of Engineering",
    "location": "Kalyani, West Bengal, India",
    "ieeeRegion": "Region 10 (Asia-Pacific)",
    "ieeeSection": "Kolkata Section",
    "establishedYear": "2018",
    "tagline": "Connecting Students Through Technology, Innovation, Leadership and Professional Development.",
    "description": "The IEEE Student Branch at JIS College of Engineering (JISCE) serves as a vibrant technological hub empowering students through hands-on technical workshops, national hackathons, research avenues, and expert seminars under the world's largest professional technical organization.",
    "logoUrl": "/images/ieee-jisce-logo.png",
    "stats": [
      {
        "id": "stat-members",
        "label": "ACTIVE STUDENT MEMBERS",
        "value": "120+",
        "subtext": "Engaged across multiple technical domains",
        "iconName": "Users"
      },
      {
        "id": "stat-events",
        "label": "TECHNICAL EVENTS HELD",
        "value": "45+",
        "subtext": "Workshops, hackathons & expert talks",
        "iconName": "Calendar"
      },
      {
        "id": "stat-participants",
        "label": "EVENT PARTICIPANTS",
        "value": "2500+",
        "subtext": "From JISCE and colleges nationwide",
        "iconName": "Award"
      },
      {
        "id": "stat-chapters",
        "label": "SOCIETY CHAPTERS",
        "value": "4",
        "subtext": "Specialized IEEE student chapters & WIE",
        "iconName": "Cpu"
      }
    ],
    "socialLinks": {
      "linkedin": "https://www.linkedin.com/company/ieee-student-branch-jisce/",
      "instagram": "https://www.instagram.com/ieee_jisce/",
      "facebook": "https://www.facebook.com/IEEEJISCE/",
      "youtube": "https://www.youtube.com/@IEEE_JISCE",
      "github": "https://github.com/ieee-jisce"
    },
    "contactInfo": {
      "email": "ieee.sb@jisce.ac.in",
      "phone": "+91 33 2582 2865 / +91 98765 43210",
      "address": "IEEE Student Branch Office, Block A, JIS College of Engineering",
      "campusLocation": "Block A, Room 302, JIS College of Engineering, Block A, Phase III, Kalyani, Nadia, West Bengal - 741235",
      "mapEmbedUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3675.2917631985797!2d88.4357497761066!3d22.97628861868516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f8952b662e0329%3A0x884bf05b6fa72e5!2sJIS%20College%20of%20Engineering!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
    }
  },
  "events": [
    {
      "id": "evt-acmesga-2027",
      "title": "ACMESGA 2027: 3rd International Conference on Advances in Communication, Medical Electronics and Smart Grid Automation",
      "category": "CONFERENCES",
      "date": "April 23 - 24, 2027",
      "time": "09:30 AM - 05:30 PM IST (Hybrid Mode)",
      "venue": "JIS College of Engineering, Kalyani, West Bengal (In-Person & Online Hybrid)",
      "isUpcoming": true,
      "isFeatured": true,
      "shortDescription": "3rd International Conference organized by Depts. of ECE, EE & BME at JIS College of Engineering. Accepted papers submitted to Atlantis Press (part of Springer Nature).",
      "fullDescription": "The Third International Conference on Advances in Communication, Medical Electronics and Smart Grid Automation (ACMESGA 2027) will be held in hybrid mode at JIS College of Engineering, Kalyani, West Bengal on 23-24 April 2027. Organized jointly by the Departments of Electronics & Communication Engineering (ECE), Electrical Engineering (EE), and Biomedical Engineering (BME).\n\nAccepted and presented papers will be submitted for consideration by Atlantis Press, part of Springer Nature, subject to publisher's scope and quality requirements.\n\nCONFERENCE TRACKS:\n1. AI & ML & Mathematical Models\n2. Device, Communication & Sensor Networks\n3. Energy Engineering & Autonomous System\n4. Signal Processing & Medical Electronics\n5. Recent Trends in Science and Technology\n\nIMPORTANT DATES:\n\u2022 Full Paper Submission: 31 Jan 2027\n\u2022 Acceptance Notification: 15 Feb 2027\n\u2022 Camera-Ready & Registration: 15 Mar 2027\n\u2022 Conference Dates: 23-24 Apr 2027\n\nSUBMISSION & ENQUIRIES:\n\u2022 Conference Website: www.jiscollege.ac.in/ACMESGA-2027/\n\u2022 Official Email / Reviewer Inquiries: acmesga@jiscollege.ac.in",
      "posterUrl": "./images/acmesga-2027.png",
      "organizedBy": "Departments of ECE, EE and BME, JIS College of Engineering",
      "speaker": {
        "name": "Atlantis Press (Springer Nature) & Keynote Speakers",
        "title": "International Peer-Reviewed Conference",
        "organization": "JIS College of Engineering & Springer Nature"
      },
      "registrationUrl": "https://www.jiscollege.ac.in/ACMESGA-2027/",
      "websiteUrl": "https://www.jiscollege.ac.in/ACMESGA-2027/",
      "brochureUrl": "./docs/ACMESGA-2027-Call-For-Papers.pdf",
      "registrationOpen": true,
      "capacity": "Hybrid (In-person & Virtual Delegates)",
      "prerequisites": [
        "Original, unpublished research work",
        "Strict adherence to Atlantis Press / Springer Nature formatting guidelines",
        "Peer review by international technical program committee"
      ],
      "highlights": [
        "Hybrid Presentation Mode (Physical & Virtual)",
        "Publication consideration with Atlantis Press (Springer Nature)",
        "5 Multidisciplinary Engineering & Technology Tracks",
        "Call for Reviewers open for global academia and industry"
      ]
    },
    {
      "id": "featured-hack-2026",
      "title": "HACK-Innovate 2026: National Flagship Hackathon",
      "category": "HACKATHONS",
      "date": "October 18 - 19, 2026",
      "time": "09:00 AM IST (36 Hours Non-Stop)",
      "venue": "JISCE Main Auditorium & Tech Hub, Kalyani",
      "isUpcoming": true,
      "isFeatured": false,
      "shortDescription": "A premier 36-hour national inter-college hackathon hosted by IEEE Student Branch JISCE focusing on AI for Social Good, IoT & Smart Cities, and Clean Tech solutions.",
      "fullDescription": "HACK-Innovate 2026 is the flagship annual hackathon of the IEEE Student Branch JIS College of Engineering. Bringing together over 300+ developers, innovators, and thinkers from across India, teams will build real-world working prototypes to solve industry challenges. Includes 1-on-1 mentorship from industry veterans, free food & swag, and prize pool worth \u20b91,50,000+.",
      "posterUrl": "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
      "organizedBy": "IEEE Student Branch JISCE & IEEE Computer Society Chapter",
      "speaker": {
        "name": "Dr. Ananya Ray",
        "title": "Principal AI Researcher & IEEE Senior Member",
        "organization": "Global Tech Innovations"
      },
      "registrationUrl": "https://forms.gle/ieeeJisceHack2026",
      "registrationOpen": true,
      "capacity": "50 Teams (Max 4 Members/Team)",
      "prerequisites": [
        "Open to all undergraduate & postgraduate engineering students",
        "Laptops with required SDKs pre-installed",
        "Valid student ID card required"
      ],
      "highlights": [
        "\u20b91.5 Lakh Total Cash Prize & Certificates",
        "Direct Incubation Support for top 3 teams",
        "IEEE Region 10 Mentorship Session",
        "Free Food, Swag Bags & Networking Dinner"
      ]
    },
    {
      "id": "evt-ai-workshop",
      "title": "Generative AI & LLM Fine-Tuning Hands-On Workshop",
      "category": "WORKSHOPS",
      "date": "November 05, 2026",
      "time": "10:00 AM - 04:00 PM IST",
      "venue": "Computer Lab 3, Department of CSE, JISCE",
      "isUpcoming": true,
      "shortDescription": "Comprehensive hands-on workshop covering transformer architectures, LoRA fine-tuning, and building Retrieval-Augmented Generation (RAG) agents.",
      "fullDescription": "Learn to build and deploy custom Domain LLMs using PyTorch, Hugging Face, and LangChain. Participants will build a live full-stack RAG application from scratch.",
      "posterUrl": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      "organizedBy": "IEEE Computer Society Chapter JISCE",
      "speaker": {
        "name": "Prof. Debashis Saha",
        "title": "Senior IEEE Member & Data Science Lead",
        "organization": "Tech-Vision Labs"
      },
      "registrationUrl": "https://forms.gle/genAiWorkshopJisce",
      "registrationOpen": true,
      "capacity": "60 Seats (First Come First Served)",
      "isFeatured": false
    },
    {
      "id": "evt-robotics-bot",
      "title": "RoboQuest: Line Follower & Maze Solver Competition",
      "category": "COMPETITIONS",
      "date": "November 22, 2026",
      "time": "11:00 AM - 05:00 PM IST",
      "venue": "Central Quadrangle, JISCE Campus",
      "isUpcoming": true,
      "shortDescription": "Autonomous robotics league testing speed, precision sensors, and PID control algorithms across intricate maze track layouts.",
      "fullDescription": "RoboQuest challenges student teams to build autonomous micro-controller bots capable of executing real-time line detection and maze navigation. High school and college teams are welcome.",
      "posterUrl": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
      "organizedBy": "IEEE Robotics & Automation Society (RAS)",
      "registrationUrl": "https://forms.gle/roboQuestJisce",
      "registrationOpen": true,
      "capacity": "30 Teams",
      "isFeatured": false
    },
    {
      "id": "evt-wie-symposium",
      "title": "Women Leaders in DeepTech & Quantum Computing",
      "category": "SEMINARS",
      "date": "December 10, 2026",
      "time": "02:00 PM - 05:00 PM IST",
      "venue": "Seminar Hall 1, JIS College of Engineering",
      "isUpcoming": true,
      "shortDescription": "Distinguished lecture series celebrating women scientists pioneering quantum algorithms, VLSI design, and photonics.",
      "fullDescription": "Jointly organized by IEEE WIE JISCE, featuring keynote addresses, panel discussions on career advancement, and networking high-tea.",
      "posterUrl": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
      "organizedBy": "IEEE Women in Engineering (WIE) Affinity Group",
      "registrationUrl": "https://forms.gle/wieSymposium2026",
      "registrationOpen": true,
      "capacity": "120 Participants",
      "isFeatured": false
    },
    {
      "id": "evt-past-iot",
      "title": "IoT & Edge Computing with ESP32 & Node-RED",
      "category": "WORKSHOPS",
      "date": "August 14, 2026",
      "time": "10:00 AM - 04:00 PM IST",
      "venue": "ECE Microcontroller Lab, JISCE",
      "isUpcoming": false,
      "shortDescription": "Practical session where students wired sensors, published MQTT data payloads, and visualized cloud telemetry dashboards.",
      "fullDescription": "Over 85 participants assembled IoT hardware kits and published sensor data to Cloud MQTT brokers. Guided by faculty mentors.",
      "posterUrl": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      "organizedBy": "IEEE Communications Society Chapter",
      "registrationOpen": false,
      "isFeatured": false
    },
    {
      "id": "evt-past-webinar-5g",
      "title": "Next-Gen Wireless: Road to 6G Communications",
      "category": "WEBINARS",
      "date": "July 02, 2026",
      "time": "06:00 PM - 07:30 PM IST",
      "venue": "Virtual (IEEE WebEx)",
      "isUpcoming": false,
      "shortDescription": "International webinar on terahertz frequencies, intelligent reflecting surfaces, and ultra-reliable low latency communications.",
      "fullDescription": "Global IEEE Distinguished Lecturer Dr. Michael Chen presented cutting-edge 6G standardization roadmaps to 180+ online attendees.",
      "posterUrl": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      "organizedBy": "IEEE ComSoc Chapter JISCE",
      "registrationOpen": false,
      "isFeatured": false
    },
    {
      "id": "evt-past-tech-paper",
      "title": "Masterclass on Writing High-Impact IEEE Research Papers",
      "category": "TECHNICAL EVENTS",
      "date": "May 20, 2026",
      "time": "02:00 PM - 05:00 PM IST",
      "venue": "JISCE Conference Room",
      "isUpcoming": false,
      "shortDescription": "Guidance on structuring conference papers, handling peer reviews, avoiding plagiarism, and selecting IEEE journals.",
      "fullDescription": "Designed for final-year thesis students and faculty research scholars aiming for IEEE Xplore indexing.",
      "posterUrl": "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
      "organizedBy": "IEEE Student Branch JISCE Core",
      "registrationOpen": false,
      "isFeatured": false
    }
  ],
  "announcements": [
    {
      "id": "ann-acmesga-2027-cfp",
      "title": "CALL FOR PAPERS: ACMESGA 2027 \u2014 3rd International Conference (Springer Nature / Atlantis Press)",
      "content": "Official Call for Papers for the 3rd International Conference on Advances in Communication, Medical Electronics and Smart Grid Automation (ACMESGA 2027), organized by the Departments of ECE, EE, and BME at JIS College of Engineering, Kalyani.\n\n\u2022 Conference Dates: 23\u201324 April 2027 (Hybrid Mode)\n\u2022 Publication: Atlantis Press, part of Springer Nature\n\u2022 Submission Deadline: 31 January 2027\n\u2022 Notification of Acceptance: 15 February 2027\n\u2022 Camera-Ready & Registration: 15 March 2027\n\nSubmit your original research papers and review author guidelines via the official conference portal.",
      "category": "CALL FOR PAPERS",
      "date": "November 27, 2026",
      "isPinned": true,
      "isPublished": true,
      "issuedBy": "Departments of ECE, EE & BME / IEEE SB JISCE",
      "author": "Organizing Committee",
      "externalLink": "https://www.jiscollege.ac.in/ACMESGA-2027/",
      "attachmentName": "ACMESGA-2027-Call-For-Papers.pdf",
      "attachmentUrl": "./docs/ACMESGA-2027-Call-For-Papers.pdf"
    },
    {
      "id": "ann-hack-2026",
      "title": "HACK-Innovate 2026: Team Registrations Officially Open",
      "content": "Registrations are now open for HACK-Innovate 2026, the premier 36-hour national hackathon hosted by IEEE Student Branch JISCE. Total prize pool of \u20b91,50,000+ with tracks in AI, CleanTech, and Smart Automation. Teams can register via the official registration portal before October 10, 2026.",
      "category": "REGISTRATIONS",
      "date": "September 20, 2026",
      "isPinned": true,
      "isPublished": true,
      "author": "Executive Committee",
      "externalLink": "https://forms.gle/ieeeJisceHack2026",
      "attachmentName": "HACK-Innovate_2026_Guidelines.pdf"
    },
    {
      "id": "ann-membership-drive",
      "title": "Annual IEEE Student Membership Drive 2026 - 50% Half-Year Dues",
      "content": "Students of JIS College of Engineering can now join IEEE with 50% discount on half-year dues. Benefits include access to IEEE Xplore, member rates for international conferences, Google Workspace email (@ieee.org), and eligibility for IEEE student grants.",
      "category": "OPPORTUNITIES",
      "date": "September 15, 2026",
      "isPinned": true,
      "isPublished": true,
      "author": "Branch Counselor",
      "externalLink": "https://www.ieee.org/membership/join/index.html"
    },
    {
      "id": "ann-call-for-volunteers",
      "title": "Call for Student Coordinators & Technical Volunteers (AY 2026-27)",
      "content": "IEEE SB JISCE is inviting applications from 2nd and 3rd year engineering students across all departments for technical, design, PR, and event management roles. Develop hands-on leadership and community management experience.",
      "category": "NOTICES",
      "date": "September 08, 2026",
      "isPinned": false,
      "isPublished": true,
      "author": "Student Leadership",
      "externalLink": "#contact"
    },
    {
      "id": "ann-paper-call",
      "title": "Call for Papers: IEEE Region 10 Student Paper Contest",
      "content": "Student members are encouraged to submit their original undergraduate research work to the IEEE Region 10 Student Paper Contest. Mentorship on paper formatting and peer review guidelines will be provided by our Faculty Advisors.",
      "category": "CALL FOR PAPERS",
      "date": "August 28, 2026",
      "isPinned": false,
      "isPublished": true,
      "author": "Faculty Advisors",
      "externalLink": "https://r10.ieee.org/"
    },
    {
      "id": "ann-wie-stem",
      "title": "IEEE WIE STEM Outreach & School Mentorship Drive Completed",
      "content": "The IEEE Women in Engineering affinity group at JISCE successfully conducted a STEM awareness drive at local secondary schools in Kalyani, engaging 200+ students in robotics and basic circuit design demonstrations.",
      "category": "GENERAL",
      "date": "August 18, 2026",
      "isPinned": false,
      "isPublished": true,
      "author": "IEEE WIE Lead"
    }
  ],
  "team": [
    {
      "id": "tm-chair",
      "name": "Saptarshi Ghosh",
      "role": "Chairperson",
      "roleGroup": "Student Leadership",
      "department": "Computer Science & Engineering",
      "yearOfStudy": "4th Year, B.Tech",
      "academicYear": "2025-2026",
      "photoUrl": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80",
      "bio": "Passionate about full-stack systems and student community building. Leading IEEE SB JISCE towards national recognition.",
      "linkedinUrl": "https://www.linkedin.com/",
      "githubUrl": "https://github.com/",
      "email": "chair.ieee@jisce.ac.in",
      "ieeeMemberId": "98451234",
      "isArchived": false
    },
    {
      "id": "tm-vchair",
      "name": "Ananya Mukherjee",
      "role": "Vice Chairperson",
      "roleGroup": "Student Leadership",
      "department": "Electronics & Communication Engg",
      "yearOfStudy": "4th Year, B.Tech",
      "academicYear": "2025-2026",
      "photoUrl": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      "bio": "Robotics enthusiast and IEEE WIE lead. Organizer of flagship hackathons and tech symposiums.",
      "linkedinUrl": "https://www.linkedin.com/",
      "email": "vchair.ieee@jisce.ac.in",
      "ieeeMemberId": "98455678",
      "isArchived": false
    },
    {
      "id": "tm-sec",
      "name": "Aritra Sen",
      "role": "Secretary",
      "roleGroup": "Executive Committee",
      "department": "Information Technology",
      "yearOfStudy": "3rd Year, B.Tech",
      "academicYear": "2025-2026",
      "photoUrl": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
      "bio": "Oversees operational logistics, official communications, and IEEE VTools event reporting.",
      "linkedinUrl": "https://www.linkedin.com/",
      "email": "sec.ieee@jisce.ac.in",
      "isArchived": false
    },
    {
      "id": "tm-treasurer",
      "name": "Priyanka Das",
      "role": "Treasurer",
      "roleGroup": "Executive Committee",
      "department": "Electrical Engineering",
      "yearOfStudy": "3rd Year, B.Tech",
      "academicYear": "2025-2026",
      "photoUrl": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
      "bio": "Manages financial budgets, sponsorship accounts, and event venue allocations.",
      "linkedinUrl": "https://www.linkedin.com/",
      "email": "treasurer.ieee@jisce.ac.in",
      "isArchived": false
    },
    {
      "id": "tm-cs-lead",
      "name": "Rohit Dutta",
      "role": "IEEE Computer Society Chair",
      "roleGroup": "Core Team",
      "department": "Computer Science & Engineering",
      "yearOfStudy": "3rd Year, B.Tech",
      "academicYear": "2025-2026",
      "photoUrl": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80",
      "bio": "AI researcher and competitive coder. Hosts weekly DSA and Machine Learning sessions.",
      "linkedinUrl": "https://www.linkedin.com/",
      "isArchived": false
    },
    {
      "id": "tm-ras-lead",
      "name": "Sayan Majumder",
      "role": "IEEE Robotics Chapter Lead",
      "roleGroup": "Core Team",
      "department": "Electronics & Communication Engg",
      "yearOfStudy": "3rd Year, B.Tech",
      "academicYear": "2025-2026",
      "photoUrl": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
      "bio": "Embedded Systems Developer & PCB Designer. Captain of JISCE Autonomous Rover team.",
      "linkedinUrl": "https://www.linkedin.com/",
      "isArchived": false
    },
    {
      "id": "tm-wie-lead",
      "name": "Deblina Roy",
      "role": "IEEE WIE Affinity Lead",
      "roleGroup": "Core Team",
      "department": "Information Technology",
      "yearOfStudy": "3rd Year, B.Tech",
      "academicYear": "2025-2026",
      "photoUrl": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
      "bio": "Promoting female representation in engineering & cybersecurity research.",
      "linkedinUrl": "https://www.linkedin.com/",
      "isArchived": false
    },
    {
      "id": "tm-web-lead",
      "name": "Subham Ghosh",
      "role": "Webmaster & Media Lead",
      "roleGroup": "Core Team",
      "department": "Computer Science & Engineering",
      "yearOfStudy": "3rd Year, B.Tech",
      "academicYear": "2025-2026",
      "photoUrl": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
      "bio": "Full-stack UI designer & developer. Maintains the official IEEE JISCE digital platform.",
      "linkedinUrl": "https://www.linkedin.com/",
      "isArchived": false
    },
    {
      "id": "tm-past-chair",
      "name": "Soumyadeep Roy",
      "role": "Former Chairperson",
      "roleGroup": "Student Leadership",
      "department": "Computer Science & Engineering",
      "yearOfStudy": "Alumnus (Graduated 2025)",
      "academicYear": "2024-2025",
      "photoUrl": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      "bio": "Spearheaded the 2024 IEEE Regional SB accreditation and state hackathon victories.",
      "linkedinUrl": "https://www.linkedin.com/",
      "isArchived": true
    },
    {
      "id": "tm-past-vchair",
      "name": "Rishita Paul",
      "role": "Former Vice Chairperson",
      "roleGroup": "Student Leadership",
      "department": "Electronics & Communication Engg",
      "yearOfStudy": "Alumna (Graduated 2025)",
      "academicYear": "2024-2025",
      "photoUrl": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
      "bio": "Pioneered the women in STEM school outreach initiative in Nadia district.",
      "linkedinUrl": "https://www.linkedin.com/",
      "isArchived": true
    },
    {
      "id": "tm-past-sec",
      "name": "Tanmay Karmakar",
      "role": "Former Secretary",
      "roleGroup": "Executive Committee",
      "department": "Information Technology",
      "yearOfStudy": "Alumnus (Graduated 2025)",
      "academicYear": "2024-2025",
      "photoUrl": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
      "bio": "Coordinated VTools reporting and membership drive growth of over 100 members.",
      "linkedinUrl": "https://www.linkedin.com/",
      "isArchived": true
    }
  ],
  "gallery": [
    {
      "id": "gal-acmesga-2027",
      "title": "ACMESGA 2027 International Conference Poster & Call for Papers",
      "category": "seminars",
      "imageUrl": "./images/acmesga-2027.png",
      "date": "April 2027",
      "caption": "Third International Conference on Advances in Communication, Medical Electronics and Smart Grid Automation"
    },
    {
      "id": "gal-1",
      "title": "Flagship Hackathon Opening Ceremony",
      "category": "HACKATHONS",
      "date": "October 2025",
      "imageUrl": "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1000&q=80",
      "caption": "Student teams collaborating during the 36-hour coding sprint at JISCE Tech Hub."
    },
    {
      "id": "gal-2",
      "title": "AI & Robotics Hands-On Workshop",
      "category": "WORKSHOPS",
      "date": "September 2025",
      "imageUrl": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1000&q=80",
      "caption": "IEEE RAS members assembling micro-controller sensor kits and tuning PID gains."
    },
    {
      "id": "gal-3",
      "title": "IEEE WIE Leadership Symposium",
      "category": "SEMINARS",
      "date": "August 2025",
      "imageUrl": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=80",
      "caption": "Keynote lecture on Women Pioneers in Quantum Technologies & Semiconductor Design."
    },
    {
      "id": "gal-4",
      "title": "IEEE Day Celebration & Cake Cutting",
      "category": "ACTIVITIES",
      "date": "October 2025",
      "imageUrl": "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=80",
      "caption": "Faculty counselors and student committee members celebrating IEEE Day at JISCE."
    },
    {
      "id": "gal-5",
      "title": "IoT Embedded Systems Training",
      "category": "WORKSHOPS",
      "date": "July 2025",
      "imageUrl": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80",
      "caption": "Hands-on ESP32 circuit assembly and cloud MQTT telemetry demo."
    },
    {
      "id": "gal-6",
      "title": "JIS College of Engineering Campus Architecture",
      "category": "CAMPUS",
      "date": "2026",
      "imageUrl": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80",
      "caption": "State-of-the-art academic campus and laboratories at Kalyani, West Bengal."
    },
    {
      "id": "gal-7",
      "title": "National Collegiate CodeSprint",
      "category": "HACKATHONS",
      "date": "June 2025",
      "imageUrl": "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80",
      "caption": "Winners receiving trophies and IEEE Kolkata Section recognition certificates."
    },
    {
      "id": "gal-8",
      "title": "5G Communications Guest Lecture",
      "category": "SEMINARS",
      "date": "May 2025",
      "imageUrl": "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1000&q=80",
      "caption": "Distinguished industry speaker interacting with electronics engineering scholars."
    }
  ],
  "inquiries": [
    {
      "id": "inq-sample-1",
      "name": "Dr. Ramesh Chander",
      "email": "ramesh.c@techuniv.edu",
      "subject": "Joint Webinar with IEEE Kolkata Section",
      "message": "We would like to propose a joint session on Quantum Computing architectures in December 2026.",
      "submittedAt": "2026-11-10T14:30:00.000Z",
      "status": "NEW"
    }
  ],
  "activityLogs": [
    {
      "id": "log-1",
      "timestamp": "2026-11-14T19:00:00.000Z",
      "user": "ieee_admin",
      "role": "superadmin",
      "action": "SYSTEM_INITIALIZED",
      "details": "IEEE JISCE Production Administration System initialized with verified baseline records.",
      "ip": "127.0.0.1"
    }
  ]
};

const STORAGE_KEY = "ieee_jisce_website_data_v2";

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.events && parsed.events.some(e => e.id === 'evt-acmesga-2027')) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn("Could not read localStorage:", err);
  }
  // Initialize or re-seed with latest data
  saveData(DEFAULT_IEEE_DATA);
  return JSON.parse(JSON.stringify(DEFAULT_IEEE_DATA));
}

function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error("Could not write to localStorage:", err);
  }
}

function resetData() {
  saveData(DEFAULT_IEEE_DATA);
  return JSON.parse(JSON.stringify(DEFAULT_IEEE_DATA));
}
