export const OFFICIAL_CONNECT_URL = "https://daphneparas.com/connect";
export const OFFICIAL_SITE_URL = "https://daphneparas.com/";
export const LINKEDIN_URL = "https://www.linkedin.com/in/daphneparas";
export const ETA_URL = "https://www.executivetrainingauthority.com";

export const ASSETS = {
  monogram: "/assets/daphne-paras/dp-monogram.png",
  heroBurgundy: "/assets/daphne-paras/daphne-hero-burgundy.jpg",
  ivoryBlazer: "/assets/daphne-paras/daphne-ivory-blazer.jpg",
  stageRoom: "/assets/daphne-paras/daphne-stage-room.jpg",
  workshopLaughter: "/assets/daphne-paras/daphne-workshop-laughter.jpg",
  skylineSpeaking: "/assets/daphne-paras/daphne-skyline-speaking.jpg",
  pillarKeynote: "/assets/daphne-paras/pillar-keynote.jpg",
  pillarFacilitation: "/assets/daphne-paras/pillar-facilitation-delta.jpg",
  pillarTransformational: "/assets/daphne-paras/pillar-transformational.jpg",
  pillarEmceeing: "/assets/daphne-paras/pillar-emceeing.jpg",
  skyteamAmsterdam: "/assets/daphne-paras/case-skyteam-amsterdam.jpg",
  storyCoba: "/assets/daphne-paras/story-coba-ruins.jpg",
  storyFamily: "/assets/daphne-paras/story-family.jpg",
  storyHeadshot: "/assets/daphne-paras/story-headshot.jpg",
  storyLeather: "/assets/daphne-paras/story-studio-leather.jpg",
  logoEta: "/assets/daphne-paras/logo-eta.png",
  logoIntegrity: "/assets/daphne-paras/logo-integrity-sig.png",
  logoTransfiremation: "/assets/daphne-paras/logo-transfiremation.png",
  logoSacredSeeker: "/assets/daphne-paras/logo-sacred-seeker.png",
} as const;

export const NAV_ITEMS = [
  { label: "Speaking", href: "#speaking" },
  { label: "Themes", href: "#themes" },
  { label: "About", href: "#about" },
  { label: "Ventures", href: "#ventures" },
  { label: "Voices", href: "#voices" },
] as const;

export const PROOF_HIGHLIGHTS = [
  {
    value: "Global Leaders",
    label:
      "Worked with leaders and teams including professionals from Google, Salesforce, Delta Air Lines, LinkedIn, General Motors, Pinterest, SkyTeam and IAB",
  },
  {
    value: "MSEd",
    label: "Master\u2019s in Health Education",
  },
  {
    value: "Master Firewalk",
    label: "Master Firewalk Instructor (Sundoor)",
  },
  {
    value: "Certified Facilitator",
    label: "Certified Warrior Goddess Facilitator",
  },
] as const;

export const CORPORATE_CLIENTS = [
  "Google",
  "Salesforce",
  "Delta Air Lines",
  "LinkedIn",
  "General Motors",
  "Pinterest",
  "SkyTeam",
  "Interactive Advertising Bureau (IAB)",
] as const;

