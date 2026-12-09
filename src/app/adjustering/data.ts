export type DamageTypeId =
  | "storm-roof"
  | "fire-smoke"
  | "water-pipe"
  | "siding-exterior"
  | "mold-structural";

export type ServiceRegionId =
  | "bucks"
  | "montgomery"
  | "philadelphia-metro"
  | "new-jersey";

export interface DamageTriageOption {
  id: DamageTypeId;
  label: string;
  shortLabel: string;
  matchedTeam: string;
  responseSla: string;
  claimCoverageNote: string;
  firstSteps: string[];
  recommendedService: string;
}

export interface ServicePillar {
  id: "claims" | "restoration" | "roofing" | "siding";
  navLabel: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: {
    name: string;
    detail: string;
  }[];
  outcomes: string[];
  ctaLabel: string;
  formOption: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  verb: string;
  summary: string;
  detail: string;
}

export interface FirePerilItem {
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  category: "Claims & Fire" | "Roofing & Emergency" | "Siding & Full Service";
  location: string;
}

export interface CountyDirectory {
  id: ServiceRegionId;
  name: string;
  countLabel: string;
  summary: string;
  towns: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AuditComparisonItem {
  severity: "Critical" | "High Impact" | "Technical & SEO";
  area: string;
  businessImpact: string;
  beforeIssue: string;
  afterSolution: string;
}

export const ADJUSTERING_CONTACT = {
  brandName: "Adjustering",
  tagline: "Link • Claim • Restore",
  legalEntity: "Adjustering is a DBA of EVENING2REMEMBER INC",
  address: "1079 Old Ford Road, Huntingdon Valley, PA 19006, United States",
  shortLocation: "Huntingdon Valley, PA",
  phoneDisplay: "(610) 707-8414",
  phoneHref: "tel:+16107078414",
  email: "rene@adjustering.com",
  emailHref: "mailto:rene@adjustering.com",
  liveUrl: "https://adjustering.com/",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61578006728239",
    instagram: "https://www.instagram.com/adjustering_restoration/",
    linkedin: "https://www.linkedin.com/company/adjustering/",
    youtube: "https://www.youtube.com/@adjustering",
  },
  miskatPortfolio: "https://miskathossain.net",
};

export const TRUST_METRICS = [
  {
    value: "50+",
    label: "Satisfied Clients",
    detail: "Homeowners & commercial property owners represented across PA & NJ",
  },
  {
    value: "60+",
    label: "Projects Completed",
    detail: "Coordinated from initial claim inspection through final restoration",
  },
  {
    value: "20+",
    label: "Vetted Local Experts",
    detail: "Licensed public adjusters, certified roofers, and siding specialists",
  },
  {
    value: "$0",
    label: "Upfront Referral Cost",
    detail: "100% free matching — you only pay professionals if you choose to hire",
  },
];

