import type { ClientItem, ServiceItem, WaypointSpec, ZoneItem } from '../state/worldTypes';

export const BUSINESS_INFO = {
  brand: 'Ganga Security Services',
  tagline: 'Engaged with Staffing • Adyar, Chennai',
  proprietor: 'Gangatharan .R',
  addressLine: 'No: 96/60, First Floor, L.B. Road, Adyar, Chennai - 600 020.',
  mapsUrl: 'https://maps.google.com/?q=96/60+LB+Road+Adyar+Chennai+600020',
  phonePrimary: '+91 80724 58314',
  phoneSecondary: '+91 90255 55080',
  telPrimary: 'tel:+918072458314',
  telSecondary: 'tel:+919025555080',
  whatsappBase: 'https://wa.me/918072458314',
  emailPrimary: 'tprsons@gmail.com',
  emailSecondary: 'balaji.ganga1991@gmail.com',
  footerCredit: 'Developed by WebMission 2026'
};

/**
 * Seven continuous camera waypoints synchronized with GSAP ScrollTrigger & scene sections
 */
export const SCENE_WAYPOINTS: WaypointSpec[] = [
  { id: 'scene-01-hq', label: '01 Headquarters', scrollAt: 0.0, position: [0.0, 4.4, 15.2], lookAt: [0.0, 2.0, 0.0] },
  { id: 'scene-02-guards', label: '02 Personnel', scrollAt: 0.16, position: [1.4, 2.25, 8.6], lookAt: [0.3, 1.35, 3.2] },
  { id: 'scene-03-command', label: '03 Command Shield', scrollAt: 0.34, position: [0.0, 3.3, 1.4], lookAt: [0.0, 2.2, -9.2] },
  { id: 'scene-04-portals', label: '04 Service Portals', scrollAt: 0.52, position: [0.0, 3.2, -13.5], lookAt: [0.0, 2.1, -24.5] },
  { id: 'scene-05-clients', label: '05 Client Landmarks', scrollAt: 0.68, position: [0.0, 3.8, -28.0], lookAt: [0.0, 1.6, -40.5] },
  { id: 'scene-06-chennai', label: '06 Chennai Map', scrollAt: 0.84, position: [0.6, 7.6, -45.5], lookAt: [0.0, 0.4, -55.0] },
  { id: 'scene-07-contact', label: '07 Control Room', scrollAt: 1.0, position: [0.0, 2.8, -62.5], lookAt: [0.0, 1.5, -72.0] }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'security-guards',
    route: 'security-guards',
    num: '01',
    title: 'Security Guards (Men & Women)',
    shortTitle: 'Security Guards',
    kicker: 'PERIMETER & ACCESS CONTROL',
    summary: '24/7 main gate control, visitor screening, and night patrolling across Chennai residential & commercial properties.',
    detailDesc:
      'From residential apartments and sacred temples to commercial lobbies, our Men & Women security officers maintain polite visitor greetings alongside strict perimeter vigilance across every day and night shift.',
    image: './assets/images/gss-visitor-desk.jpg',
    imageAlt: 'Uniformed Ganga Security Services officer updating visitor logbook on duty',
    bullets: [
      '24/7 Main Gate & Visitor Log Management',
      'Dedicated Lady Security Guards for Screening & Receptions',
      'Night Patrolling & Prompt Incident Reporting',
      'Guaranteed Adyar HQ standby relief coverage'
    ],
    meta: [
      { label: 'PERSONNEL PROFILE', value: 'Male & Lady Guards' },
      { label: 'SHIFT COVERAGE', value: '24/7 (8h & 12h Shifts)' },
      { label: 'SUPERVISION', value: 'Adyar L.B. Road HQ' }
    ],
    scope: [
      { num: '01', title: 'Main Gate & Visitor Log Control', desc: 'Checking resident/visitor identity, logging delivery parcels, contractors, and cab entries without disrupting smooth traffic flow.' },
      { num: '02', title: 'Lady Security Screening', desc: 'Trained women security officers stationed at temple queues, residential clubhouses, hospitals, and corporate reception desks.' },
      { num: '03', title: 'Night Patrolling & Lockup Rounds', desc: 'Active nocturnal rounds across parking basements, boundary walls, electrical rooms, and terrace doors to deter unauthorized access.' },
      { num: '04', title: 'Shift Relief & HQ Check-Ins', desc: 'Direct supervision by Proprietor Gangatharan .R and Adyar coordinators ensuring every post stays manned 365 days a year.' }
    ],
    tags: ['Apartments & Gated Communities', 'Temples & Public Venues', 'Hospitals & Clinics', 'Commercial Receptions'],
    checkboxValues: ['Security Guards (Men)', 'Security Guards (Women)'],
    portalPos: [-6.6, 0, -24.5]
  },
  {
    id: 'housekeeping',
    route: 'housekeeping-services',
    num: '02',
    title: 'Housekeeping Services',
    shortTitle: 'Housekeeping',
    kicker: 'FACILITY HYGIENE & UPKEEP',
    summary: 'Neat daily lobby, apartment common-area, hospital ward, pantry, and corporate office sanitization staff.',
    detailDesc:
      'Trained, neat, and punctual housekeeping teams keeping corporate workspaces, hospitals, banquet halls, and apartment blocks spotless daily.',
    image: './assets/images/housekeeping.jpg',
    imageAlt: 'Housekeeping team maintaining glass and marble office corridors',
    bullets: [
      'Daily Floor, Lobby & Common Area Sanitization',
      'Restroom, Pantry & Glass Facade Maintenance',
      'Hospital-Friendly & Commercial Cleaning Protocols',
      'Scheduled Deep Cleaning & Facility Support'
    ],
    meta: [
      { label: 'FACILITY TYPE', value: 'Offices, Hospitals & Flats' },
      { label: 'SCHEDULE', value: 'Daily & Shift Cleaning' },
      { label: 'GROOMING', value: 'Clean Branded Uniforms' }
    ],
    scope: [
      { num: '01', title: 'Corporate Lobby & Glass Upkeep', desc: 'Daily floor mopping, dust-free workstations, conference tables, and crystal-clear entrance glass partitions.' },
      { num: '02', title: 'Residential Common-Area Care', desc: 'Staircases, elevator lobbies, stilt parking sweeping, waste segregation, and clubhouse upkeep across apartment blocks.' },
      { num: '03', title: 'Restroom & Pantry Hygiene', desc: 'Regular sanitization rounds, consumable replenishment coordination, and odor-free washroom standards.' },
      { num: '04', title: 'Banquet & Hospital Sanitization', desc: 'Quick turnarounds between banquet events and disciplined hygiene across clinic waiting halls and corridors.' }
    ],
    tags: ['IT & Tech Workspaces', 'Apartment Common Areas', 'Hospitals & Banquet Halls', 'Commercial Offices'],
    checkboxValues: ['Housekeeping Services'],
    portalPos: [-2.2, 0, -24.5]
  },
  {
    id: 'bouncers',
    route: 'bouncers-event-security',
    num: '03',
    title: 'Bouncers & Event Security',
    shortTitle: 'Bouncers & Events',
    kicker: 'CROWD & VIP PROTECTION',
    summary: 'Composed, physically fit bouncers and event crowd officers for corporate launches, temple festivals & VIP visits.',
    detailDesc:
      'Tall, athletic, calm-minded bouncers trained in polite de-escalation, access lane discipline, and seamless VIP protection across Chennai event hubs.',
    image: './assets/images/bouncers.jpg',
    imageAlt: 'Executive bouncers standing in tailored black suits at luxury entrance',
    bullets: [
      'Polite Access Screening & Crowd Regulation',
      'VIP Escort & Restricted Zone Protection',
      'Banquet Hall, Marriage & Temple Festival Teams',
      'Zero-panic calm de-escalation demeanor'
    ],
    meta: [
      { label: 'PERSONNEL', value: 'Executive Bouncers' },
      { label: 'ATTIRE', value: 'Tailored Black Suits' },
      { label: 'DEPLOYMENT', value: 'Events, VIP & Halls' }
    ],
    scope: [
      { num: '01', title: 'Guest Access & Invitee Verification', desc: 'Managing smooth arrival lanes at hotel banquet entrances, corporate launches, and private wedding receptions.' },
      { num: '02', title: 'VIP & Celebrity Escort', desc: 'Discreet, alert close-protection movement guiding principals between vehicle arrivals, green rooms, and stages.' },
      { num: '03', title: 'Temple Festival & Crowd Flow', desc: 'Structured queue containment and calm crowd pacing during peak spiritual darshan & festive evenings.' },
      { num: '04', title: 'Venue Entry & Parking Coordination', desc: 'Working cleanly with gate guards and valet crews so entry vestibules stay clear and dignified.' }
    ],
    tags: ['Banquet Halls (BMG Mahal)', 'Corporate Launches', 'Temple Festivals', 'VIP Visits & Escort'],
    checkboxValues: ['Bouncers / Event Security'],
    portalPos: [2.2, 0, -24.5]
  },
  {
    id: 'staffing',
    route: 'corporate-builder-staffing',
    num: '04',
    title: 'Corporate & Builder Staffing',
    shortTitle: 'Corporate Staffing',
    kicker: 'ENGAGED WITH STAFFING',
    summary: 'Unified security, housekeeping, reception support & 365-day shift relievers for Chennai builders & tech parks.',
    detailDesc:
      'Complete multi-role workforce staffing for real estate builders, commercial towers, IT parks, and healthcare sites under direct Adyar HQ management.',
    image: './assets/images/gss-builder-site.jpg',
    imageAlt: 'Ganga Security officers deployed at a Chennai commercial builder site',
    bullets: [
      'Combined Security, Housekeeping & Front-Desk Support',
      'Guaranteed Shift Continuity & Standby Replacement Pool',
      'Phase-by-phase scaling from construction to occupancy',
      'Direct accountability from Proprietor Gangatharan .R'
    ],
    meta: [
      { label: 'MANPOWER SCOPE', value: 'Security + Housekeeping' },
      { label: 'SHIFT GUARANTEE', value: '365-Day Reliever Pool' },
      { label: 'ACCOUNTABILITY', value: 'Direct HQ Management' }
    ],
    scope: [
      { num: '01', title: 'Multi-Role Rosters Under One Roof', desc: 'Single-contract coordination of gate guards, facility housekeeping, and reception desks without juggling multiple vendors.' },
      { num: '02', title: 'Construction to Handover Coverage', desc: 'Material inward/outward logging during construction smoothly transitioning into resident gate hospitality post-handover.' },
      { num: '03', title: '365-Day Standby Relievers', desc: 'Pre-vetted relief teams stationed from Adyar HQ eliminate unplanned post absences across weekends and holidays.' },
      { num: '04', title: 'Regular Supervisor Audits', desc: 'Routine surprise day and night inspections ensuring crisp uniform grooming, log completeness, and client peace of mind.' }
    ],
    tags: ['Real Estate Builders', 'IT Workspaces', 'Hospitals & Campuses', 'Commercial Towers'],
    checkboxValues: ['Corporate & Builder Staffing'],
    portalPos: [6.6, 0, -24.5]
  }
];

