import travel from "@/assets/concept-travel.jpg.asset.json";
import corporate from "@/assets/concept-corporate.jpg.asset.json";
import school from "@/assets/concept-school.jpg.asset.json";
import ngo from "@/assets/concept-ngo.jpg.asset.json";
import personal from "@/assets/concept-personal.jpg.asset.json";
import sports from "@/assets/concept-sports.jpg.asset.json";
import shop from "@/assets/concept-shop.jpg.asset.json";

export type ConceptLayout = "overlay" | "split" | "shop";

export type Project = {
  id: string;
  /** Name of the concept. These are demonstrations, not client work. */
  name: string;
  industry: string;
  description: string;
  image: string;
  /** Position of the photo's subject, used when the photo is cropped. */
  focus: string;
  theme: string;
  layout: ConceptLayout;
  domain: string;
  nav: string[];
  eyebrow: string;
  headline: string;
  sub: string;
  cta: string;
  strip: { label: string; text: string }[];
};

export const projects: Project[] = [
  {
    id: "meridian",
    name: "Meridian Advisory",
    industry: "Corporate business",
    description:
      "A confident corporate site with a clear services structure, leadership pages and an insights section built to earn trust at first glance.",
    image: corporate.url,
    focus: "50% 40%",
    theme: "concept-corporate",
    layout: "overlay",
    domain: "meridianadvisory.com",
    nav: ["Services", "Sectors", "Insights", "About"],
    eyebrow: "Strategy · Finance · Growth",
    headline: "Clear advice for decisive leaders.",
    sub: "Independent advisory for organisations planning their next decade.",
    cta: "Talk to an adviser",
    strip: [
      { label: "Strategy", text: "Direction you can act on" },
      { label: "Finance", text: "Structure for growth" },
      { label: "Governance", text: "Confidence at board level" },
    ],
  },
  {
    id: "safari",
    name: "Nuru Journeys",
    industry: "Travel & tourism",
    description:
      "A cinematic travel concept with destination stories, itinerary discovery and a clear enquiry path for tailor-made journeys.",
    image: travel.url,
    focus: "65% 50%",
    theme: "concept-travel",
    layout: "overlay",
    domain: "nurujourneys.com",
    nav: ["Destinations", "Journeys", "Our story"],
    eyebrow: "East Africa, at your own pace",
    headline: "Go beyond the familiar.",
    sub: "Thoughtful journeys. Wild places. Stories you take home.",
    cta: "Find your journey",
    strip: [
      { label: "Explore", text: "Places worth discovering" },
      { label: "Experience", text: "Travel with intention" },
      { label: "Plan", text: "Your journey, your way" },
    ],
  },
  {
    id: "lakeside",
    name: "Lakeside Academy",
    industry: "School",
    description:
      "A welcoming school website that puts admissions, term dates and school life within one tap for parents and students.",
    image: school.url,
    focus: "40% 60%",
    theme: "concept-school",
    layout: "split",
    domain: "lakesideacademy.ac.ug",
    nav: ["Admissions", "Academics", "School life", "News"],
    eyebrow: "Day & boarding school",
    headline: "Where curious minds grow.",
    sub: "A caring community that prepares every learner for what comes next.",
    cta: "Apply for admission",
    strip: [
      { label: "Admissions", text: "How to join us" },
      { label: "Calendar", text: "Term dates and events" },
      { label: "Parents", text: "Updates and notices" },
    ],
  },
  {
    id: "tuzimbe",
    name: "Tuzimbe Foundation",
    industry: "NGO",
    description:
      "A story-led site for a community organisation, with programme pages, impact reporting and a clear path to donate or volunteer.",
    image: ngo.url,
    focus: "60% 50%",
    theme: "concept-ngo",
    layout: "split",
    domain: "tuzimbe.org",
    nav: ["Our work", "Stories", "Get involved", "About"],
    eyebrow: "Community-led change",
    headline: "Growing stronger communities, together.",
    sub: "We back local people restoring land, livelihoods and hope.",
    cta: "Support our work",
    strip: [
      { label: "Programmes", text: "Where we work" },
      { label: "Stories", text: "Voices from the field" },
      { label: "Reports", text: "Open about our impact" },
    ],
  },
  {
    id: "amara",
    name: "Amara Nsubuga",
    industry: "Blogs & content",
    description:
      "An editorial personal site for a speaker and consultant, bringing talks, writing and booking enquiries into one distinctive home.",
    image: personal.url,
    focus: "72% 30%",
    theme: "concept-personal",
    layout: "overlay",
    domain: "amaransubuga.com",
    nav: ["Speaking", "Writing", "Consulting", "Contact"],
    eyebrow: "Speaker · Author · Adviser",
    headline: "Leadership, told honestly.",
    sub: "Keynotes and counsel for teams ready to lead with clarity.",
    cta: "Book Amara",
    strip: [
      { label: "Speaking", text: "Keynotes and panels" },
      { label: "Writing", text: "Essays and columns" },
      { label: "Consulting", text: "Work with Amara" },
    ],
  },
  {
    id: "rovers",
    name: "Crested Rovers FC",
    industry: "Custom digital platform",
    description:
      "A matchday-ready club site with fixtures, squad profiles, news and membership, designed to feel as loud as the stands.",
    image: sports.url,
    focus: "45% 70%",
    theme: "concept-sports",
    layout: "overlay",
    domain: "crestedrovers.club",
    nav: ["Fixtures", "Squad", "News", "Membership"],
    eyebrow: "Matchday · Home",
    headline: "One club. Every heartbeat.",
    sub: "Fixtures, tickets and stories from the pitch to the terraces.",
    cta: "See fixtures",
    strip: [
      { label: "Fixtures", text: "Every match, one place" },
      { label: "Squad", text: "Meet the players" },
      { label: "Members", text: "Join the club" },
    ],
  },
  {
    id: "kikapu",
    name: "Kikapu Market",
    industry: "E-commerce",
    description:
      "A calm, modern online shop for handmade homeware, with collections, product stories and a checkout designed for mobile shoppers.",
    image: shop.url,
    focus: "60% 60%",
    theme: "concept-shop",
    layout: "shop",
    domain: "kikapumarket.com",
    nav: ["Shop", "Collections", "Makers", "Journal"],
    eyebrow: "Handmade homeware",
    headline: "Made by hand. Made to last.",
    sub: "Woven, thrown and stitched by makers across East Africa.",
    cta: "Shop the collection",
    strip: [
      { label: "Baskets", text: "Woven storage" },
      { label: "Ceramics", text: "Vases and vessels" },
      { label: "Textiles", text: "Throws and linens" },
    ],
  },
];