export const DAMAGE_TRIAGE_OPTIONS: DamageTriageOption[] = [
  {
    id: "storm-roof",
    label: "Storm, Wind & Hail Roof Damage",
    shortLabel: "Storm & Roof",
    matchedTeam: "Licensed Storm Public Adjuster + Certified Roofing Crew",
    responseSla: "Same-day 24/7 emergency tarping • Full match under 24 hours",
    claimCoverageNote:
      "We pair policy-backed shingle & flashing documentation with code-compliant roofing estimates.",
    firstSteps: [
      "Emergency roof tarping to prevent secondary interior leaks",
      "Full hail, wind-lift, and fascia/gutter claim documentation",
      "Transparent insurance-backed roof repair or replacement estimate",
    ],
    recommendedService: "Roofing & Storm Claim Review",
  },
  {
    id: "fire-smoke",
    label: "Fire, Soot & Smoke Infiltration",
    shortLabel: "Fire & Smoke",
    matchedTeam: "Senior Fire Public Adjuster + Structural Restoration Team",
    responseSla: "Priority dispatch under 24 hours • Zero upfront fee",
    claimCoverageNote:
      "Hidden soot inside HVAC ducts, framing, and personal contents is documented so insurers don't underpay.",
    firstSteps: [
      "Board-up, structural safety check, and temporary housing claim support",
      "Line-by-line documentation of smoke, soot, and HVAC contamination",
      "Full pre-loss interior and exterior restoration coordination",
    ],
    recommendedService: "Fire & Smoke Claim Advocacy",
  },
  {
    id: "water-pipe",
    label: "Burst Pipe, Flood & Ceiling Leaks",
    shortLabel: "Water & Leaks",
    matchedTeam: "Water Loss Public Adjuster + Mitigation & Leak Specialists",
    responseSla: "24/7 emergency water extraction • Adjuster match within 24 hrs",
    claimCoverageNote:
      "Moisture mapping catches hidden subfloor and drywall saturation before mold develops.",
    firstSteps: [
      "Immediate source leak detection and moisture mitigation",
      "Complete drywall, flooring, and cabinet loss valuation",
      "Mold prevention monitoring and insurer negotiation",
    ],
    recommendedService: "Water Damage & Leak Investigation",
  },
  {
    id: "siding-exterior",
    label: "Siding, Gutters & Exterior Impact",
    shortLabel: "Siding & Exterior",
    matchedTeam: "Exterior Claim Specialist + Certified Siding & Gutter Crew",
    responseSla: "Fast single-call estimate • Match within 24 hours",
    claimCoverageNote:
      "Seamless matching for vinyl, fiber cement, wood, and composite siding plus proper roofline drainage.",
    firstSteps: [
      "Inspection for hail cracks, wind detachment, and matching-siding rules",
      "Single transparent repair or full tear-off replacement quote",
      "Seamless gutter installation & drainage protection",
    ],
    recommendedService: "Siding & Gutter Restoration",
  },
  {
    id: "mold-structural",
    label: "Mold Growth & Structural Damage",
    shortLabel: "Mold & Structural",
    matchedTeam: "Mold & Structural Public Adjuster + Certified Remediation Pros",
    responseSla: "Inspection match within 24 hours • Licensed & insured network",
    claimCoverageNote:
      "Meticulous structural evidence protects homeowners from denied mold or foundation claims.",
    firstSteps: [
      "Air quality, moisture-source tracing, and structural framing check",
      "Policy coverage review for underlying water or storm triggers",
      "Safe containment, remediation, and rebuild coordination",
    ],
    recommendedService: "Mold & Structural Claim Review",
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "claims",
    navLabel: "Claims Adjusting",
    title: "Public Adjusting Services",
    subtitle: "Advocates who work for you — never the insurance company.",
    description:
      "We match you with licensed public adjusters who specialize in fire, water, storm, mold, smoke, structural, and theft claims. They handle documentation, inspection, policy interpretation, and insurer negotiation from start to final settlement.",
    image: "/assets/adjustering/service-claims.jpg",
    imageAlt:
      "Licensed public adjuster reviewing property damage claim documentation with homeowners",
    highlights: [
      {
        name: "Fire, Smoke & Soot Claims",
        detail:
          "Kitchen, electrical, HVAC, and basement fires documented across structure, ductwork, and belongings.",
      },
      {
        name: "Storm, Wind & Water Claims",
        detail:
          "Roof uplift, fallen trees, burst pipes, and interior ceiling saturation built to prevent lowball payouts.",
      },
      {
        name: "Mold & Structural Advocacy",
        detail:
          "Detailed evidence for hidden moisture, cracked walls, and framing issues insurers often overlook.",
      },
    ],
    outcomes: [
      "Zero upfront referral fee — pay only if you hire a specialist",
      "Full documentation before adjusters or contractors miss hidden damage",
      "Dedicated advocate handling carrier pushback and claim delays",
    ],
    ctaLabel: "Request Public Adjuster Match",
    formOption: "Public Adjusting Services",
  },
  {
    id: "restoration",
    navLabel: "Property Restoration",
    title: "Emergency & Full Property Restoration",
    subtitle: "From 24/7 emergency stabilization to pre-loss condition.",
    description:
      "We connect you with trusted, licensed restoration contractors who handle everything from immediate board-up, water extraction, and temporary damage control to full structural and interior reconstruction.",
    image: "/assets/adjustering/service-restoration.jpg",
    imageAlt:
      "Restored Pennsylvania residential exterior with new siding, trim, and clean architectural finishes",
    highlights: [
      {
        name: "24/7 Emergency Damage Control",
        detail:
          "Rapid response for storm openings, active leaks, fire board-ups, and emergency stabilization.",
      },
      {
        name: "Pre-Loss Interior Reconstruction",
        detail:
          "Drywall, flooring, framing, cabinetry, and smoke odor elimination coordinated alongside your claim.",
      },
      {
        name: "Single Vetted Point of Contact",
        detail:
          "Skip calling ten contractors — get paired with insured local crews matched to your loss scope.",
      },
    ],
    outcomes: [
      "Same-day emergency availability across PA & NJ",
      "Every restoration contractor is fully licensed, insured, and vetted",
      "Repair timelines aligned directly with your claim progress",
    ],
    ctaLabel: "Request Restoration Crew",
    formOption: "Property Restoration Services",
  },
  {
    id: "roofing",
    navLabel: "Roofing Services",
    title: "Insurance-Backed Roofing & Leak Detection",
    subtitle: "Storm damage repair, emergency tarping, and full roof replacement.",
    description:
      "We connect you with certified PA and NJ roofing contractors experienced in storm damage repair, insurance-backed roof replacement, emergency roof tarping, and precision interior/exterior leak detection.",
    image: "/assets/adjustering/service-roofing.jpg",
    imageAlt:
      "Freshly installed dark architectural shingle roof and seamless gutters on a suburban Pennsylvania home",
    highlights: [
      {
        name: "Emergency Roof Tarping",
        detail:
          "Fast protective tarping after fallen trees or high winds to stop rain before it ruins ceilings.",
      },
      {
        name: "Insurance-Backed Roof Replacement",
        detail:
          "Code-compliant shingle, flashing, and underlayment specs aligned with your approved claim scope.",
      },
      {
        name: "Roof & Attic Leak Investigation",
        detail:
          "Diagnostic inspection for stubborn leaks, chimney flashing failures, and hidden attic moisture.",
      },
    ],
    outcomes: [
      "Fast quote turnaround without chasing multiple roofers",
      "Built to Pennsylvania & New Jersey municipal building codes",
      "Seamless handoff between your public adjuster and roofing crew",
    ],
    ctaLabel: "Get a Roofing Assessment",
    formOption: "Roofing & Storm Repair",
  },
  {
    id: "siding",
    navLabel: "Siding & Gutters",
    title: "Siding Restoration & Seamless Gutters",
    subtitle: "Vinyl, fiber cement, wood, composite siding & roofline drainage.",
    description:
      "Restore the protection and curb appeal of your home or commercial building. We match you with experienced siding and gutter contractors who deliver clean replacements integrated smoothly with your insurance claim.",
    image: "/assets/adjustering/service-restoration.jpg",
    imageAlt:
      "Restored lap siding, white trim, and seamless gutters on a Northeast residential home",
    highlights: [
      {
        name: "Vinyl, Fiber Cement & Wood Siding",
        detail:
          "Targeted storm-panel repairs or complete tear-off replacements that preserve architectural value.",
      },
      {
        name: "Seamless Gutter Installation",
        detail:
          "Custom-measured gutters tailored to your roofline to protect foundations, soffits, and siding.",
      },
      {
        name: "Gutter Cleaning & Maintenance",
        detail:
          "Preventive clearing and drainage checks to stop seasonal ice dams and fascia rot.",
      },
    ],
    outcomes: [
      "Transparent, fair pricing without endless contractor outreach",
      "Weather-tight exterior envelope engineered for Northeast storms",
      "Consistent quality across Central Jersey, South Jersey & PA",
    ],
    ctaLabel: "Request Siding & Gutter Quote",
    formOption: "Siding & Gutter Restoration",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    verb: "LINK",
    title: "One call connects your entire recovery team",
    summary:
      "Share your property location and damage type. Within 24 hours (or same-day 24/7 for emergencies), we match you with a vetted local public adjuster and restoration or roofing specialist.",
    detail: "Free referral service — zero obligation or upfront cost.",
  },
  {
    step: "02",
    verb: "CLAIM",
    title: "Policy-backed documentation & negotiation",
    summary:
      "Your licensed public adjuster inspects visible and hidden damage—from roof decking to HVAC smoke infiltration—and negotiates directly with your insurer to prevent lowball settlements.",
    detail: "Built to maximize lawful coverage under your policy.",
  },
  {
    step: "03",
    verb: "RESTORE",
    title: "Code-compliant repair to pre-loss condition",
    summary:
      "While your claim advances, insured roofing, siding, and restoration crews execute emergency tarping, mitigation, and full reconstruction so your home or business returns stronger.",
    detail: "We follow up end-to-end so you're never left hanging.",
  },
];