export const CLIENTS_DATA: ClientItem[] = [
  {
    id: 'temple',
    name: 'Puttaparthi Sai Baba Temple',
    shortName: 'Sai Baba Temple',
    badge: 'SPIRITUAL & HIGH-FOOTFALL',
    category: 'Spiritual Premises',
    summary: 'Calm crowd guidance, respectful devotee assistance, and trained Men & Women security teams protecting sacred premises during daily darshan and festival gatherings.',
    image: './assets/clients/puttaparthi-sai-temple.jpg',
    tags: ['Men & Women Guards', 'Crowd Control', 'Festival Support'],
    archetype: 'temple',
    pos3d: [-7.5, 0, -40.5]
  },
  {
    id: 'khurunji',
    name: 'Khurunji Builders',
    shortName: 'Khurunji Builders',
    badge: 'RESIDENTIAL & BUILDERS',
    category: 'Residential Builders',
    summary: '24/7 apartment gate control, visitor verification, material movement logging, and clean common-area housekeeping supporting peaceful residential living.',
    image: './assets/clients/khurunji-builders.jpg',
    tags: ['Gate Security', 'Housekeeping', '24/7 Shift Watch'],
    archetype: 'residential',
    pos3d: [-4.5, 0, -40.5]
  },
  {
    id: 'bhoomi',
    name: 'Bhoomi Builders',
    shortName: 'Bhoomi & Buildings',
    badge: 'COMMERCIAL INFRASTRUCTURE',
    category: 'Commercial Towers',
    summary: 'Commercial building guarding, basement & parking bay traffic discipline, and daily facility staffing tailored for multi-tenant corporate offices and towers.',
    image: './assets/clients/bhoomi-builders.png',
    isLogo: true,
    tags: ['Commercial Guards', 'Facility Staffing', 'Parking Discipline'],
    archetype: 'commercial',
    pos3d: [-1.5, 0, -40.5]
  },
  {
    id: 'anand',
    name: 'Anand Tech Verse',
    shortName: 'Anand Tech Verse',
    badge: 'IT & TECH WORKSPACE',
    category: 'IT & Corporate Hub',
    summary: 'Professional front-desk access screening, badge verification, visitor check-in management, and dedicated workspace housekeeping supporting technology teams.',
    image: './assets/clients/anand-tech-verse.png',
    isLogo: true,
    tags: ['Corporate Security', 'Workforce Care', 'Front-Desk Screening'],
    archetype: 'tech',
    pos3d: [1.5, 0, -40.5]
  },
  {
    id: 'bmg',
    name: 'BMG Mahal, Thiruvanmiyur',
    shortName: 'BMG Mahal',
    badge: 'BANQUET HALL • THIRUVANMIYUR',
    category: 'Events & Banquet Venue',
    summary: 'Trained Men & Women security officers, event crowd management, main entrance gate & parking discipline, and daily hall housekeeping keeping weddings and corporate receptions seamless.',
    image: './assets/clients/bmg-mahal-thiruvanmiyur.jpg',
    tags: ['Men & Women Guards', 'Event Crowd Control', 'Parking & Gate Watch', 'Hall Housekeeping'],
    archetype: 'banquet',
    pos3d: [4.5, 0, -40.5]
  },
  {
    id: 'shivasunder',
    name: 'Shivasunder Hospital, Adyar',
    shortName: 'Shivasunder Hospital',
    badge: 'HEALTHCARE • SASTRI NAGAR, ADYAR',
    category: 'Multi-Specialty Hospital',
    summary: '24/7 compassionate yet alert Men & Women security officers, OP & patient visitor assistance, ambulance bay & parking discipline, and sanitized hospital housekeeping.',
    image: './assets/clients/shivasunder-hospital-adyar.jpg',
    tags: ['Hospital Security', 'OP Visitor Care', 'Sanitized Housekeeping', '24/7 Shift Duty'],
    archetype: 'hospital',
    pos3d: [7.5, 0, -40.5]
  }
];