export const SPEAKING_ENGAGEMENTS = [
  "Corporate Boards USA",
  "Schaumburg Business Association",
  "International Women\u2019s Day",
  "SWAG \u2014 SBA Women\u2019s Advocacy & Gratitude",
  "Junior League of Rockford",
  "Goddess Elevated",
  "Grateful Connections",
  "Engaging Speakers",
  "Tony P\u2019s Networking Events",
  "Women of Influence \u2014 Featured Panelist",
  "The Lilac Tree",
  "Worldwide Metaphysical Tribe",
] as const;

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  pullQuote: string;
  contextTag: string;
  fullParagraphs: readonly string[];
}

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: "arianna-austin",
    name: "Arianna Austin",
    role: "Learning Engagement Lead",
    organization: "Delta Air Lines",
    contextTag: "Executive Facilitation",
    pullQuote:
      "She delivered engaging, insightful, and highly effective sessions that resonated with our employees.",
    fullParagraphs: [
      "I had the pleasure of partnering with Daphne Paras as a vendor for my employer, and she consistently exceeded expectations. Her deep knowledge, accessibility, and professionalism made her a trusted partner and an invaluable resource.",
      "Whether facilitating Executive Presence workshops in person or virtually, she delivered engaging, insightful, and highly effective sessions that resonated with our employees. She also provided exceptional coaching and presentation feedback to leaders preparing for presentations to executive audiences, helping them build confidence and strengthen their communication skills.",
      "What set her apart was her ability to create a positive and impactful learning experience for every participant. I always knew I could count on her to deliver high-quality facilitation and ensure our employees received the support and guidance they needed to succeed.",
      "Daphne is a true professional, and I would highly recommend her to any organization seeking an exceptional facilitator, coach, and learning partner.",
    ],
  },
  {
    id: "alicia-gabriel",
    name: "Alicia Gabriel",
    role: "Business Development",
    organization: "BEAR Construction",
    contextTag: "Keynote Speaking",
    pullQuote:
      "Daphne Paras is not simply a speaker\u2014she is a presence, a connector, and a true inspiration.",
    fullParagraphs: [
      "Daphne Paras is not simply a speaker\u2014she is a presence, a connector, and a true inspiration.",
      "Having Daphne present to our Schaumburg Women\u2019s Alliance Group (SWAG) was an extraordinary experience. From the moment she entered the room, her confidence, authenticity, and magnetic energy were undeniable. She has a remarkable gift for capturing an audience while making every individual feel as though she is speaking directly to them.",
      "What makes Daphne exceptional is her ability to go beyond delivering a powerful message. She creates genuine connections, sparks meaningful conversations, and challenges women to think bigger, believe in themselves, and recognize their own potential. Her presence is commanding yet approachable, her message is impactful yet deeply personal, and her passion is absolutely contagious.",
      "As someone who has attended and organized countless leadership events, I can confidently say that Daphne possesses something truly special. She doesn\u2019t just inspire an audience in the moment\u2014she leaves them with something they carry long after the presentation ends.",
      "What truly sets Daphne apart is her ability to do more than simply deliver a presentation\u2014she creates an experience. Any organization fortunate enough to have her speak will experience an unforgettable connection, an empowering message, and a speaker who truly knows how to move a room.",
    ],
  },
  {
    id: "cody-braun",
    name: "Cody Braun",
    role: "President",
    organization: "The Tranel Financial Group",
    contextTag: "Transformational Experiences",
    pullQuote:
      "I did this as a team outing and the energy from the fire was a true transformation. Daphne was amazing!",
    fullParagraphs: [
      "This is an experience you are not going to want to pass up! I did this as a team outing and the energy from the fire was a true transformation. Daphne was amazing!",
      "She did such a great job teaching us, while also encouraging us to overcome and push through our fears. With a couple of added surprises, I still get chills thinking about it!",
      "The stories we share with our team will be a true lasting memory that we got to experience together.",
    ],
  },
  {
    id: "carolyn-litton",
    name: "Carolyn Litton",
    role: "Leader",
    organization: "The Vision Project",
    contextTag: "Event Emceeing",
    pullQuote:
      "She has a true gift for making everyone feel like they are part of something special!",
    fullParagraphs: [
      "Daphne Paras is an incredible emcee! I\u2019ve had the honor and privilege of both speaking at and attending her Goddess Elevated event, and the energy in the room was absolutely contagious!",
      "That energy was a direct reflection of Daphne\u2019s magnetic presence and her remarkable ability to bring people together and create an atmosphere of unity, connection, and inspiration.",
      "She has a true gift for making everyone feel like they are part of something special!",
    ],
  },
];

export interface ExperiencePillar {
  num: string;
  id: string;
  title: string;
  headline: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  paragraphs: readonly string[];
  testimonialId: string;
  ctaLabel: string;
  ctaType: "inquiry" | "external";
  ctaValue: string;
}