export const FIRE_PERILS: FirePerilItem[] = [
  {
    title: "Kitchen Fires",
    description:
      "Cooking, grease, or appliance fires leaving behind cabinet damage, soot, and concealed structural loss.",
  },
  {
    title: "Electrical & Wiring Fires",
    description:
      "Faulty wiring or overloaded circuits common in older Greater Philadelphia homes and commercial buildings.",
  },
  {
    title: "HVAC & Furnace Fires",
    description:
      "Heating malfunctions that push smoke residue and odor contamination throughout ductwork and walls.",
  },
  {
    title: "Basement Fires",
    description:
      "Panel or dryer fires causing both structural charring below and heavy smoke or water damage upstairs.",
  },
  {
    title: "Vehicle Impact & Fire",
    description:
      "Comprehensive documentation of structural collision impact alongside resulting fire and smoke loss.",
  },
  {
    title: "Whole-Home Smoke Infiltration",
    description:
      "Even without open flames in every room, smoke travels through vents and framing, affecting personal property.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "mike-r",
    quote:
      "When a tree fell on my roof during a storm, they connected me with both an adjuster and contractor within hours. Everyone they recommended was professional and experienced. I got my claim approved and repairs done faster.",
    author: "Mike R.",
    role: "Business Owner",
    category: "Claims & Fire",
    location: "Greater Philadelphia",
  },
  {
    id: "sarah-l",
    quote:
      "I was nervous about the process after a kitchen fire, but this service made it simple. I was matched with a great adjuster and a restoration team that handled everything. I didn’t even have to lift a finger.",
    author: "Sarah L.",
    role: "Homeowner",
    category: "Claims & Fire",
    location: "Montgomery County, PA",
  },
  {
    id: "john-g",
    quote:
      "They don’t just throw you a name and leave you hanging. They truly stay involved, make sure you're connected with the right people, and follow up to see how it's going. Felt like I had a personal advocate the whole time.",
    author: "John G.",
    role: "Property Manager",
    category: "Claims & Fire",
    location: "Bucks County, PA",
  },
  {
    id: "abreham-mathew",
    quote:
      "Adjustering made the process of finding a roofing contractor incredibly easy. I received a quote in just 20 minutes — super efficient!",
    author: "Abreham Mathew",
    role: "Homeowner",
    category: "Roofing & Emergency",
    location: "PA Metro",
  },
  {
    id: "eabu-mathson",
    quote:
      "When a storm hit, Adjustering connected me with an emergency roof repair team within the hour. Absolute lifesaver!",
    author: "Eabu Mathson",
    role: "Homeowner",
    category: "Roofing & Emergency",
    location: "Bucks / Montgomery, PA",
  },
  {
    id: "sophia-nguyen",
    quote:
      "Thanks to Adjustering, I got affordable siding repair in Central Jersey without making a single call. Quick, easy, and hassle-free!",
    author: "Sophia Nguyen",
    role: "Homeowner",
    category: "Siding & Full Service",
    location: "Central Jersey, NJ",
  },
];

