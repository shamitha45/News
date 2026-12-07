/* ==========================================================================
   THE AMRITA CHRONICLE — Interactive Broadsheet Application
   Amrita Vishwa Vidyapeetham, Chennai Campus (Vengal, Tiruvallur District)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    THEME: "amrita_chronicle_theme_v1",
    BOOKMARKS: "amrita_chronicle_bookmarks_v1",
    USER_POSTS: "amrita_chronicle_user_posts_v1",
    POLL_VOTE: "amrita_chronicle_poll_vote_v1",
    POLL_COUNTS: "amrita_chronicle_poll_counts_v1",
    GEMINI_KEY: "amrita_chronicle_gemini_key_v1"
  };

  /* ------------------------------------------------------------------------
     Editorial SVG Architectural Plates (Print-style broadsheet illustrations)
     ------------------------------------------------------------------------ */
  function createEditorialPlate(type, label) {
    const plates = {
      academic: `
        <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="640" height="360" fill="#F2EDE3"/>
          <rect x="20" y="20" width="600" height="320" fill="none" stroke="#18181B" stroke-width="1.5"/>
          <line x1="20" y1="278" x2="620" y2="278" stroke="#18181B" stroke-width="1.5"/>
          <!-- Main Academic Facade -->
          <rect x="110" y="102" width="420" height="176" fill="#FAF7F0" stroke="#18181B" stroke-width="1.8"/>
          <rect x="255" y="76" width="130" height="26" fill="#8B1E3F" stroke="#18181B" stroke-width="1.5"/>
          <text x="320" y="93" text-anchor="middle" font-family="Georgia, serif" font-size="11" font-weight="bold" fill="#FFFFFF" letter-spacing="2">AMRITA CHENNAI</text>
          <!-- Colonnade Pillars -->
          <g fill="#E6DFD3" stroke="#18181B" stroke-width="1.3">
            <rect x="132" y="132" width="16" height="146"/>
            <rect x="184" y="132" width="16" height="146"/>
            <rect x="236" y="132" width="16" height="146"/>
            <rect x="388" y="132" width="16" height="146"/>
            <rect x="440" y="132" width="16" height="146"/>
            <rect x="492" y="132" width="16" height="146"/>
          </g>
          <!-- Central Portico & Arch -->
          <rect x="272" y="128" width="96" height="150" fill="#FFFFFF" stroke="#18181B" stroke-width="1.6"/>
          <path d="M294 278 V212 A26 26 0 0 1 346 212 V278 Z" fill="#8B1E3F" fill-opacity="0.16" stroke="#8B1E3F" stroke-width="1.6"/>
          <!-- Upper Windows -->
          <g fill="#D9D2C5" stroke="#18181B" stroke-width="1.1">
            <rect x="155" y="144" width="22" height="30"/><rect x="207" y="144" width="22" height="30"/>
            <rect x="411" y="144" width="22" height="30"/><rect x="463" y="144" width="22" height="30"/>
            <rect x="155" y="198" width="22" height="30"/><rect x="207" y="198" width="22" height="30"/>
            <rect x="411" y="198" width="22" height="30"/><rect x="463" y="198" width="22" height="30"/>
          </g>
          <!-- Steps & Palms -->
          <rect x="252" y="278" width="136" height="12" fill="#E2DDD5" stroke="#18181B" stroke-width="1.2"/>
          <circle cx="72" cy="212" r="24" fill="none" stroke="#52525B" stroke-width="1.3"/>
          <line x1="72" y1="236" x2="72" y2="278" stroke="#18181B" stroke-width="1.6"/>
          <circle cx="568" cy="218" r="21" fill="none" stroke="#52525B" stroke-width="1.3"/>
          <line x1="568" y1="239" x2="568" y2="278" stroke="#18181B" stroke-width="1.6"/>
          <text x="36" y="320" font-family="Georgia, serif" font-size="12" fill="#52525B">PLATE I — MAIN ACADEMIC QUADRANGLE, VENGAL</text>
        </svg>`,
      library: `
        <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="640" height="360" fill="#F2EDE3"/>
          <rect x="20" y="20" width="600" height="320" fill="none" stroke="#18181B" stroke-width="1.5"/>
          <!-- Bookshelves & Reading Tables -->
          <rect x="64" y="64" width="160" height="214" fill="#FAF7F0" stroke="#18181B" stroke-width="1.5"/>
          <rect x="416" y="64" width="160" height="214" fill="#FAF7F0" stroke="#18181B" stroke-width="1.5"/>
          <g stroke="#18181B" stroke-width="1.2">
            <line x1="64" y1="116" x2="224" y2="116"/><line x1="64" y1="168" x2="224" y2="168"/><line x1="64" y1="220" x2="224" y2="220"/>
            <line x1="416" y1="116" x2="576" y2="116"/><line x1="416" y1="168" x2="576" y2="168"/><line x1="416" y1="220" x2="576" y2="220"/>
          </g>
          <!-- Book Spines -->
          <g fill="#8B1E3F" stroke="#18181B" stroke-width="1">
            <rect x="76" y="80" width="12" height="36"/><rect x="92" y="84" width="10" height="32" fill="#D9D2C5"/>
            <rect x="106" y="78" width="14" height="38" fill="#52525B"/><rect x="124" y="82" width="11" height="34"/>
            <rect x="430" y="132" width="12" height="36"/><rect x="446" y="136" width="14" height="32" fill="#D9D2C5"/>
            <rect x="464" y="130" width="10" height="38" fill="#52525B"/><rect x="478" y="134" width="12" height="34"/>
          </g>
          <!-- Central Reading Lamp & Desk -->
          <rect x="252" y="210" width="136" height="68" fill="#FFFFFF" stroke="#18181B" stroke-width="1.6"/>
          <line x1="320" y1="210" x2="320" y2="148" stroke="#18181B" stroke-width="2"/>
          <polygon points="292,148 348,148 336,126 304,126" fill="#8B1E3F" stroke="#18181B" stroke-width="1.5"/>
          <path d="M276 210 L294 194 L320 198 L346 194 L364 210" fill="#FAF7F0" stroke="#18181B" stroke-width="1.3"/>
          <line x1="20" y1="278" x2="620" y2="278" stroke="#18181B" stroke-width="1.5"/>
          <text x="36" y="320" font-family="Georgia, serif" font-size="12" fill="#52525B">PLATE II — CENTRAL LIBRARY READING HALL</text>
        </svg>`,
      robotics: `
        <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="640" height="360" fill="#F2EDE3"/>
          <rect x="20" y="20" width="600" height="320" fill="none" stroke="#18181B" stroke-width="1.5"/>
          <!-- Oscilloscope & PCB Workbench -->
          <rect x="72" y="88" width="220" height="145" fill="#FAF7F0" stroke="#18181B" stroke-width="1.6"/>
          <rect x="90" y="106" width="124" height="90" fill="#18181B"/>
          <path d="M96 152 Q114 114 132 152 T168 152 T206 152" fill="none" stroke="#E2DDD5" stroke-width="2"/>
          <circle cx="246" cy="126" r="11" fill="none" stroke="#18181B" stroke-width="1.5"/>
          <circle cx="246" cy="162" r="11" fill="none" stroke="#18181B" stroke-width="1.5"/>
          <!-- Rover & Robotic Arm Schematic -->
          <rect x="342" y="180" width="186" height="54" fill="#FFFFFF" stroke="#18181B" stroke-width="1.6"/>
          <circle cx="378" cy="248" r="22" fill="#E6DFD3" stroke="#18181B" stroke-width="1.8"/>
          <circle cx="492" cy="248" r="22" fill="#E6DFD3" stroke="#18181B" stroke-width="1.8"/>
          <path d="M412 180 L432 118 L488 102" fill="none" stroke="#8B1E3F" stroke-width="4" stroke-linecap="round"/>
          <circle cx="432" cy="118" r="7" fill="#FAF7F0" stroke="#18181B" stroke-width="1.6"/>
          <rect x="488" y="92" width="22" height="18" fill="none" stroke="#18181B" stroke-width="1.6"/>
          <line x1="20" y1="278" x2="620" y2="278" stroke="#18181B" stroke-width="1.5"/>
          <text x="36" y="320" font-family="Georgia, serif" font-size="12" fill="#52525B">PLATE III — ECE, VLSI &amp; ROBOTICS TESTBED</text>
        </svg>`,
      auditorium: `
        <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="640" height="360" fill="#F2EDE3"/>
          <rect x="20" y="20" width="600" height="320" fill="none" stroke="#18181B" stroke-width="1.5"/>
          <!-- Stage Proscenium & Podium -->
          <rect x="90" y="64" width="460" height="164" fill="#FAF7F0" stroke="#18181B" stroke-width="1.6"/>
          <path d="M90 64 Q165 110 90 198 Z" fill="#8B1E3F" stroke="#18181B" stroke-width="1.4"/>
          <path d="M550 64 Q475 110 550 198 Z" fill="#8B1E3F" stroke="#18181B" stroke-width="1.4"/>
          <rect x="210" y="88" width="220" height="106" fill="#FFFFFF" stroke="#18181B" stroke-width="1.3"/>
          <rect x="304" y="168" width="32" height="58" fill="#E6DFD3" stroke="#18181B" stroke-width="1.5"/>
          <!-- Tiered Seating Rows -->
          <path d="M120 250 Q320 232 520 250" fill="none" stroke="#18181B" stroke-width="1.6"/>
          <path d="M98 274 Q320 252 542 274" fill="none" stroke="#18181B" stroke-width="1.6"/>
          <text x="36" y="320" font-family="Georgia, serif" font-size="12" fill="#52525B">PLATE IV — MAIN AUDITORIUM &amp; SEMINAR HALL</text>
        </svg>`,
      cafeteria: `
        <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="640" height="360" fill="#F2EDE3"/>
          <rect x="20" y="20" width="600" height="320" fill="none" stroke="#18181B" stroke-width="1.5"/>
          <!-- Pavilion Roof -->
          <polygon points="86,120 320,66 554,120" fill="#8B1E3F" fill-opacity="0.14" stroke="#18181B" stroke-width="1.6"/>
          <rect x="112" y="120" width="416" height="158" fill="#FAF7F0" stroke="#18181B" stroke-width="1.5"/>
          <!-- Counter & Coffee Cup Emblem -->
          <rect x="148" y="198" width="344" height="24" fill="#E6DFD3" stroke="#18181B" stroke-width="1.4"/>
          <path d="M292 146 H344 V178 A22 22 0 0 1 292 178 Z" fill="#FFFFFF" stroke="#18181B" stroke-width="1.6"/>
          <path d="M344 154 H356 A8 8 0 0 1 356 172 H344" fill="none" stroke="#18181B" stroke-width="1.5"/>
          <line x1="308" y1="138" x2="308" y2="128" stroke="#8B1E3F" stroke-width="1.6"/>
          <line x1="322" y1="138" x2="322" y2="124" stroke="#8B1E3F" stroke-width="1.6"/>
          <line x1="20" y1="278" x2="620" y2="278" stroke="#18181B" stroke-width="1.5"/>
          <text x="36" y="320" font-family="Georgia, serif" font-size="12" fill="#52525B">PLATE V — CAMPUS CAFETERIA &amp; DINING PAVILION</text>
        </svg>`,
      sports: `
        <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="640" height="360" fill="#F2EDE3"/>
          <rect x="20" y="20" width="600" height="320" fill="none" stroke="#18181B" stroke-width="1.5"/>
          <!-- Cricket Oval & Pitch -->
          <ellipse cx="320" cy="182" rx="224" ry="96" fill="#EAE6DA" stroke="#18181B" stroke-width="1.6"/>
          <ellipse cx="320" cy="182" rx="140" ry="56" fill="none" stroke="#52525B" stroke-width="1.2" stroke-dasharray="5 4"/>
          <rect x="272" y="168" width="96" height="28" fill="#FAF7F0" stroke="#18181B" stroke-width="1.4"/>
          <!-- Stumps & Floodlight Towers -->
          <line x1="286" y1="176" x2="286" y2="188" stroke="#8B1E3F" stroke-width="2"/>
          <line x1="354" y1="176" x2="354" y2="188" stroke="#8B1E3F" stroke-width="2"/>
          <line x1="88" y1="72" x2="88" y2="146" stroke="#18181B" stroke-width="2"/>
          <rect x="74" y="64" width="28" height="12" fill="#FFFFFF" stroke="#18181B" stroke-width="1.4"/>
          <line x1="552" y1="72" x2="552" y2="146" stroke="#18181B" stroke-width="2"/>
          <rect x="538" y="64" width="28" height="12" fill="#FFFFFF" stroke="#18181B" stroke-width="1.4"/>
          <text x="36" y="320" font-family="Georgia, serif" font-size="12" fill="#52525B">PLATE VI — VENGAL OVAL &amp; SPORTS COMPLEX</text>
        </svg>`,
      transport: `
        <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
          <rect width="640" height="360" fill="#F2EDE3"/>
          <rect x="20" y="20" width="600" height="320" fill="none" stroke="#18181B" stroke-width="1.5"/>
          <line x1="20" y1="248" x2="620" y2="248" stroke="#18181B" stroke-width="1.6"/>
          <!-- Campus Shuttle Bus -->
          <rect x="130" y="120" width="380" height="114" rx="8" fill="#FAF7F0" stroke="#18181B" stroke-width="1.8"/>
          <rect x="130" y="192" width="380" height="16" fill="#8B1E3F"/>
          <g fill="#FFFFFF" stroke="#18181B" stroke-width="1.3">
            <rect x="150" y="138" width="58" height="42"/><rect x="218" y="138" width="58" height="42"/>
            <rect x="286" y="138" width="58" height="42"/><rect x="354" y="138" width="58" height="42"/>
            <rect x="424" y="138" width="68" height="48"/>
          </g>
          <circle cx="206" cy="240" r="24" fill="#E6DFD3" stroke="#18181B" stroke-width="2"/>
          <circle cx="424" cy="240" r="24" fill="#E6DFD3" stroke="#18181B" stroke-width="2"/>
          <text x="36" y="320" font-family="Georgia, serif" font-size="12" fill="#52525B">PLATE VII — CHENNAI SHUTTLE FLEET, VENGAL GATE</text>
        </svg>`
    };
    return plates[type] || plates.academic;
  }

  /* ------------------------------------------------------------------------
     Campus Lens Location Profiles (6 Vengal Campus Landmarks)
     ------------------------------------------------------------------------ */
  const CAMPUS_SPOTS = [
    {
      id: "main-academic-block",
      name: "Main Academic Block",
      zone: "Central Quadrangle • Zone A",
      plate: "academic",
      shortTag: "Lecture Halls & Admin",
      summary: "Primary three-storey instructional building housing core engineering classrooms, faculty cabins, and the AUMS Academic Office.",
      departments: [
        "Computer Science & Engineering (CSE) & AI-DS Classrooms (Floors 1–2)",
        "Mechanical & Civil Engineering Drawing Studios (Ground East Wing)",
        "Office of Academic Affairs, AUMS Counter & Examination Cell (Ground Floor)",
        "CIR Placement Briefing Rooms & Faculty Cabins (Floor 3)"
      ],
      hours: "Mon–Fri: 8:00 AM – 6:30 PM | Sat: 8:30 AM – 4:30 PM | Exam Weeks: Open until 7:30 PM",
      notices: [
        "AUMS Hall Ticket printing & attendance condonation desk open at Room A-104 until Dec 11.",
        "Odd-semester lab evaluation seating charts pinned on the ground-floor central notice board."
      ],
      tips: [
        "Use the shaded inner courtyard benches between periods for quiet group prep; outlets are available near the ground-floor water cooler.",
        "Submit bonafide or hall-ticket requests before 1:00 PM to avoid afternoon queue delays."
      ],
      keywords: ["academic", "block", "main", "admin", "class", "aums", "quadrangle", "building", "hall"]
    },
    {
      id: "central-library",
      name: "Central Library",
      zone: "Academic East Wing • Zone A",
      plate: "library",
      shortTag: "Reading Halls & Archives",
      summary: "Quiet multi-bay reference library with IEEE/ACM digital terminals, textbook lending counters, and extended exam-season reading rooms.",
      departments: [
        "Reference & Periodicals Desk (Ground Floor)",
        "Quiet Individual Study Bays & Power-Outlet Desks (First Floor)",
        "Digital Library & Intranet Question-Bank Terminals",
        "Book Bank & SC/ST Book Lending Counter"
      ],
      hours: "Mon–Fri: 8:00 AM – 9:30 PM (Extended for End-Sem Exams) | Sat: 9:00 AM – 5:00 PM",
      notices: [
        "Evening hours extended from 6:30 PM to 9:30 PM starting Dec 8 through Dec 23.",
        "Last 6 years of Odd/Even semester question papers are now indexed on the library intranet."
      ],
      tips: [
        "Carry your physical Amrita ID card—barcoded entry is strictly enforced after 5:00 PM.",
        "Window-side desks on the northeast corner have the coolest airflow and reliable power sockets."
      ],
      keywords: ["library", "lib", "book", "study", "reading", "quiet", "archive", "desk"]
    },
    {
      id: "ece-robotics-labs",
      name: "ECE & Robotics Labs",
      zone: "Engineering Lab Wing • Zone B",
      plate: "robotics",
      shortTag: "VLSI, IoT & Rover Bay",
      summary: "Dedicated hardware and embedded systems wing for circuit prototyping, RTOS testing, and autonomous robotics club builds.",
      departments: [
        "VLSI Design & Signal Processing Lab (Lab B-201)",
        "Embedded Systems, Microcontroller & IoT Workbench (Lab B-204)",
        "Autonomous Robotics & Rover Testbed (Ground Bay)",
        "High-Voltage & Power Electronics Lab"
      ],
      hours: "Mon–Fri: 8:30 AM – 5:45 PM | Club Fabrication Hours: Tue & Thu until 7:00 PM with faculty sign-off",
      notices: [
        "Odd-semester practical internal evaluations begin Dec 14; lab records must be signed by Friday.",
        "Winter Hackathon hardware kit checkouts require a Robotics Club inventory slip."
      ],
      tips: [
        "Bring your own breadboard jumper spares during exam week; lab stock runs low quickly.",
        "Use the ESD mats on the B-204 benches before powering STM32 or ESP32 boards."
      ],
      keywords: ["ece", "lab", "robotics", "vlsi", "iot", "hardware", "circuit", "electronics", "rover"]
    },
    {
      id: "main-auditorium",
      name: "Main Auditorium",
      zone: "North Cultural Plaza • Zone C",
      plate: "auditorium",
      shortTag: "Talks, Drives & Culturals",
      summary: "Air-conditioned plenary auditorium hosting pre-placement talks, guest lectures, convocations, and cultural showcase evenings.",
      departments: [
        "Main Plenary Hall (650+ capacity) with Dual Projection",
        "Seminar Hall B (Adjacent 140-seat technical lecture room)",
        "AV Control & Recording Booth",
        "Backstage Green Rooms & Event Registration Foyer"
      ],
      hours: "Open per scheduled events (typically 9:00 AM – 7:00 PM)",
      notices: [
        "CIR Pre-Placement Talk for January Core Engineering Drive scheduled Dec 10 at 2:00 PM.",
        "Dr. R. Subramanian's Microgrids Guest Lecture moved to Seminar Hall B on Thursday."
      ],
      tips: [
        "Arrive 15 minutes early for CIR placement briefings—front-row QR attendance closes sharply at start time.",
        "Seminar Hall B uses the side entrance facing the Academic Courtyard."
      ],
      keywords: ["auditorium", "audi", "hall", "stage", "seminar", "talk", "placement", "event"]
    },
    {
      id: "cafeteria",
      name: "Cafeteria",
      zone: "Central Student Commons • Zone B",
      plate: "cafeteria",
      shortTag: "Dining & Night Canteen",
      summary: "Breezy dining pavilion and student commons serving South Indian tiffin, lunch meals, fresh juices, and evening snacks.",
      departments: [
        "Main Meal & South Indian Tiffin Counter",
        "Juice, Tea & Coffee Kiosk",
        "Stationery & Print Reprography Stall (Adjacent Veranda)",
        "Exam-Week Extended Night Canteen Window"
      ],
      hours: "Mon–Sat: 7:30 AM – 8:30 PM | Exam-Week Night Counter (Hostellers): 9:00 PM – 11:30 PM",
      notices: [
        "Mess Committee added idiyappam, filter coffee, and millet sundal to the exam-week night menu.",
        "Print stall stocks spiral binding and A4 record sheets until 6:00 PM daily."
      ],
      tips: [
        "Peak lunch queue hits between 12:40 PM and 1:15 PM; grab lab record printouts before 12:30 PM.",
        "Keep UPI or exact change ready at the tea counter during the 3:15 PM break."
      ],
      keywords: ["cafeteria", "canteen", "mess", "food", "coffee", "tea", "dining", "lunch", "snack"]
    },
    {
      id: "sports-complex",
      name: "Sports Complex",
      zone: "West Athletics Grounds • Zone D",
      plate: "sports",
      shortTag: "Vengal Oval & Courts",
      summary: "Expansive outdoor and floodlit athletic grounds featuring the Vengal Cricket Oval, football turf, and badminton/basketball courts.",
      departments: [
        "Vengal Cricket Oval & Practice Nets",
        "Floodlit Outdoor Basketball & Volleyball Courts",
        "Indoor/Covered Badminton Courts & Table Tennis Room",
        "Physical Education Office & Equipment Issue Counter"
      ],
      hours: "Morning: 5:45 AM – 8:00 AM | Evening: 3:45 PM – 8:15 PM (Floodlights on from 6:00 PM)",
      notices: [
        "Men's & Women's Inter-House Badminton quarterfinals tonight at 6:15 PM.",
        "Inter-Department Football League resume match: ECE vs AI-DS tomorrow at 4:30 PM."
      ],
      tips: [
        "Carry non-marking court shoes for the badminton courts and deposit your student ID at the PE desk for shuttle/racket issue.",
        "Vengal ground gets brisk evening breeze after 5:00 PM—carry a light track jacket."
      ],
      keywords: ["sports", "cricket", "oval", "ground", "badminton", "basketball", "football", "court", "gym"]
    }
  ];

  /* ------------------------------------------------------------------------
     Initial Editorial Articles (16 Grounded Amrita Chennai Stories)
     ------------------------------------------------------------------------ */
  const INITIAL_ARTICLES = [
    {
      id: "art-lead-lab-evals",
      headline: "Odd Semester End-Term Lab Evaluations Begin Dec 14; Central Library Extends Hours Until 9:30 PM",
      deck: "Examination Cell releases department-wise practical slots while Academic Affairs clears extended evening study bays and intranet paper archives.",
      category: "Exams & Academics",
      author: "Raghavendra Nair, CSE '26",
      location: "Main Academic Block",
      spotId: "main-academic-block",
      timestamp: "Updated 24 mins ago",
      sortOrder: 1000,
      urgent: true,
      featured: "lead",
      plate: "academic",
      caption: "Main Academic Quadrangle at the Vengal campus ahead of odd-semester practical evaluations.",
      body: [
        "The Examination Cell at Amrita Vishwa Vidyapeetham, Chennai Campus has published the final schedule for odd-semester laboratory internal evaluations, commencing Monday, December 14 across Computer Science, AI & Data Science, Electronics, and Mechanical departments.",
        "Department coordinators confirmed that students must bring completed, faculty-signed observation records and wear formal lab attire for hardware and workshop sessions. Batch splits and lab room allocations have been pinned on the ground-floor notice board in the Main Academic Block as well as synced on AUMS.",
        "To support evening preparation, the Central Library will extend weekday closing hours from 6:30 PM to 9:30 PM beginning December 8 through December 23. Barcoded student ID cards are required for entry after 5:00 PM, and quiet individual desks on the first floor have been equipped with additional surge-protected power strips.",
        "Transport coordinators also confirmed that the 5:45 PM exam-special shuttle to Koyambedu, Avadi, and Red Hills will run on all weekdays during the evaluation window so day scholars can stay back for library hours without missing transit."
      ]
    },
    {
      id: "art-sec-cir-shortlist",
      headline: "CIR Releases Phase-I Internship & Placement Shortlist; 48 Final-Year Students Clear Technical Rounds",
      deck: "Pre-placement talks and domain interviews for January core engineering and software cohorts move to the Main Auditorium foyer this week.",
      category: "Placements",
      author: "Sneha Parthasarathy, CIR Student Desk",
      location: "Main Auditorium",
      spotId: "main-auditorium",
      timestamp: "2 hours ago",
      sortOrder: 990,
      urgent: false,
      featured: "secondary",
      plate: "auditorium",
      caption: "Pre-placement briefings and aptitude orientations convene in the Main Auditorium.",
      body: [
        "Corporate & Industry Relations (CIR) released the Phase-I winter shortlist on Monday morning, confirming that 48 final-year B.Tech students across CSE, ECE, and AI-DS have advanced to final HR and managerial rounds with visiting technology and embedded-systems firms.",
        "In addition, CIR announced an upcoming Pre-Placement Talk on Thursday, December 10 at 2:00 PM in the Main Auditorium for the January Core Engineering and VLSI recruitment drive. Third-year students targeting summer internships have also been invited to attend the briefing.",
        "Faculty placement mentors advise shortlisted candidates to review their project architecture slides and keep two printed copies of their verified AUMS transcripts ready before morning check-in."
      ]
    },
    {
      id: "art-sec-shuttle-timings",
      headline: "Transport Office Adds 5:45 PM Exam-Week Shuttles on Red Hills, Avadi, and Koyambedu Routes",
      deck: "Revised bus circular covers December 8–23 to accommodate late laboratory internals and extended library sessions at the Vengal campus.",
      category: "Notices & Campus Life",
      author: "Karthik Viswanathan, Campus Desk",
      location: "Vengal Main Gate",
      spotId: "main-academic-block",
      timestamp: "3 hours ago",
      sortOrder: 980,
      urgent: true,
      featured: "secondary",
      plate: "transport",
      caption: "Evening campus shuttles depart from the Vengal Main Gate boarding bays.",
      body: [
        "Following requests from student class representatives, the Transport Office has issued a circular adding a dedicated 5:45 PM departure alongside the regular 4:30 PM fleet for the remainder of the semester exam period.",
        "Buses #04 (Red Hills – Madhavaram), #09 (Avadi – Ambattur OT), and #14 (Poonamallee – Koyambedu) will board from Bay 2 near the Vengal Main Gate. Students staying past 4:30 PM must tap their bus pass or register on the transport portal before 2:00 PM on the same day.",
        "Morning pickup timings from all city boarding points remain unchanged. Students travelling via Tiruvallur town bus connections can also board the 5:30 PM feeder van to Periyapalayam junction."
      ]
    },
    {
      id: "art-aums-hallticket",
      headline: "AUMS Hall Ticket Generation Opens Friday; Attendance Condonation Window Closes Dec 11",
      deck: "Students with medical or club-duty exemptions must submit endorsed slips at Room A-104 before 4:00 PM Thursday.",
      category: "Exams & Academics",
      author: "Academic Desk",
      location: "Main Academic Block",
      spotId: "main-academic-block",
      timestamp: "4 hours ago",
      sortOrder: 970,
      urgent: true,
      plate: "academic",
      caption: "Academic Affairs counter at Room A-104 handles hall ticket clearances.",
      body: [
        "The Academic Office has notified all undergraduate cohorts that odd-semester theory hall tickets will go live for download on the AUMS portal this Friday at 10:00 AM.",
        "Students whose cumulative attendance falls within the condonation band must submit medical certificates or faculty-endorsed co-curricular duty forms at Room A-104 no later than 4:00 PM on December 11. Late submissions will not be processed before the weekend batch freeze.",
        "Once downloaded, hall tickets must be printed on A4 paper and verified against your physical Amrita ID card at the examination hall entrance."
      ]
    },
    {
      id: "art-ece-rtos-workshop",
      headline: "ECE Department Wraps Hands-On Embedded RTOS & Edge-AI Workshop at Robotics Lab",
      deck: "Sixty-four second- and third-year students benchmarked real-time sensor pipelines on STM32 and Jetson Nano kits.",
      category: "Exams & Academics",
      author: "Divya Balasubramanian, ECE '27",
      location: "ECE & Robotics Labs",
      spotId: "ece-robotics-labs",
      timestamp: "Yesterday, 6:40 PM",
      sortOrder: 960,
      urgent: false,
      plate: "robotics",
      caption: "Bench sessions inside Lab B-204 focused on deterministic task scheduling.",
      body: [
        "The Department of Electronics and Communication Engineering concluded a two-day practical workshop on FreeRTOS task scheduling and lightweight edge inference at Lab B-204 on Saturday afternoon.",
        "Participants built multi-threaded telemetry nodes capable of sampling IMU and ultrasonic arrays without dropping frames, guided by senior lab instructors and alumni engineers from Chennai's automotive electronics sector.",
        "Workshop kits and reference firmware repositories remain accessible for student mini-projects during Tuesday and Thursday evening fabrication hours."
      ]
    },
    {
      id: "art-guest-lecture-microgrids",
      headline: "Guest Lecture on Grid-Scale Renewable Microgrids Moved to Auditorium Seminar Hall B",
      deck: "Dr. R. Subramanian's Thursday session remains at 3:00 PM; IEEE Power & Energy chapter confirms open seating.",
      category: "Exams & Academics",
      author: "Priya Narayanan, EEE Desk",
      location: "Main Auditorium",
      spotId: "main-auditorium",
      timestamp: "Yesterday, 4:15 PM",
      sortOrder: 950,
      urgent: false,
      plate: "auditorium",
      caption: "Seminar Hall B adjoins the Main Auditorium north corridor.",
      body: [
        "Thursday's invited technical talk by Dr. R. Subramanian on inverter-dominated microgrids and Tamil Nadu's solar-storage corridors has been shifted from Classroom A-302 to Seminar Hall B to accommodate higher registration numbers.",
        "The lecture begins at 3:00 PM sharp. Registered attendees from third-year ECE, EEE, and Mechanical sections will receive one hour of seminar attendance credit upon scanning out at the foyer desk."
      ]
    },
    {
      id: "art-sports-cricket-final",
      headline: "Amritamayi House Clinches Inter-House Cricket Title in Final-Over Thriller at Vengal Oval",
      deck: "Opener Arjun Menon's unbeaten 64 and tight death bowling seal a six-run victory over Anandamayi House under floodlights.",
      category: "Sports",
      author: "Siddharth Raj, Sports Correspondent",
      location: "Sports Complex",
      spotId: "sports-complex",
      timestamp: "Yesterday, 8:20 PM",
      sortOrder: 945,
      urgent: false,
      plate: "sports",
      caption: "Vengal Cricket Oval hosted over 200 student spectators for the championship final.",
      body: [
        "In a tense finish at the Vengal Cricket Oval on Saturday evening, Amritamayi House defended 11 runs in the final over to lift the 2026 Inter-House T15 Cricket trophy against Anandamayi House.",
        "Batting first after winning the toss, Amritamayi posted 138/4 powered by third-year mechanical student Arjun Menon's composed 64 not out off 41 deliveries, including three straight boundaries over long-on in the eleventh over.",
        "Chasing 139, Anandamayi surged to 104/3 by the twelfth over before left-arm seamer Pranav Krishna delivered three consecutive yorkers in the final over to seal a six-run win. Physical Education Director Coach Murugan presented the rolling shield after the match."
      ]
    },
    {
      id: "art-sports-badminton",
      headline: "Men's & Women's Badminton Quarterfinal Fixtures Set for Floodlit Courts Tonight",
      deck: "Top seeds from CSE '26 and AI-DS '28 face off from 6:15 PM; non-marking shoes mandatory on court.",
      category: "Sports",
      author: "Siddharth Raj, Sports Correspondent",
      location: "Sports Complex",
      spotId: "sports-complex",
      timestamp: "5 hours ago",
      sortOrder: 940,
      urgent: false,
      plate: "sports",
      caption: "Evening knockout fixtures resume under court floodlights at 6:15 PM.",
      body: [
        "The Sports Committee has released the quarterfinal draw for the annual Amrita Chennai Open Badminton Championship, with matches starting tonight at 6:15 PM at the covered Sports Complex courts.",
        "In the women's singles bracket, defending champion Keerthana S. (ECE '26) meets first-year challenger Sahana Rao (CSE '29) on Court 1, while men's doubles top seeds Vikram and Ashwin open play on Court 2.",
        "Players must report 15 minutes ahead of their match call in non-marking court shoes; spare Yonex Mavis 350 shuttles will be issued at the PE desk."
      ]
    },
    {
      id: "art-sports-football",
      headline: "Inter-Department Football League: CSE Second Years Hold Mechanical to 1–1 Draw",
      deck: "Late equaliser off a corner kick keeps Group B qualification wide open ahead of Wednesday's decider.",
      category: "Sports",
      author: "Nikhil Thomas, Sports Desk",
      location: "Sports Complex",
      spotId: "sports-complex",
      timestamp: "Dec 5, 2026",
      sortOrder: 920,
      urgent: false,
      plate: "sports",
      caption: "Group B table remains tightly contested with two matchdays left.",
      body: [
        "Mechanical Engineering's early first-half strike was cancelled out in the 58th minute as CSE Second Years salvaged a 1–1 draw in wet turf conditions at the West Athletics Grounds.",
        "Both sides now sit level on four points in Group B, setting up a decisive Wednesday evening fixture at 4:30 PM."
      ]
    },
    {
      id: "art-hackathon-winter",
      headline: "24-Hour Winter Campus Hackathon Opens Registrations; Focus on Tiruvallur Civic Tech",
      deck: "Teams of 2–4 can submit tracks on water-table telemetry, commuter transit, and Tamil OCR tools before Dec 12.",
      category: "Culturals & Clubs",
      author: "Ananya Krishnan, Coding Club",
      location: "Main Academic Block",
      spotId: "main-academic-block",
      timestamp: "6 hours ago",
      sortOrder: 935,
      urgent: false,
      plate: "academic",
      caption: "Mentorship checkpoints will run inside the Academic Block ground-floor seminar bays.",
      body: [
        "The Coding Club and Institution's Innovation Council (IIC) have opened team registrations for the 2026 Winter Campus Hackathon, scheduled immediately following the final theory exam wrap-up.",
        "This semester's problem statements centre on practical challenges around Vengal and Tiruvallur district: groundwater sensor dashboards, rural bus arrival prediction, and bilingual Tamil-English document accessibility.",
        "Teams of two to four students across any year or branch can register on the Coding Club portal before December 12 at 11:59 PM. Hardware kits from the Robotics Lab will be available for IoT track finalists."
      ]
    },
    {
      id: "art-ieee-cp-ladder",
      headline: "IEEE Student Branch & Coding Club Launch Combined Competitive Programming Ladder",
      deck: "Weekly 90-minute rated campus contests resume with beginner-friendly editorial walkthroughs.",
      category: "Culturals & Clubs",
      author: "Harishankar Iyer, IEEE Branch",
      location: "ECE & Robotics Labs",
      spotId: "ece-robotics-labs",
      timestamp: "Dec 6, 2026",
      sortOrder: 930,
      urgent: false,
      plate: "robotics",
      caption: "First-year orientation sessions cover STL, graphs, and time-complexity debugging.",
      body: [
        "Aiming to help first- and second-year undergraduates build consistent problem-solving habits ahead of internship seasons, the IEEE Student Branch and Coding Club have merged their weekly practice contests into a unified Amrita Chennai Ladder.",
        "Division 2 tracks focus on arrays, prefix sums, and recursion, while Division 1 tackles dynamic programming and network flows. Post-contest editorial discussions run every Wednesday at 4:45 PM."
      ]
    },
    {
      id: "art-raga-natya-evening",
      headline: "Raga & Natya Clubs Wrap Acoustic Evening at Courtyard; Spring Fest Auditions Open",
      deck: "Unplugged Carnatic-indie sets drew a packed student crowd; vocal, percussion, and classical dance tryouts begin Dec 18.",
      category: "Culturals & Clubs",
      author: "Shruti Sundaram, Cultural Desk",
      location: "Main Auditorium",
      spotId: "main-auditorium",
      timestamp: "Dec 5, 2026",
      sortOrder: 915,
      urgent: false,
      plate: "auditorium",
      caption: "Cultural club coordinators announced audition slots for next semester's annual fest.",
      body: [
        "Friday evening's acoustic showcase at the Academic Quadrangle featured seven student ensembles blending Carnatic ragas, acoustic guitar arrangements, and percussive cajon sets.",
        "Following the performance, Raga (Music) and Natya (Dance) coordinators opened preliminary sign-up sheets for the upcoming spring cultural fest squad. Auditions will take place in the Auditorium green foyer on December 18."
      ]
    },
    {
      id: "art-placements-core-prep",
      headline: "Core Engineering Prep Clinic: Mock Interviews & Resume Reviews Open for Third-Year Cohorts",
      deck: "Alumni engineers from Chennai R&D hubs will host weekend portfolio reviews ahead of January drives.",
      category: "Placements",
      author: "CIR Student Desk",
      location: "Main Auditorium",
      spotId: "main-auditorium",
      timestamp: "Dec 6, 2026",
      sortOrder: 925,
      urgent: false,
      plate: "auditorium",
      caption: "One-on-one portfolio reviews cover embedded firmware, CAD, and backend systems.",
      body: [
        "Ahead of January internship shortlisting, the CIR office has scheduled two Saturday resume and technical mock clinics led by Amrita Chennai alumni currently working in semiconductor, cloud, and automotive R&D teams.",
        "Students must upload a single-page LaTeX or clean PDF resume by Friday noon to receive an assigned 20-minute review slot."
      ]
    },
    {
      id: "art-alumni-systems-note",
      headline: "Alumni Career Note: Navigating Your First Systems Engineering Role Without Burning Out",
      deck: "2023 CSE alumnus Aravindhan K. reflects on moving from Vengal lab projects to production incident debugging.",
      category: "Placements",
      author: "Aravindhan K., Class of '23",
      location: "Central Library",
      spotId: "central-library",
      timestamp: "Dec 4, 2026",
      sortOrder: 905,
      urgent: false,
      plate: "library",
      caption: "Alumni column series shares practical notes from recent graduates.",
      body: [
        "When I sat in the Central Library reading room three Decembers ago preparing for placement interviews, I assumed the hardest part of industry work would be memorizing algorithmic tricks.",
        "Within my first six months on a distributed storage team in Chennai, I learned that reading unfamiliar codebases calmly, writing clear postmortems, and asking sharp debugging questions matter far more than speed alone. My advice to final-year students: treat your semester lab documentation and team projects seriously—those habits carry straight into your first engineering job."
      ]
    },
    {
      id: "art-library-question-papers",
      headline: "Central Library Digitizes Six Years of Semester Question Papers on Campus Intranet",
      deck: "Indexed PDFs across all B.Tech branches are now searchable by course code from campus Wi-Fi and library terminals.",
      category: "Notices & Campus Life",
      author: "Library & Media Desk",
      location: "Central Library",
      spotId: "central-library",
      timestamp: "Dec 6, 2026",
      sortOrder: 928,
      urgent: false,
      plate: "library",
      caption: "Students can access the intranet archive from any campus Wi-Fi segment.",
      body: [
        "The Central Library digital archive team has finished scanning and indexing six academic years of odd- and even-semester question papers across CSE, ECE, AI-DS, and Mechanical curricula.",
        "Students connected to the campus Wi-Fi or using the Ground Floor digital library terminals can query papers directly by course code without waiting at the photocopy counter."
      ]
    },
    {
      id: "art-hostel-night-canteen",
      headline: "Hostel & Mess Committee Shares Exam-Week Night Canteen Menu and Extended Timings",
      deck: "Hot idiyappam, ginger tea, filter coffee, and millet snacks available from 9:00 PM to 11:30 PM at Cafeteria window.",
      category: "Notices & Campus Life",
      author: "Hostel & Mess Representatives",
      location: "Cafeteria",
      spotId: "cafeteria",
      timestamp: "5 hours ago",
      sortOrder: 938,
      urgent: false,
      plate: "cafeteria",
      caption: "The Cafeteria night counter operates exclusively for hostel residents during exam weeks.",
      body: [
        "In coordination with the Chief Warden's office, the Hostel & Mess Committee has finalized the exam-week night canteen schedule starting Monday, December 8.",
        "Hostel residents may visit the Cafeteria east serving window between 9:00 PM and 11:30 PM for light supper items, warm milk, tea, and filter coffee. Students are reminded to carry hostel ID tags and keep noise levels low near the residential corridors after 10:30 PM."
      ]
    }
  ];

  const CATEGORY_INFO = {
    "Exams & Academics": "Semester schedules, AUMS circulars, lab internals, workshops, and guest lectures across departments.",
    "Placements": "Corporate & Industry Relations (CIR) shortlists, pre-placement talks, internship clinics, and alumni career notes.",
    "Sports": "Vengal Oval cricket, floodlit badminton, football leagues, and inter-house tournament fixtures.",
    "Culturals & Clubs": "Hackathons, IEEE Student Branch, Coding Club ladders, Raga, Natya, and student society updates.",
    "Notices & Campus Life": "Transport shuttle schedules, Central Library hours, hostel & mess circulars, and Vengal campus life."
  };

  const DEFAULT_POLL_COUNTS = {
    "Central Library": 64,
    "Academic Block Courtyard": 31,
    "Cafeteria": 22,
    "Hostel Study Room": 41
  };

  /* ------------------------------------------------------------------------
     Application State
     ------------------------------------------------------------------------ */
  const state = {
    activeSection: "Front Page",
    searchQuery: "",
    showSavedOnly: false,
    bookmarks: loadJSON(STORAGE_KEYS.BOOKMARKS, []),
    userPosts: loadJSON(STORAGE_KEYS.USER_POSTS, []),
    pollVote: localStorage.getItem(STORAGE_KEYS.POLL_VOTE) || "",
    pollCounts: loadJSON(STORAGE_KEYS.POLL_COUNTS, DEFAULT_POLL_COUNTS),
    selectedSpotId: CAMPUS_SPOTS[0].id,
    lensMatchReason: "Selected default Vengal campus landmark",
    tickerIndex: 0,
    tickerPaused: false,
    tickerTimer: null,
    currentModalArticleId: null,
    pendingPostImage: null
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const el = {
    liveDate: document.getElementById("live-date"),
    themeBtns: document.querySelectorAll(".theme-btn"),
    savedToggleBtn: document.getElementById("saved-toggle-btn"),
    savedCount: document.getElementById("saved-count"),
    openLensBtn: document.getElementById("open-lens-btn"),
    openNewsroomBtn: document.getElementById("open-newsroom-btn"),
    railPostBtn: document.getElementById("rail-post-btn"),
    mastheadHomeLink: document.getElementById("masthead-home-link"),

    tickerItemBtn: document.getElementById("ticker-item-btn"),
    tickerBadge: document.getElementById("ticker-badge"),
    tickerText: document.getElementById("ticker-text"),
    tickerPrevBtn: document.getElementById("ticker-prev-btn"),
    tickerPauseBtn: document.getElementById("ticker-pause-btn"),
    tickerNextBtn: document.getElementById("ticker-next-btn"),

    navTabs: document.querySelectorAll(".nav-tab"),
    searchInput: document.getElementById("search-input"),
    clearSearchBtn: document.getElementById("clear-search-btn"),

    newspaperView: document.getElementById("newspaper-view"),
    filterBanner: document.getElementById("filter-banner"),
    filterKicker: document.getElementById("filter-kicker"),
    filterTitle: document.getElementById("filter-title"),
    resetFilterBtn: document.getElementById("reset-filter-btn"),
    editorialPrimary: document.getElementById("editorial-primary"),
    campusBriefsList: document.getElementById("campus-briefs-list"),

    pollOptions: document.getElementById("poll-options"),
    pollTotalVotes: document.getElementById("poll-total-votes"),
    pollFootnote: document.getElementById("poll-footnote"),

    campusLensView: document.getElementById("campus-lens-view"),
    lensBackBtn: document.getElementById("lens-back-btn"),
    lensDropzone: document.getElementById("lens-dropzone"),
    lensFileInput: document.getElementById("lens-file-input"),
    lensCameraInput: document.getElementById("lens-camera-input"),
    lensBrowseBtn: document.getElementById("lens-browse-btn"),
    lensCameraBtn: document.getElementById("lens-camera-btn"),
    dropzoneEmpty: document.getElementById("dropzone-empty"),
    dropzonePreview: document.getElementById("dropzone-preview"),
    lensPreviewImg: document.getElementById("lens-preview-img"),
    lensPreviewMeta: document.getElementById("lens-preview-meta"),
    lensClearPhotoBtn: document.getElementById("lens-clear-photo-btn"),
    geminiApiKey: document.getElementById("gemini-api-key"),
    saveApiKeyBtn: document.getElementById("save-api-key-btn"),
    visionKeyStatus: document.getElementById("vision-key-status"),
    sampleSpotsGrid: document.getElementById("sample-spots-grid"),
    lensGuideCard: document.getElementById("lens-guide-card"),

    articleModal: document.getElementById("article-modal"),
    modalCategory: document.getElementById("modal-category"),
    modalUrgent: document.getElementById("modal-urgent"),
    modalBookmarkBtn: document.getElementById("modal-bookmark-btn"),
    modalBookmarkLabel: document.getElementById("modal-bookmark-label"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalHeadline: document.getElementById("modal-headline"),
    modalDeck: document.getElementById("modal-deck"),
    modalAuthor: document.getElementById("modal-author"),
    modalLocation: document.getElementById("modal-location"),
    modalTime: document.getElementById("modal-time"),
    modalReadtime: document.getElementById("modal-readtime"),
    modalVisual: document.getElementById("modal-visual"),
    modalCaption: document.getElementById("modal-caption"),
    modalContent: document.getElementById("modal-content"),
    modalSpotLinkWrap: document.getElementById("modal-spot-link-wrap"),
    modalSpotName: document.getElementById("modal-spot-name"),
    modalOpenSpotBtn: document.getElementById("modal-open-spot-btn"),

    newsroomBackdrop: document.getElementById("newsroom-backdrop"),
    closeNewsroomBtn: document.getElementById("close-newsroom-btn"),
    cancelNewsroomBtn: document.getElementById("cancel-newsroom-btn"),
    newsroomForm: document.getElementById("newsroom-form"),
    postHeadline: document.getElementById("post-headline"),
    postCategory: document.getElementById("post-category"),
    postLocation: document.getElementById("post-location"),
    postByline: document.getElementById("post-byline"),
    postBody: document.getElementById("post-body"),
    postImage: document.getElementById("post-image"),
    postImagePreviewWrap: document.getElementById("post-image-preview-wrap"),
    postImagePreview: document.getElementById("post-image-preview"),
    removePostImageBtn: document.getElementById("remove-post-image-btn"),
    postUrgent: document.getElementById("post-urgent"),
    formError: document.getElementById("form-error"),
    submittedCountNote: document.getElementById("submitted-count-note"),
    resetDemoBtn: document.getElementById("reset-demo-btn"),

    footerJumpBtns: document.querySelectorAll("[data-jump-section]"),
    footerLensBtn: document.getElementById("footer-lens-btn"),
    footerNewsroomBtn: document.getElementById("footer-newsroom-btn"),
    toast: document.getElementById("toast")
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      showToast("Browser storage is full; some items could not be saved locally.");
    }
  }

  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  function getAllArticles() {
    // User-submitted posts come first so fresh campus updates hit the Front Page immediately
    return [...state.userPosts, ...INITIAL_ARTICLES];
  }

  function getArticleById(id) {
    return getAllArticles().find((a) => a.id === id) || null;
  }

  function estimateReadTime(article) {
    const words = article.body.join(" ").trim().split(/\s+/).length;
    const mins = Math.max(1, Math.round(words / 180));
    return `${mins} min read`;
  }

  function renderArticleVisual(article) {
    if (article.imageDataUrl) {
      return `<img src="${article.imageDataUrl}" alt="${escapeHTML(article.headline)}" />`;
    }
    return createEditorialPlate(article.plate || "academic", article.headline);
  }

  function isBookmarked(id) {
    return state.bookmarks.includes(id);
  }

  let toastTimer = null;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 3000);
  }

  function formatLiveDate() {
    const now = new Date();
    const formatted = now.toLocaleDateString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    el.liveDate.textContent = formatted;
    el.liveDate.dateTime = now.toISOString().split("T")[0];
  }

  /* ------------------------------------------------------------------------
     Theme Management
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    const valid = ["light", "sepia", "dark"].includes(theme) ? theme : "light";
    document.documentElement.setAttribute("data-theme", valid);
    localStorage.setItem(STORAGE_KEYS.THEME, valid);
    el.themeBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.themeValue === valid);
    });
  }

  /* ------------------------------------------------------------------------
     Live Campus Wire Ticker
     ------------------------------------------------------------------------ */
  function getTickerItems() {
    const all = getAllArticles();
    const urgent = all.filter((a) => a.urgent);
    return urgent.length ? urgent : all.slice(0, 4);
  }

  function renderTickerItem() {
    const items = getTickerItems();
    if (!items.length) return;
    state.tickerIndex = ((state.tickerIndex % items.length) + items.length) % items.length;
    const current = items[state.tickerIndex];
    el.tickerBadge.textContent = current.urgent ? "URGENT" : "NOTICE";
    el.tickerBadge.classList.toggle("is-notice", !current.urgent);
    el.tickerText.textContent = `${current.headline} (${current.location})`;
    el.tickerItemBtn.dataset.articleId = current.id;
  }

  function startTicker() {
    clearInterval(state.tickerTimer);
    state.tickerTimer = setInterval(() => {
      if (!state.tickerPaused) {
        state.tickerIndex += 1;
        renderTickerItem();
      }
    }, 5200);
  }

  /* ------------------------------------------------------------------------
     Rendering: Newspaper Broadsheet & Categories
     ------------------------------------------------------------------------ */
  function updateSavedUI() {
    el.savedCount.textContent = String(state.bookmarks.length);
    el.savedToggleBtn.setAttribute("aria-pressed", String(state.showSavedOnly));
  }

  function bookmarkButtonHTML(id) {
    const saved = isBookmarked(id);
    return `
      <button type="button" class="bookmark-icon-btn ${saved ? "is-saved" : ""}" data-bookmark-id="${escapeHTML(id)}" aria-label="${saved ? "Remove bookmark" : "Save article"}" title="${saved ? "Remove from Saved" : "Save for later"}">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
        </svg>
        <span>${saved ? "Saved" : "Save"}</span>
      </button>
    `;
  }

  function buildMetaBadges(article) {
    const urgentBadge = article.urgent ? `<span class="urgent-tag">Urgent Notice</span>` : "";
    const readerBadge = article.userSubmitted ? `<span class="reader-badge">Student Newsroom</span>` : "";
    return `
      <div class="kicker-row">
        <span class="kicker-tag">${escapeHTML(article.category)}</span>
        ${urgentBadge}
        ${readerBadge}
      </div>
    `;
  }

  function renderLeadCard(article) {
    return `
      <article class="lead-story">
        <div class="story-meta-top">
          ${buildMetaBadges(article)}
          ${bookmarkButtonHTML(article.id)}
        </div>
        <div class="story-link" data-open-article="${escapeHTML(article.id)}" tabindex="0" role="button">
          <h2 class="lead-headline">${escapeHTML(article.headline)}</h2>
          <p class="lead-deck">${escapeHTML(article.deck)}</p>
        </div>
        <div class="byline-bar">
          <span class="byline-author">${escapeHTML(article.author)}</span>
          <span class="meta-sep" aria-hidden="true">•</span>
          <span>${escapeHTML(article.location)}</span>
          <span class="meta-sep" aria-hidden="true">•</span>
          <span>${escapeHTML(article.timestamp)}</span>
          <span class="meta-sep" aria-hidden="true">•</span>
          <span>${estimateReadTime(article)}</span>
        </div>
        <figure class="lead-figure story-link" data-open-article="${escapeHTML(article.id)}">
          <div class="editorial-visual">${renderArticleVisual(article)}</div>
          <figcaption class="figure-caption">${escapeHTML(article.caption || `${article.location} — Chronicle Campus Desk`)}</figcaption>
        </figure>
        <p class="lead-excerpt">${escapeHTML(article.body[0])}</p>
        <button type="button" class="read-more-btn" data-open-article="${escapeHTML(article.id)}">Read full dispatch &rarr;</button>
      </article>
    `;
  }

  function renderSecondaryCard(article) {
    return `
      <article class="story-card">
        <div>
          <div class="story-meta-top">
            ${buildMetaBadges(article)}
            ${bookmarkButtonHTML(article.id)}
          </div>
          <div class="card-visual story-link" data-open-article="${escapeHTML(article.id)}">
            ${renderArticleVisual(article)}
          </div>
          <div class="story-link" data-open-article="${escapeHTML(article.id)}" tabindex="0" role="button">
            <h3 class="card-headline">${escapeHTML(article.headline)}</h3>
          </div>
          <p class="card-excerpt">${escapeHTML(article.deck || article.body[0].slice(0, 140) + "…")}</p>
        </div>
        <div class="card-footer">
          <span><strong>${escapeHTML(article.author)}</strong> • ${escapeHTML(article.timestamp)}</span>
          <button type="button" class="read-more-btn" data-open-article="${escapeHTML(article.id)}">Read &rarr;</button>
        </div>
      </article>
    `;
  }

  function renderCompactCard(article) {
    return `
      <article class="compact-card">
        <div>
          <div class="story-meta-top">
            ${buildMetaBadges(article)}
            ${bookmarkButtonHTML(article.id)}
          </div>
          <div class="story-link" data-open-article="${escapeHTML(article.id)}" tabindex="0" role="button">
            <h3 class="compact-headline">${escapeHTML(article.headline)}</h3>
          </div>
          <p class="compact-excerpt">${escapeHTML(article.deck || article.body[0].slice(0, 120) + "…")}</p>
        </div>
        <div class="card-footer">
          <span>${escapeHTML(article.location)} • ${escapeHTML(article.timestamp)}</span>
          <button type="button" class="read-more-btn" data-open-article="${escapeHTML(article.id)}">Open &rarr;</button>
        </div>
      </article>
    `;
  }

  function renderCampusBriefs() {
    const all = getAllArticles();
    const briefs = all.slice(3, 9);
    el.campusBriefsList.innerHTML = briefs
      .map(
        (item) => `
        <li class="brief-item">
          <button type="button" class="brief-btn" data-open-article="${escapeHTML(item.id)}">
            <span class="brief-meta">
              <span>${escapeHTML(item.category)}</span>
              <span class="brief-time">• ${escapeHTML(item.timestamp)}</span>
            </span>
            <span class="brief-headline">${escapeHTML(item.headline)}</span>
          </button>
        </li>`
      )
      .join("");
  }

  function renderNewspaper() {
    const isLens = state.activeSection === "Campus Lens";
    el.campusLensView.hidden = !isLens;
    el.newspaperView.hidden = isLens;

    el.navTabs.forEach((tab) => {
      const active = tab.dataset.section === state.activeSection && !state.showSavedOnly;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (isLens) {
      renderSampleSpots();
      renderCampusGuide();
      return;
    }

    const all = getAllArticles();
    let filtered = all;
    const q = state.searchQuery.trim().toLowerCase();

    if (state.showSavedOnly) {
      filtered = all.filter((a) => isBookmarked(a.id));
      el.filterBanner.hidden = false;
      el.filterKicker.textContent = "READING LIST";
      el.filterTitle.textContent = `Saved Articles (${filtered.length})`;
    } else if (q) {
      filtered = all.filter((a) => {
        const hay = `${a.headline} ${a.deck} ${a.category} ${a.author} ${a.location} ${a.body.join(" ")}`.toLowerCase();
        return hay.includes(q);
      });
      el.filterBanner.hidden = false;
      el.filterKicker.textContent = "SEARCH RESULTS";
      el.filterTitle.textContent = `Matches for "${state.searchQuery.trim()}" (${filtered.length})`;
    } else {
      el.filterBanner.hidden = true;
      if (state.activeSection !== "Front Page") {
        filtered = all.filter((a) => a.category === state.activeSection);
      }
    }

    if (!filtered.length) {
      el.editorialPrimary.innerHTML = `
        <div class="empty-state-box">
          <h3>No matching dispatches found</h3>
          <p>${state.showSavedOnly ? "Bookmark any story using the Save icon to keep it in your campus reading list." : "Try clearing your search filter or switching back to the Front Page."}</p>
          <button type="button" class="btn-secondary" id="inline-reset-btn">Return to Front Page</button>
        </div>
      `;
      const inlineReset = document.getElementById("inline-reset-btn");
      if (inlineReset) inlineReset.addEventListener("click", resetToFrontPage);
      return;
    }

    // Front Page asymmetric broadsheet layout
    if (state.activeSection === "Front Page" && !q && !state.showSavedOnly) {
      const lead = filtered[0];
      const secondary = filtered.slice(1, 3);
      const dispatches = filtered.slice(3, 11);

      el.editorialPrimary.innerHTML = `
        ${renderLeadCard(lead)}
        ${secondary.length ? `<div class="secondary-grid">${secondary.map(renderSecondaryCard).join("")}</div>` : ""}
        <div class="section-divider-head">
          <h2>Campus Dispatches</h2>
          <span>Across all departments &amp; clubs</span>
        </div>
        <div class="dispatches-grid">
          ${dispatches.map(renderCompactCard).join("")}
        </div>
      `;
    } else {
      // Category / Search / Saved view
      const headerBlock =
        !q && !state.showSavedOnly && CATEGORY_INFO[state.activeSection]
          ? `
            <div class="category-masthead">
              <span class="kicker-tag">Chronicle Section Desk</span>
              <h2>${escapeHTML(state.activeSection)}</h2>
              <p>${escapeHTML(CATEGORY_INFO[state.activeSection])}</p>
            </div>
          `
          : "";

      const lead = filtered[0];
      const rest = filtered.slice(1);
      el.editorialPrimary.innerHTML = `
        ${headerBlock}
        ${renderLeadCard(lead)}
        ${rest.length ? `<div class="dispatches-grid">${rest.map(renderCompactCard).join("")}</div>` : ""}
      `;
    }

    renderCampusBriefs();
  }

  function resetToFrontPage() {
    state.activeSection = "Front Page";
    state.searchQuery = "";
    state.showSavedOnly = false;
    el.searchInput.value = "";
    el.clearSearchBtn.hidden = true;
    updateSavedUI();
    renderNewspaper();
  }

  /* ------------------------------------------------------------------------
     Quick Campus Poll
     ------------------------------------------------------------------------ */
  function renderPoll() {
    const entries = Object.entries(state.pollCounts);
    const total = entries.reduce((sum, [, count]) => sum + count, 0);
    el.pollTotalVotes.textContent = `${total} votes`;

    el.pollOptions.innerHTML = entries
      .map(([option, count]) => {
        const pct = total ? Math.round((count / total) * 100) : 0;
        const chosen = state.pollVote === option;
        const showBars = Boolean(state.pollVote);
        return `
          <button type="button" class="poll-option-btn ${chosen ? "is-chosen" : ""}" data-poll-option="${escapeHTML(option)}">
            <span class="poll-bar-fill" style="width: ${showBars ? pct : 0}%"></span>
            <span class="poll-option-content">
              <span class="poll-option-label">${chosen ? "✓ " : ""}${escapeHTML(option)}</span>
              <span class="poll-option-pct">${showBars ? `${pct}% (${count})` : "Vote"}</span>
            </span>
          </button>
        `;
      })
      .join("");

    el.pollFootnote.textContent = state.pollVote
      ? `You voted for "${state.pollVote}". Click another option to switch.`
      : "Click an option to cast your vote.";
  }

  function handlePollVote(option) {
    if (!Object.prototype.hasOwnProperty.call(state.pollCounts, option)) return;
    if (state.pollVote === option) return;

    if (state.pollVote && state.pollCounts[state.pollVote] > 0) {
      state.pollCounts[state.pollVote] -= 1;
    }
    state.pollCounts[option] += 1;
    state.pollVote = option;

    localStorage.setItem(STORAGE_KEYS.POLL_VOTE, option);
    saveJSON(STORAGE_KEYS.POLL_COUNTS, state.pollCounts);
    renderPoll();
    showToast(`Vote recorded for ${option}.`);
  }

  /* ------------------------------------------------------------------------
     Bookmarks & Article Reader Modal
     ------------------------------------------------------------------------ */
  function toggleBookmark(id) {
    const idx = state.bookmarks.indexOf(id);
    if (idx === -1) {
      state.bookmarks.push(id);
      showToast("Article saved to your reading list.");
    } else {
      state.bookmarks.splice(idx, 1);
      showToast("Removed from saved articles.");
    }
    saveJSON(STORAGE_KEYS.BOOKMARKS, state.bookmarks);
    updateSavedUI();
    renderNewspaper();

    if (state.currentModalArticleId === id) {
      syncModalBookmarkButton(id);
    }
  }

  function syncModalBookmarkButton(id) {
    const saved = isBookmarked(id);
    el.modalBookmarkBtn.setAttribute("aria-pressed", String(saved));
    el.modalBookmarkLabel.textContent = saved ? "Saved" : "Save";
  }

  function openArticleModal(id) {
    const article = getArticleById(id);
    if (!article) return;

    state.currentModalArticleId = id;
    el.modalCategory.textContent = article.category;
    el.modalUrgent.hidden = !article.urgent;
    el.modalHeadline.textContent = article.headline;
    el.modalDeck.textContent = article.deck || "";
    el.modalDeck.hidden = !article.deck;
    el.modalAuthor.textContent = `By ${article.author}`;
    el.modalLocation.textContent = article.location;
    el.modalTime.textContent = article.timestamp;
    el.modalReadtime.textContent = estimateReadTime(article);
    el.modalVisual.innerHTML = renderArticleVisual(article);
    el.modalCaption.textContent = article.caption || `${article.location} — Amrita Chennai Campus`;
    el.modalContent.innerHTML = article.body.map((p) => `<p>${escapeHTML(p)}</p>`).join("");

    const matchedSpot =
      CAMPUS_SPOTS.find((s) => s.id === article.spotId) ||
      CAMPUS_SPOTS.find((s) => s.name.toLowerCase() === article.location.toLowerCase());

    if (matchedSpot) {
      el.modalSpotLinkWrap.hidden = false;
      el.modalSpotName.textContent = matchedSpot.name;
      el.modalOpenSpotBtn.dataset.spotId = matchedSpot.id;
    } else {
      el.modalSpotLinkWrap.hidden = true;
    }

    syncModalBookmarkButton(id);
    el.articleModal.hidden = false;
    document.body.style.overflow = "hidden";
    el.modalCloseBtn.focus();
  }

  function closeArticleModal() {
    el.articleModal.hidden = true;
    state.currentModalArticleId = null;
    if (el.newsroomBackdrop.hidden) {
      document.body.style.overflow = "";
    }
  }

  /* ------------------------------------------------------------------------
     Student Newsroom ("Post an Update") Drawer
     ------------------------------------------------------------------------ */
  function updateSubmittedCountNote() {
    const n = state.userPosts.length;
    el.submittedCountNote.textContent = `${n} student-submitted ${n === 1 ? "update" : "updates"} stored locally`;
  }

  function openNewsroomDrawer() {
    el.formError.hidden = true;
    updateSubmittedCountNote();
    el.newsroomBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    el.postHeadline.focus();
  }

  function closeNewsroomDrawer() {
    el.newsroomBackdrop.hidden = true;
    if (el.articleModal.hidden) {
      document.body.style.overflow = "";
    }
  }

  function compressImageFile(file, maxWidth = 960) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Could not read file."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Invalid image file."));
        img.onload = () => {
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function mapLocationToPlate(location, category) {
    const loc = location.toLowerCase();
    if (loc.includes("library")) return "library";
    if (loc.includes("robotics") || loc.includes("ece")) return "robotics";
    if (loc.includes("auditorium")) return "auditorium";
    if (loc.includes("cafeteria")) return "cafeteria";
    if (loc.includes("sports")) return "sports";
    if (loc.includes("gate") || category === "Notices & Campus Life") return "transport";
    return "academic";
  }

  function handleNewsroomSubmit(event) {
    event.preventDefault();
    const headline = el.postHeadline.value.trim();
    const category = el.postCategory.value;
    const location = el.postLocation.value;
    const byline = el.postByline.value.trim();
    const bodyRaw = el.postBody.value.trim();
    const urgent = el.postUrgent.checked;

    if (!headline || !byline || !bodyRaw) {
      el.formError.textContent = "Please fill in the headline, reporter/club byline, and article body.";
      el.formError.hidden = false;
      return;
    }

    const paragraphs = bodyRaw
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);

    const matchedSpot = CAMPUS_SPOTS.find((s) => s.name.toLowerCase() === location.toLowerCase());

    const newPost = {
      id: `user-post-${Date.now()}`,
      headline,
      deck: paragraphs[0].length > 155 ? `${paragraphs[0].slice(0, 152)}…` : paragraphs[0],
      category,
      author: byline,
      location,
      spotId: matchedSpot ? matchedSpot.id : "main-academic-block",
      timestamp: "Just now",
      urgent,
      userSubmitted: true,
      plate: mapLocationToPlate(location, category),
      imageDataUrl: state.pendingPostImage,
      caption: `${location} — Filed via Student Newsroom by ${byline}`,
      body: paragraphs
    };

    state.userPosts.unshift(newPost);
    saveJSON(STORAGE_KEYS.USER_POSTS, state.userPosts);

    // Reset form
    el.newsroomForm.reset();
    state.pendingPostImage = null;
    el.postImagePreviewWrap.hidden = true;
    el.formError.hidden = true;
    updateSubmittedCountNote();
    closeNewsroomDrawer();

    // Jump to Front Page so the published story is immediately visible
    state.activeSection = "Front Page";
    state.showSavedOnly = false;
    state.searchQuery = "";
    el.searchInput.value = "";
    el.clearSearchBtn.hidden = true;
    updateSavedUI();
    renderTickerItem();
    renderNewspaper();
    showToast("Published to The Amrita Chronicle front page.");
  }

  /* ------------------------------------------------------------------------
     Campus Lens: Photo Spotter, Local Matcher & Optional Gemini Vision
     ------------------------------------------------------------------------ */
  function openCampusLens(spotId) {
    state.activeSection = "Campus Lens";
    state.showSavedOnly = false;
    if (spotId) {
      state.selectedSpotId = spotId;
      const spot = CAMPUS_SPOTS.find((s) => s.id === spotId);
      if (spot) {
        state.lensMatchReason = `Opened guide for ${spot.name}`;
      }
    }
    updateSavedUI();
    renderNewspaper();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderSampleSpots() {
    el.sampleSpotsGrid.innerHTML = CAMPUS_SPOTS.map((spot) => {
      const selected = spot.id === state.selectedSpotId;
      return `
        <button type="button" class="sample-spot-card ${selected ? "is-selected" : ""}" data-select-spot="${spot.id}">
          <div class="sample-thumb">${createEditorialPlate(spot.plate, spot.name)}</div>
          <div class="sample-spot-info">
            <strong>${escapeHTML(spot.name)}</strong>
            <span>${escapeHTML(spot.shortTag)}</span>
          </div>
        </button>
      `;
    }).join("");
  }

  function renderCampusGuide() {
    const spot = CAMPUS_SPOTS.find((s) => s.id === state.selectedSpotId) || CAMPUS_SPOTS[0];
    const optionsHTML = CAMPUS_SPOTS.map(
      (s) => `<option value="${s.id}" ${s.id === spot.id ? "selected" : ""}>${escapeHTML(s.name)}</option>`
    ).join("");

    // Also include any live user-submitted notices tagged to this spot
    const liveNotices = state.userPosts
      .filter((p) => p.location.toLowerCase() === spot.name.toLowerCase())
      .map((p) => `${p.headline} (Filed ${p.timestamp})`);

    const allNotices = [...liveNotices, ...spot.notices];

    el.lensGuideCard.innerHTML = `
      <div class="guide-match-banner">
        <span><strong>Guide Match:</strong> ${escapeHTML(state.lensMatchReason)}</span>
        <label>
          <span class="sr-only">Switch campus location</span>
          <select class="guide-switch-select" id="guide-switch-select" aria-label="Switch campus spot manually">
            ${optionsHTML}
          </select>
        </label>
      </div>

      <div class="guide-header">
        <div class="guide-plate">${createEditorialPlate(spot.plate, spot.name)}</div>
        <div>
          <span class="guide-zone">${escapeHTML(spot.zone)}</span>
          <h3 class="guide-title">${escapeHTML(spot.name)}</h3>
          <p class="guide-summary">${escapeHTML(spot.summary)}</p>
        </div>
      </div>

      <div class="guide-grid">
        <div class="guide-block">
          <h4>Departments &amp; Labs Inside</h4>
          <ul>
            ${spot.departments.map((d) => `<li>${escapeHTML(d)}</li>`).join("")}
          </ul>
        </div>

        <div class="guide-block">
          <h4>Open Hours</h4>
          <p>${escapeHTML(spot.hours)}</p>
        </div>

        <div class="guide-block">
          <h4>Current Notices &amp; Events Here</h4>
          <ul>
            ${allNotices.map((n) => `<li>${escapeHTML(n)}</li>`).join("")}
          </ul>
        </div>

        <div class="guide-block">
          <h4>Practical Student Tips</h4>
          <ul>
            ${spot.tips.map((t) => `<li>${escapeHTML(t)}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;

    const switchSelect = document.getElementById("guide-switch-select");
    if (switchSelect) {
      switchSelect.addEventListener("change", (e) => {
        state.selectedSpotId = e.target.value;
        const chosen = CAMPUS_SPOTS.find((s) => s.id === state.selectedSpotId);
        state.lensMatchReason = `Manually selected ${chosen ? chosen.name : "campus spot"}`;
        renderSampleSpots();
        renderCampusGuide();
      });
    }
  }

  function analyzeImageColorsAndMatch(file, dataUrl) {
    return new Promise((resolve) => {
      const nameLower = (file.name || "").toLowerCase();
      // 1. Filename cue matching first
      for (const spot of CAMPUS_SPOTS) {
        if (spot.keywords.some((kw) => nameLower.includes(kw))) {
          resolve({
            spotId: spot.id,
            reason: `Local matcher identified "${spot.name}" from photo metadata (${file.name})`
          });
          return;
        }
      }

      // 2. Lightweight canvas color/brightness signature heuristic for generic camera filenames (e.g., IMG_2045.jpg)
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = 24;
        canvas.height = 24;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, 24, 24);
        const data = ctx.getImageData(0, 0, 24, 24).data;

        let rSum = 0;
        let gSum = 0;
        let bSum = 0;
        const pixels = data.length / 4;
        for (let i = 0; i < data.length; i += 4) {
          rSum += data[i];
          gSum += data[i + 1];
          bSum += data[i + 2];
        }
        const rAvg = rSum / pixels;
        const gAvg = gSum / pixels;
        const bAvg = bSum / pixels;
        const brightness = (rAvg + gAvg + bAvg) / 3;

        let guessId = "main-academic-block";
        if (gAvg > rAvg + 8 && gAvg > bAvg) {
          guessId = "sports-complex";
        } else if (brightness < 85) {
          guessId = "main-auditorium";
        } else if (bAvg > rAvg && brightness > 110) {
          guessId = "ece-robotics-labs";
        } else if (rAvg > bAvg + 18 && brightness > 135) {
          guessId = "cafeteria";
        } else if (brightness > 165) {
          guessId = "central-library";
        }

        const spot = CAMPUS_SPOTS.find((s) => s.id === guessId);
        resolve({
          spotId: guessId,
          reason: `Local preset matcher suggested "${spot.name}" (use dropdown if another building)`
        });
      };
      img.onerror = () => {
        resolve({
          spotId: "main-academic-block",
          reason: "Local preset fallback loaded Main Academic Block"
        });
      };
      img.src = dataUrl;
    });
  }

  async function tryGeminiVisionMatch(apiKey, base64Data, mimeType) {
    const spotList = CAMPUS_SPOTS.map((s) => `${s.id}: ${s.name} (${s.shortTag})`).join("\n");
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;

    const payload = {
      contents: [
        {
          parts: [
            {
              text: `You are helping identify a location at Amrita Vishwa Vidyapeetham, Chennai Campus. Pick the single closest campus spot ID from this list:\n${spotList}\nRespond ONLY with valid JSON: {"spotId": "<id>", "reason": "<brief 10-word visual clue>"}.`
            },
            {
              inline_data: {
                mime_type: mimeType || "image/jpeg",
                data: base64Data
              }
            }
          ]
        }
      ]
    };

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      throw new Error(`Vision API returned ${res.status}`);
    }

    const json = await res.json();
    const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Unstructured Vision response");
    const parsed = JSON.parse(jsonMatch[0]);
    const validSpot = CAMPUS_SPOTS.find((s) => s.id === parsed.spotId);
    if (!validSpot) throw new Error("Unknown spotId returned");

    return {
      spotId: validSpot.id,
      reason: `Gemini Vision: ${parsed.reason || validSpot.name}`
    };
  }

  async function handleCampusLensFile(file) {
    if (!file || !file.type.startsWith("image/")) {
      showToast("Please choose an image file (JPG, PNG, or WebP).");
      return;
    }

    const compressedDataUrl = await compressImageFile(file, 960);
    el.dropzoneEmpty.hidden = true;
    el.dropzonePreview.hidden = false;
    el.lensPreviewImg.src = compressedDataUrl;
    el.lensPreviewMeta.textContent = `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`;

    state.lensMatchReason = "Inspecting photo…";
    renderCampusGuide();

    const savedKey = localStorage.getItem(STORAGE_KEYS.GEMINI_KEY) || "";
    if (savedKey) {
      try {
        const base64 = compressedDataUrl.split(",")[1];
        const result = await tryGeminiVisionMatch(savedKey, base64, "image/jpeg");
        state.selectedSpotId = result.spotId;
        state.lensMatchReason = result.reason;
        renderSampleSpots();
        renderCampusGuide();
        return;
      } catch {
        // Fall through cleanly to local preset matcher
      }
    }

    const fallbackResult = await analyzeImageColorsAndMatch(file, compressedDataUrl);
    state.selectedSpotId = fallbackResult.spotId;
    state.lensMatchReason = fallbackResult.reason;
    renderSampleSpots();
    renderCampusGuide();
  }

  function clearCampusLensPhoto() {
    el.lensFileInput.value = "";
    el.lensCameraInput.value = "";
    el.dropzonePreview.hidden = true;
    el.dropzoneEmpty.hidden = false;
    el.lensPreviewImg.removeAttribute("src");
    state.lensMatchReason = "Cleared photo — pick a landmark card or upload another shot";
    renderCampusGuide();
  }

  function syncVisionKeyUI() {
    const key = localStorage.getItem(STORAGE_KEYS.GEMINI_KEY) || "";
    el.geminiApiKey.value = key;
    el.visionKeyStatus.textContent = key
      ? "Mode: Gemini Vision API configured (with local preset fallback)"
      : "Mode: Local Preset Matcher Active";
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Themes
    el.themeBtns.forEach((btn) => {
      btn.addEventListener("click", () => applyTheme(btn.dataset.themeValue));
    });

    // Masthead home
    el.mastheadHomeLink.addEventListener("click", (e) => {
      e.preventDefault();
      resetToFrontPage();
    });

    // Nav tabs
    el.navTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        state.activeSection = tab.dataset.section;
        state.showSavedOnly = false;
        updateSavedUI();
        renderNewspaper();
      });
    });

    // Footer section jumps
    el.footerJumpBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeSection = btn.dataset.jumpSection;
        state.showSavedOnly = false;
        updateSavedUI();
        renderNewspaper();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    el.footerLensBtn.addEventListener("click", () => openCampusLens());
    el.footerNewsroomBtn.addEventListener("click", openNewsroomDrawer);

    // Search
    el.searchInput.addEventListener("input", () => {
      state.searchQuery = el.searchInput.value;
      el.clearSearchBtn.hidden = !state.searchQuery;
      if (state.activeSection === "Campus Lens") {
        state.activeSection = "Front Page";
      }
      state.showSavedOnly = false;
      updateSavedUI();
      renderNewspaper();
    });

    el.clearSearchBtn.addEventListener("click", () => {
      state.searchQuery = "";
      el.searchInput.value = "";
      el.clearSearchBtn.hidden = true;
      renderNewspaper();
      el.searchInput.focus();
    });

    el.resetFilterBtn.addEventListener("click", resetToFrontPage);

    // Saved toggle
    el.savedToggleBtn.addEventListener("click", () => {
      state.showSavedOnly = !state.showSavedOnly;
      if (state.showSavedOnly && state.activeSection === "Campus Lens") {
        state.activeSection = "Front Page";
      }
      updateSavedUI();
      renderNewspaper();
    });

    // Ticker controls
    el.tickerItemBtn.addEventListener("click", () => {
      const id = el.tickerItemBtn.dataset.articleId;
      if (id) openArticleModal(id);
    });
    el.tickerPrevBtn.addEventListener("click", () => {
      state.tickerIndex -= 1;
      renderTickerItem();
    });
    el.tickerNextBtn.addEventListener("click", () => {
      state.tickerIndex += 1;
      renderTickerItem();
    });
    el.tickerPauseBtn.addEventListener("click", () => {
      state.tickerPaused = !state.tickerPaused;
      el.tickerPauseBtn.innerHTML = state.tickerPaused ? "&#9654;" : "&#10074;&#10074;";
      el.tickerPauseBtn.title = state.tickerPaused ? "Resume ticker" : "Pause ticker";
    });

    // Delegated clicks for articles, bookmarks, briefs, polls
    document.addEventListener("click", (e) => {
      const bookmarkBtn = e.target.closest("[data-bookmark-id]");
      if (bookmarkBtn) {
        e.stopPropagation();
        toggleBookmark(bookmarkBtn.dataset.bookmarkId);
        return;
      }

      const openTrigger = e.target.closest("[data-open-article]");
      if (openTrigger) {
        openArticleModal(openTrigger.dataset.openArticle);
        return;
      }

      const pollBtn = e.target.closest("[data-poll-option]");
      if (pollBtn) {
        handlePollVote(pollBtn.dataset.pollOption);
        return;
      }

      const spotBtn = e.target.closest("[data-select-spot]");
      if (spotBtn) {
        state.selectedSpotId = spotBtn.dataset.selectSpot;
        const spot = CAMPUS_SPOTS.find((s) => s.id === state.selectedSpotId);
        state.lensMatchReason = `Selected landmark card: ${spot ? spot.name : ""}`;
        renderSampleSpots();
        renderCampusGuide();
      }
    });

    // Keyboard activation for clickable headlines
    document.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const openTrigger = e.target.closest("[data-open-article][role='button']");
        if (openTrigger) {
          e.preventDefault();
          openArticleModal(openTrigger.dataset.openArticle);
        }
      }
      if (e.key === "Escape") {
        if (!el.articleModal.hidden) closeArticleModal();
        if (!el.newsroomBackdrop.hidden) closeNewsroomDrawer();
      }
    });

    // Article Modal
    el.modalCloseBtn.addEventListener("click", closeArticleModal);
    el.articleModal.addEventListener("click", (e) => {
      if (e.target === el.articleModal) closeArticleModal();
    });
    el.modalBookmarkBtn.addEventListener("click", () => {
      if (state.currentModalArticleId) toggleBookmark(state.currentModalArticleId);
    });
    el.modalOpenSpotBtn.addEventListener("click", () => {
      const spotId = el.modalOpenSpotBtn.dataset.spotId;
      closeArticleModal();
      openCampusLens(spotId);
    });

    // Campus Lens triggers
    el.openLensBtn.addEventListener("click", () => openCampusLens());
    el.lensBackBtn.addEventListener("click", resetToFrontPage);

    el.lensBrowseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      el.lensFileInput.click();
    });
    el.lensCameraBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      el.lensCameraInput.click();
    });
    el.lensDropzone.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      if (el.dropzonePreview.hidden) {
        el.lensFileInput.click();
      }
    });
    el.lensDropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      el.lensDropzone.classList.add("is-dragover");
    });
    el.lensDropzone.addEventListener("dragleave", () => {
      el.lensDropzone.classList.remove("is-dragover");
    });
    el.lensDropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      el.lensDropzone.classList.remove("is-dragover");
      const file = e.dataTransfer?.files?.[0];
      if (file) handleCampusLensFile(file);
    });
    el.lensFileInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (file) handleCampusLensFile(file);
    });
    el.lensCameraInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (file) handleCampusLensFile(file);
    });
    el.lensClearPhotoBtn.addEventListener("click", clearCampusLensPhoto);

    el.saveApiKeyBtn.addEventListener("click", () => {
      const val = el.geminiApiKey.value.trim();
      if (val) {
        localStorage.setItem(STORAGE_KEYS.GEMINI_KEY, val);
        showToast("Gemini Vision key saved to local browser session.");
      } else {
        localStorage.removeItem(STORAGE_KEYS.GEMINI_KEY);
        showToast("Cleared API key; using local preset matcher.");
      }
      syncVisionKeyUI();
    });

    // Newsroom Drawer
    el.openNewsroomBtn.addEventListener("click", openNewsroomDrawer);
    el.railPostBtn.addEventListener("click", openNewsroomDrawer);
    el.closeNewsroomBtn.addEventListener("click", closeNewsroomDrawer);
    el.cancelNewsroomBtn.addEventListener("click", closeNewsroomDrawer);
    el.newsroomBackdrop.addEventListener("click", (e) => {
      if (e.target === el.newsroomBackdrop) closeNewsroomDrawer();
    });

    el.postImage.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const compressed = await compressImageFile(file, 900);
        state.pendingPostImage = compressed;
        el.postImagePreview.src = compressed;
        el.postImagePreviewWrap.hidden = false;
      } catch {
        showToast("Unable to read selected image.");
      }
    });

    el.removePostImageBtn.addEventListener("click", () => {
      state.pendingPostImage = null;
      el.postImage.value = "";
      el.postImagePreviewWrap.hidden = true;
    });

    el.newsroomForm.addEventListener("submit", handleNewsroomSubmit);

    el.resetDemoBtn.addEventListener("click", () => {
      state.userPosts = [];
      localStorage.removeItem(STORAGE_KEYS.USER_POSTS);
      updateSubmittedCountNote();
      renderTickerItem();
      renderNewspaper();
      showToast("Cleared locally submitted updates.");
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    formatLiveDate();
    applyTheme(localStorage.getItem(STORAGE_KEYS.THEME) || "light");
    updateSavedUI();
    syncVisionKeyUI();
    renderTickerItem();
    startTicker();
    renderPoll();
    renderNewspaper();
    bindEvents();
  }

  init();
})();