export const EXPERIENCE_PILLARS: readonly ExperiencePillar[] = [
  {
    num: "01",
    id: "keynote-speaking",
    title: "Keynote Speaking",
    headline: "More Than a Presentation. A Shared Experience.",
    image: ASSETS.pillarKeynote,
    imageAlt:
      "Daphne Paras smiling with microphone on stage against a warm brick backdrop",
    imagePosition: "50% 18%",
    paragraphs: [
      "The most memorable keynotes don\u2019t simply deliver a message. They invite people to become part of it.",
      "Daphne combines compelling storytelling, dynamic audience engagement, meaningful connection, and practical tools to create experiences that inspire people to think differently and take action.",
      "Whether addressing corporate executives, professional associations, or women\u2019s organizations, she brings the energy of a keynote speaker and the expertise of a master facilitator.",
    ],
    testimonialId: "alicia-gabriel",
    ctaLabel: "Inquire About Keynote Speaking",
    ctaType: "inquiry",
    ctaValue: "Keynote Speaking",
  },
  {
    num: "02",
    id: "executive-facilitation",
    title: "Executive Facilitation",
    headline: "Where Insight Becomes Action.",
    image: ASSETS.pillarFacilitation,
    imageAlt:
      "Daphne Paras facilitating an executive leadership workshop in front of a Delta Air Lines banner",
    imagePosition: "50% 20%",
    paragraphs: [
      "Meaningful leadership development requires more than information. It requires participation, practice, and the opportunity to experience something differently.",
      "Daphne designs and facilitates interactive experiences that help executives and teams strengthen communication, build trust, align around shared goals, and lead with greater confidence.",
      "Through demonstration, guided practice, real-time feedback, and reflection, she moves participants beyond understanding concepts to applying them.",
    ],
    testimonialId: "arianna-austin",
    ctaLabel: "Explore Executive Training Authority",
    ctaType: "external",
    ctaValue: "https://executivetrainingauthority.com/homepage",
  },
  {
    num: "03",
    id: "transformational-experiences",
    title: "Transformational Experiences",
    headline: "Discover What\u2019s Possible Beyond the Familiar.",
    image: ASSETS.pillarTransformational,
    imageAlt:
      "Daphne Paras guiding participants through an outdoor arrow-break and firewalk experience at dusk",
    imagePosition: "50% 25%",
    paragraphs: [
      "Some of the most meaningful breakthroughs happen when people step beyond what they believe is possible.",
      "As a Master Firewalk Instructor and transformational facilitator, Daphne creates experiences that invite courage, self-discovery, and personal empowerment.",
      "From firewalking and team-building to international retreats, she helps participants recognize their inner strength and reconnect with possibility. The transformation begins within.",
    ],
    testimonialId: "cody-braun",
    ctaLabel: "Explore transFIREmation",
    ctaType: "external",
    ctaValue: "https://www.transfiremation.com/",
  },
  {
    num: "04",
    id: "event-emceeing",
    title: "Event Emceeing",
    headline: "Bringing the Entire Experience Together.",
    image: ASSETS.pillarEmceeing,
    imageAlt:
      "Daphne Paras emceeing on stage in a teal tailored suit before an engaged audience",
    imagePosition: "50% 18%",
    paragraphs: [
      "An exceptional event is more than a series of presentations. It\u2019s an experience that flows, connects, and stays with the audience.",
      "As an emcee, Daphne brings commanding presence, warmth, professionalism, and dynamic energy to every stage, creating genuine connections throughout the event.",
      "She connects speakers, audiences, and moments while maintaining the rhythm and purpose of the event, creating an atmosphere that feels engaging, cohesive, and memorable.",
    ],
    testimonialId: "carolyn-litton",
    ctaLabel: "Inquire About Event Emceeing",
    ctaType: "inquiry",
    ctaValue: "Event Emceeing",
  },
];

export const KEYNOTE_THEMES = [
  {
    num: "01",
    title: "Executive Presence, Communication & Influence",
    summary:
      "Communicating with confidence, commanding attention, building credibility, and inspiring action.",
  },
  {
    num: "02",
    title: "Leadership, Trust & Human Connection",
    summary:
      "Strengthening relationships, building trust, and leading with authenticity and intention.",
  },
  {
    num: "03",
    title: "Courage, Empowerment & Personal Transformation",
    summary:
      "Recognizing inner strengths, moving beyond perceived limitations, and embracing new possibilities.",
  },
  {
    num: "04",
    title: "Meaningful Networking & Relationship Building",
    summary:
      "Turning everyday interactions into genuine connections and lasting professional relationships.",
  },
] as const;

export const SKYTEAM_AIRLINES = [
  "Air France",
  "China Airlines",
  "KLM",
  "Middle East Airlines",
  "Vietnam Airlines",
  "Aeromexico",
  "Kenya Airways",
  "Korean Air",
  "SAS",
  "Virgin Atlantic",
] as const;

export interface AboutChapter {
  id: string;
  tab: string;
  eyebrow: string;
  title: string;
  image: string;
  imageAlt: string;
  imageBlend?: boolean;
  caption: string;
  paragraphs: readonly string[];
  highlightQuote?: string;
}