export const SERVICE_AREAS: CountyDirectory[] = [
  {
    id: "bucks",
    name: "Bucks County, PA",
    countLabel: "26 Communities",
    summary:
      "Rapid public adjuster and storm roofing dispatch across Lower, Central, and Upper Bucks County.",
    towns: [
      "Bensalem",
      "Bristol",
      "Buckingham",
      "Chalfont",
      "Churchville",
      "Croydon",
      "Doylestown",
      "Fairless Hills",
      "Feasterville Trevose",
      "Furlong",
      "Holland",
      "Ivyland",
      "Jamison",
      "Langhorne",
      "Levittown",
      "Morrisville",
      "New Hope",
      "Newtown",
      "Northampton Township",
      "Richboro",
      "Southampton",
      "Warminster",
      "Warrington",
      "Washington Crossing",
      "Wrightstown",
      "Yardley",
    ],
  },
  {
    id: "montgomery",
    name: "Montgomery County, PA",
    countLabel: "9+ Communities",
    summary:
      "Headquartered in Huntingdon Valley on Old Ford Road — immediate on-site support throughout Montgomery County.",
    towns: [
      "Huntingdon Valley",
      "Abington",
      "Elkins Park",
      "Glenside",
      "Hatboro",
      "Horsham",
      "Jenkintown",
      "Willow Grove",
      "Wyncote",
    ],
  },
  {
    id: "philadelphia-metro",
    name: "Philadelphia, Chester & Delaware",
    countLabel: "Tri-County Metro",
    summary:
      "Full residential and commercial claim representation across Philadelphia County, Chester County, and Delaware County.",
    towns: [
      "Northeast Philadelphia",
      "Center City & Metro Philadelphia",
      "Chester County",
      "Delaware County",
    ],
  },
  {
    id: "new-jersey",
    name: "South & Central New Jersey",
    countLabel: "NJ Coverage",
    summary:
      "Licensed New Jersey public adjusters, roofers, and siding crews serving homeowners from South Jersey through Central Jersey.",
    towns: ["Central Jersey", "South Jersey"],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "What does your service do exactly?",
    answer:
      "We specialize in connecting homeowners and business owners with licensed public adjusters and trusted restoration professionals, roofing, and siding experts in their local area. We don’t handle claims or repairs directly—we match and coordinate you with vetted qualified experts who do.",
  },
  {
    question: "Is your referral service free?",
    answer:
      "Yes! Our referral service is completely free to use. We connect you with vetted professionals, and you only pay the public adjuster, roofing/siding specialist, or restoration contractor if and when you choose to move forward with them.",
  },
  {
    question: "How fast can I get help after I contact you?",
    answer:
      "We aim to match you with a licensed public adjuster, roofing/siding expert, or restoration professional within 24 hours or less. For emergency storm, fire, or water situations, our partners are often available same-day, 24/7.",
  },
  {
    question: "Are the adjusters and contractors you refer licensed and insured?",
    answer:
      "Absolutely. Every professional in our network is fully licensed, insured, and vetted for quality, local code compliance, and reliability. Your peace of mind and property protection come first.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We proudly serve clients across Philadelphia, Bucks County, Montgomery County, Chester County, Delaware County, South Jersey, and Central Jersey. Our headquarters is in Huntingdon Valley, PA.",
  },
  {
    question: "How can Adjustering help with my roofing or siding damage after a storm?",
    answer:
      "Adjustering connects you with licensed public adjusters who specialize in storm damage claims alongside trusted roofing and siding contractors. We help ensure your claim is properly documented and negotiated while coordinating timely repair or replacement.",
  },
  {
    question: "Are the roofing and siding contractors in your network insured and certified?",
    answer:
      "Yes. Every roofing and siding contractor we match you with is vetted, licensed, and insured, meeting PA and NJ local building codes and manufacturer standards.",
  },
  {
    question: "Do I need to contact multiple contractors for estimates?",
    answer:
      "No need. Adjustering simplifies the process by matching you directly with a qualified, available contractor who fits your damage type and location—delivering a fair, transparent estimate without endless phone calls.",
  },
];

