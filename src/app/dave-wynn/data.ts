export const LINKS = {
  linkedin: "https://www.linkedin.com/in/dave-wynn-growth-partner",
  podcast: "https://open.spotify.com/show/5uUfwvcMlqzhgUq66rr2U7",
  raves: "https://www.discodavewynn.com/raves",
} as const;

export const ASSETS = {
  heroPortrait: "/assets/dave-wynn/dave-sea-hero.jpg",
  djOrigin: "/assets/dave-wynn/dave-dj-origin.jpg",
  djStage: "/assets/dave-wynn/dave-dj-stage.jpg",
  acLogo: "/assets/dave-wynn/dave-ac-logo.png",
} as const;

export const NAV_ITEMS = [
  { label: "Who It\u2019s For", href: "#for-you" },
  { label: "The Shift", href: "#shift" },
  { label: "Music Mapping", href: "#music-mapping" },
  { label: "Stories", href: "#stories" },
  { label: "About", href: "#about" },
] as const;

export const PROOF_ITEMS = [
  { value: "16K", label: "LinkedIn followers" },
  { value: "AC Accredited", label: "Advanced Coach Practitioner" },
  { value: "20+ Years", label: "DJ & musical pattern craft" },
  { value: "Aberdeen, UK", label: "Working with 7-figure founders & successors" },
] as const;

export const FOR_YOU_IF = [
  "You lead a 7-figure business or inherited a 2nd-generation family company\u2014and the rules that got you here no longer fit.",
  "You are still in the weeds managing, fixing, or dictating rather than developing leaders around you.",
  "You have the track record to prove your capability, yet quietly wonder: \u201cWhat does the next chapter actually look like?\u201d",
  "You want honest, human coaching grounded in depth\u2014not corporate jargon or textbook frameworks.",
] as const;

export const SHIFT_CARDS = [
  {
    num: "01",
    title: "Clarity",
    body: "Cut through the noise of running everything day-to-day. Surface what actually matters, name the patterns keeping you reactive, and see the direction clearly.",
  },
  {
    num: "02",
    title: "Confidence",
    body: "Move out of proving, controlling, or seeking validation from your team. Lead open conversations, trust your judgement, and give people room to step up.",
  },
  {
    num: "03",
    title: "Legacy",
    body: "Build a business\u2014and a life outside it\u2014that endures beyond constant firefighting. Shift from carrying the weight alone to shaping what lasts.",
  },
] as const;

export const MUSIC_MAPPING_STEPS = [
  {
    num: "01",
    title: "Curate the soundtrack of your life",
    body: "Before you ever step into another standard leadership audit, you select the songs that mark turning points, pressures, and moments that shaped how you lead.",
  },
  {
    num: "02",
    title: "Surface hidden patterns & clarity",
    body: "Guided by coaching and neuroscience-informed listening, music bypasses over-analysis\u2014bringing beliefs, blind spots, and honest priorities into plain view quickly.",
  },
  {
    num: "03",
    title: "Translate insight into ongoing leadership",
    body: "Ongoing 1:1 leadership coaching carries what surfaces into real conversations, team relationships, and day-to-day decisions as you step from managing into leading.",
  },
] as const;

export interface DaveStory {
  id: string;
  name: string;
  role: string;
  highlight: string;
  tag: string;
  quote: string;
  note?: string;
}

export const STORIES: readonly DaveStory[] = [
  {
    id: "chris-thomas",
    name: "Chris Thomas",
    role: "CEO, Entrepreneur & Musical Artist",
    highlight: "From \u00a3500k turnover to over \u00a31m",
    tag: "Founder & Successor",
    quote:
      "I was dealing with my Dad\u2019s estate (after he suddenly passed away), I was running his business, I wasn\u2019t working on any personal passion projects. Our business went from \u00a3500k turnover to over \u00a31m. Because I got better, I made a better version of myself. It\u2019s only later I realised \u2018That was because of the coaching!\u2019",
    note: "Individual client story \u2014 not a guarantee of results.",
  },
  {
    id: "carol-gray",
    name: "Carol Gray",
    role: "2nd-Generation Family Business Owner & Training Director",
    highlight: "From managing & dictating to leading",
    tag: "Family Business",
    quote:
      "As a 2nd generation family business owner, I was stuck in a rut in business, conforming to rules & regulations, managing, dictating rather than leading. This experience turned around the relationship I have with my team, my family and myself. I learned to listen and not judge. I gained the confidence to have conversations and share openly with people.",
  },
  {
    id: "gerry-mcgread",
    name: "Gerry McGread",
    role: "2nd-Generation Family Business Owner",
    highlight: "Music Mapping breakthrough",
    tag: "Music Mapping",
    quote:
      "I was coming into it feeling a bit burnt out. What is amazing about what you\u2019ve done is it allows you to reconnect with those incredible moments in your life through the music. That was one of the most, if not THE MOST powerful session I\u2019ve ever been involved in, in my life!",
  },
  {
    id: "lesley-billingham",
    name: "Lesley Billingham",
    role: "Director, Writer & Coach",
    highlight: "Transformational",
    tag: "1:1 Coaching",
    quote:
      "I have been trying to sum up my coaching experience with Dave in one word and it is \u2018transformational\u2019 \u2014 the key element for me was trust, which Dave built instantly. Everything else flowed from that. Dave is the coach to whom I would return.",
  },
];