export const ZONES_DATA: ZoneItem[] = [
  {
    id: 'adyar',
    name: 'Adyar HQ',
    tag: 'HEADQUARTERS • MAIN OFFICE',
    title: 'Adyar L.B. Road (Headquarters)',
    desc: 'Physical command & coordination office at No: 96/60, L.B. Road, Adyar overlooking Shivasunder Hospital & immediate Chennai reliever dispatch.',
    isHQ: true,
    mapPos: [1.6, -0.3]
  },
  {
    id: 'thiruvanmiyur',
    name: 'Thiruvanmiyur',
    tag: 'SERVICE COVERAGE ZONE',
    title: 'Thiruvanmiyur Service Zone',
    desc: 'Dedicated security guards, event bouncers & housekeeping deployed across banquet halls including BMG Mahal & coastal apartments.',
    mapPos: [2.1, 1.4]
  },
  {
    id: 'ecr',
    name: 'ECR Corridor',
    tag: 'SERVICE COVERAGE ZONE',
    title: 'East Coast Road (ECR) Zone',
    desc: 'Villa communities, beachside event venues, and weekend VIP bouncer protection supported from our nearby Adyar standby pool.',
    mapPos: [2.4, 2.8]
  },
  {
    id: 'omr',
    name: 'OMR IT Corridor',
    tag: 'SERVICE COVERAGE ZONE',
    title: 'OMR IT Corridor Zone',
    desc: '24/7 front-desk access control and workspace housekeeping serving tech parks & campuses including Anand Tech Verse.',
    mapPos: [0.6, 2.5]
  },
  {
    id: 'mylapore',
    name: 'Mylapore',
    tag: 'SERVICE COVERAGE ZONE',
    title: 'Mylapore Service Zone',
    desc: 'Respectful temple queue management, heritage apartments, and trained Men & Women security personnel.',
    mapPos: [1.4, -2.1]
  },
  {
    id: 'guindy',
    name: 'Guindy',
    tag: 'SERVICE COVERAGE ZONE',
    title: 'Guindy Service Zone',
    desc: 'Commercial builder sites, corporate lobbies, and multi-shift parking & perimeter protection across Guindy.',
    mapPos: [-2.0, 0.2]
  },
  {
    id: 'tnagar',
    name: 'T. Nagar',
    tag: 'SERVICE COVERAGE ZONE',
    title: 'T. Nagar Commercial Zone',
    desc: 'High-footfall retail showrooms, Bhoomi & Buildings towers, and daytime hospitality security staffing.',
    mapPos: [-1.4, -1.7]
  },
  {
    id: 'velachery',
    name: 'Velachery',
    tag: 'SERVICE COVERAGE ZONE',
    title: 'Velachery Service Zone',
    desc: 'Residential builders, Khurunji apartments, gated gate control, and continuous 365-day shift backup.',
    mapPos: [-0.8, 1.7]
  }
];