export const ORIGINAL_MENU_ITEMS = [
  "Home",
  "About",
  "Public Adjusting",
  "Restoration",
  "Roofing/Siding",
  "Blog",
  "Contact Us",
  "Areas we Serve",
] as const;

export const AUDIT_SCORECARD = [
  {
    value: "6",
    label: "Critical Bugs Fixed",
    note: "Swapped copy, consent leak & typos",
  },
  {
    value: "13 → 2",
    label: "Font Families Trimmed",
    note: "Faster mobile load in storms",
  },
  {
    value: "37+",
    label: "PA & NJ Towns Indexed",
    note: "Structured for local SEO & triage",
  },
] as const;

export const AUDIT_COMPARISON: AuditComparisonItem[] = [
  {
    severity: "Critical",
    area: "Swapped Service Copy & Empty 'Our Work' Section",
    businessImpact:
      "Homeowners facing fire or storm loss scan rapidly. Reading contractor copy under Public Adjusting erodes immediate credibility.",
    beforeIssue:
      "On adjustering.com, 'Claims Adjusting' accidentally displays the Restoration copy while 'Restoration Services' displays the Public Adjusting copy, and 'Our Work' renders as an empty heading.",
    afterSolution:
      "Corrected every service definition, unified Claims, Restoration, Roofing, Siding, and Fire Damage Perils into a clear interactive showcase backed by real PA/NJ recovery proof.",
  },
  {
    severity: "Critical",
    area: "Unedited Template Consent Leak & Hidden Email",
    businessImpact:
      "Leads abandon quote forms when third-party AI marketing names appear on an insurance claim submission.",
    beforeIssue:
      "The /contact form asks visitors to consent to calls and texts from 'Corevia Technologies LLC about Voice AI, CRM automation,' while rene@adjustering.com sits behind Cloudflare obfuscation.",
    afterSolution:
      "Replaced with clean, compliant Adjustering-only intake routing directly to (610) 707-8414 and rene@adjustering.com with explicit $0 upfront referral clarity.",
  },
  {
    severity: "High Impact",
    area: "Off-Region Stock Imagery & Passive Above-the-Fold UX",
    businessImpact:
      "Visitors don't see local PA/NJ homes or an obvious next step when deciding whether to call an adjuster or roofer first.",
    beforeIssue:
      "Live pages rely on mismatched stock visuals (an abandoned farmhouse, European clay tiles, tropical purple siding) with no guided claim triage.",
    afterSolution:
      "Anchored the hero in Warm Ivory & Heritage Gold with authentic suburban PA/NJ photography plus a 2-click Claim & Damage Triage Bar immediately below.",
  },
  {
    severity: "High Impact",
    area: "Duplicate Navigation, Inconsistent Slugs & Township Typos",
    businessImpact:
      "Mixed URL patterns and misspelled town names weaken Google rankings across Bucks, Montgomery, Philadelphia & Central Jersey.",
    beforeIssue:
      "Header repeats 'Fire Damage Claims' twice, alternates between /public_adjusting and /public-adjusting-expert, and misspells 'Richboror' and 'Newton' in the footer.",
    afterSolution:
      "Standardized site architecture, corrected all 37+ PA/NJ townships in a searchable county directory, and preserved a clean single-row navigation structure.",
  },
  {
    severity: "Technical & SEO",
    area: "644 KB GoHighLevel Payload, 13 Fonts & Six <h1> Tags",
    businessImpact:
      "Bloated scripts slow down mobile emergency searches and multiple <h1> tags confuse search engine topic hierarchy.",
    beforeIssue:
      "Homepage ships ~644 KB of GoHighLevel markup, loads 13 competing fonts, and wraps every testimonial author name in an <h1> tag.",
    afterSolution:
      "Engineered with a single semantic <h1>, crisp 2-font editorial pairing (Playfair Display + Inter), WCAG AA/AAA contrast, and instant responsive interactions.",
  },
];