export const ABOUT_CHAPTERS: readonly AboutChapter[] = [
  {
    id: "journey",
    tab: "01 · The Journey",
    eyebrow: "A Journey Never Expected",
    title: "A Powerful Presence. A Genuine Connection.",
    image: ASSETS.storyCoba,
    imageAlt:
      "Travelers climbing the ancient Mayan stone pyramid at Cob\u00e1, Mexico",
    caption: "Cob\u00e1, Mexico \u2014 where the 2016 shift began",
    paragraphs: [
      "Communicator. Educator. Entrepreneur. Mother. Speaker. Facilitator. Seeker. Each chapter has shaped how Daphne understands people, leadership, and the extraordinary possibilities within us.",
      "She began her professional life in Radio & TV, earned a Master of Science in Education, and spent foundational years raising her two daughters\u2014capable, determined, and exceptionally good at getting things done.",
      "In 2016, while visiting the ancient Mayan ruins of Cob\u00e1, Mexico, she experienced a profound spiritual awakening that reshaped her path, leading her to become a transformational teacher, Master Firewalk Instructor, and international retreat guide across Teotihuac\u00e1n.",
    ],
    highlightQuote:
      "I don\u2019t create your potential. I help you recognize it, activate it, and put it into action.",
  },
  {
    id: "credentials",
    tab: "02 · Credentials & Practice",
    eyebrow: "Experience Earned. Wisdom Shared.",
    title: "The Practical & The Profound.",
    image: ASSETS.storyHeadshot,
    imageAlt: "Studio portrait of Daphne Paras smiling warmly",
    imageBlend: true,
    caption: "Corporate rooms, global keynotes & breakthrough experiences",
    paragraphs: [
      "As Founder & CEO of Executive Training Authority (ETA), Daphne leads Authority Labs, Leadership Intensives, Team Experiences, and Strategic Partnerships built to elevate executive presence and team alignment.",
      "She has worked with leaders and teams including professionals from Google, Salesforce, Delta Air Lines, LinkedIn, General Motors, Pinterest, SkyTeam and IAB.",
      "Her foundation includes an MSEd (Master\u2019s in Health Education), Master Firewalk Instructor certification (Sundoor), and Certified Warrior Goddess Facilitator training.",
    ],
    highlightQuote:
      "I am the teacher. And I am also the student. I will never stop being both.",
  },
  {
    id: "beyond",
    tab: "03 · Beyond the Stage",
    eyebrow: "Life Outside the Spotlight",
    title: "Still Becoming.",
    image: ASSETS.storyFamily,
    imageAlt:
      "Daphne Paras celebrating outdoors with her husband and daughters",
    caption: "Family, adventure & welcoming spaces at The Sanctuary",
    paragraphs: [
      "Away from the stage, Daphne is a wife, a mother to two daughters, an adventurer, and a creator at heart\u2014feeling most alive racing down a mountain on skis or sharing stories around a dinner table across cultures.",
      "She loves building welcoming environments: she personally tiled all seven bathrooms and both kitchens in her home, The Sanctuary, where she also hosts intimate retreats and gatherings.",
      "A few unexpected details? She\u2019s a sharpshooter, loves a good adventure, and treasures laughing uncontrollably with her daughters.",
    ],
    highlightQuote:
      "We are never finished becoming. There is always more to discover, experience, and learn.",
  },
];

export interface Venture {
  num: string;
  name: string;
  role: string;
  description: string;
  logo?: string;
  logoAlt?: string;
  monogramFallback?: string;
  url?: string;
  ctaLabel?: string;
}

export const VENTURES: readonly Venture[] = [
  {
    num: "01",
    name: "Executive Training Authority",
    role: "Founder",
    description:
      "Experiential leadership development that helps organizations and individuals strengthen executive presence, communicate with greater impact, and lead with confidence.",
    logo: ASSETS.logoEta,
    logoAlt: "Executive Training Authority logo",
    url: "https://executivetrainingauthority.com/homepage",
    ctaLabel: "Visit ETA",
  },
  {
    num: "02",
    name: "Integrity SIG",
    role: "Chief Communications Officer",
    description:
      "Helping organizations assess their technology environments, identify opportunities, and access solutions across connectivity, communications, cloud, security, and IT operations.",
    logo: ASSETS.logoIntegrity,
    logoAlt: "Integrity SIG Systems Integration Group logo",
    url: "https://go.integritysig.com/homepage",
    ctaLabel: "Visit Integrity SIG",
  },
  {
    num: "03",
    name: "transFIREmation",
    role: "Transformational Experiences",
    description:
      "Immersive team-building and transformational experiences\u2014including firewalking and instructor certification\u2014that invite participants beyond perceived limitations.",
    logo: ASSETS.logoTransfiremation,
    logoAlt: "transFIREmation by Daphne Paras logo",
    url: "https://www.transfiremation.com/",
    ctaLabel: "Visit transFIREmation",
  },
  {
    num: "04",
    name: "Sacred Seeker",
    role: "Founder",
    description:
      "Retreats and transformational experiences that invite individuals to reconnect with themselves, explore their unique gifts, and create a more intentional path forward.",
    logo: ASSETS.logoSacredSeeker,
    logoAlt: "Sacred Seeker logo",
    url: "https://www.sacredseeker.com/",
    ctaLabel: "Visit Sacred Seeker",
  },
  {
    num: "05",
    name: "The Collective Journey",
    role: "Co-Founder",
    description:
      "Helping entrepreneurs develop practical business skills and systems to support sustainable growth, clarity, and momentum.",
    monogramFallback: "TCJ",
  },
];

export const INQUIRY_TOPICS = [
  "Keynote Speaking",
  "Executive Facilitation",
  "Transformational Experiences",
  "Event Emceeing",
  "Collaboration / Media",
] as const;
