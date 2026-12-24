/** Ten fixed editorial guides. Move growing editorial collections to Cloud rather than expanding this module indefinitely. */
import { packages, domainAddition, inboxRates, ugx } from "./quotations";
import { pricing } from "./site";
const launch = packages[0];
const growth = packages[1];
const bespoke = packages[2];
export type Insight = {
  slug: string;
  title: string;
  description: string;
  category: string;
  sections: { heading: string; paragraphs: string[]; checklist?: string[] }[];
};
export const insights: Insight[] = [
  {
    slug: "website-design-cost-uganda",
    title: "How much does it cost to design a website in Uganda?",
    category: "Budget and planning",
    description:
      "Plan your website budget using NyotaOne’s confirmed packages, domain options, renewals, payment terms and separate annual email charges.",
    sections: [
      {
        heading: "Start with the business job, not the number of pages",
        paragraphs: [
          "A useful website budget starts with what a customer needs to do: understand your services, request a quotation, browse changing information or use a custom tool. A simple online presence and a regularly updated business website are different scopes. The prices below describe NyotaOne’s own offers, not a claim about the average cost across Uganda.",
        ],
      },
      {
        heading: "NyotaOne’s three website packages",
        paragraphs: [
          `LAUNCH is ${ugx(launch.price)} for a static business website with one custom business email address and a generic domain included. It suits information that rarely changes. GROWTH is ${ugx(growth.price)} for a dynamic website with three included email addresses and a generic domain. BESPOKE starts from ${ugx(bespoke.price)}; the final scope, domain and email requirements are individually assessed. Design is included free.`,
        ],
      },
      {
        heading: "Separate the first payment from renewal",
        paragraphs: [
          `The initial LAUNCH or GROWTH quotation combines the package and any one-time domain addition. A Uganda domain adds ${ugx(domainAddition)}: LAUNCH becomes ${ugx(launch.price + domainAddition)} and GROWTH becomes ${ugx(growth.price + domainAddition)}. Generic domains such as .com, .net and .org are included. Annual package renewal is ${ugx(launch.price)} for LAUNCH and ${ugx(growth.price)} for GROWTH. BESPOKE renewal follows its individually agreed starting price; it is not automatically ${ugx(bespoke.price)}.`,
        ],
      },
      {
        heading: "Budget for extra inboxes separately",
        paragraphs: [
          `Only additional website-package inboxes are charged. The annual rate is ${ugx(inboxRates.standard)} each below ${inboxRates.threshold} total accounts, or ${ugx(inboxRates.bulk)} each at ${inboxRates.threshold} or more. Included plus additional accounts determine the threshold. For example, LAUNCH with 48 extra inboxes has 49 total accounts and ${ugx(48 * inboxRates.standard)} in separate annual email charges. With 49 extra it has 50 total accounts and ${ugx(49 * inboxRates.bulk)} in annual email charges. Neither amount is added to the one-time website total.`,
        ],
      },
      {
        heading: "What you pay to begin",
        paragraphs: [
          "The deposit is 50% of the one-time project total before work starts, with the remaining 50% before launch. Annual renewal and extra-email charges are shown separately from that split. Use the Pricing calculator to see an itemised quotation, then attach your pages, materials and preferred deadline. For custom features, ask for scope confirmation before treating a starting price as a final price.",
        ],
        checklist: [
          "Agree the purpose and pages.",
          "Confirm domain choice and total inbox count.",
          "Read initial costs, renewals and annual email charges separately.",
          "Carry the quotation into Contact, WhatsApp or email.",
        ],
      },
    ],
  },
  {
    slug: "small-business-website-uganda",
    title: "Why a small business in Uganda should consider a website",
    category: "Business foundations",
    description:
      "Decide whether a business website will help your customers, and plan a clear first presence without buying features you do not need.",
    sections: [
      {
        heading: "Give customers a stable place to understand your business",
        paragraphs: [
          "Social posts and messages are useful, but important information can become difficult to find in a long feed. A website gives customers a consistent place to read what you do, who it is for and how to contact you. It can support a small retailer, professional practice, tour operator or service business without needing a large online shop.",
        ],
      },
      {
        heading: "Make the next step obvious",
        paragraphs: [
          "Imagine a new customer arriving with three questions: can you help me, what should I prepare, and how do I get started? Your website should answer those before asking for an enquiry. A clearly labelled WhatsApp link, a useful contact form and an explanation of your quotation process are often more valuable than decorative features. A website alone does not guarantee sales.",
        ],
      },
      {
        heading: "Use evidence, not exaggerated claims",
        paragraphs: [
          "Describe real services and publish photographs you own or have permission to use. If you have genuine completed work, explain the problem and what you delivered. If you are showing a concept, label it. Avoid unsupported promises such as “best in Uganda” or invented testimonials; these do not help someone make an informed decision.",
        ],
      },
      {
        heading: "Choose a manageable starting scope",
        paragraphs: [
          `NyotaOne’s ${ugx(launch.price)} LAUNCH package is intended for a static presence with rarely changing content. If your information changes regularly, consider GROWTH or discuss the editing needs first. A small business does not automatically need custom development. Start with the simplest scope that helps customers, then assess future changes deliberately.`,
        ],
      },
      {
        heading: "Prepare before commissioning the site",
        paragraphs: [
          "Write your business introduction in plain language, list your services and gather approved contact details, a logo and useful photographs. Decide who will answer enquiries and who will keep content accurate. If your customers already find everything easily through another channel, identify the specific gap a website would fill rather than buying one only because competitors have one.",
        ],
        checklist: [
          "Identify one main customer action.",
          "Choose accurate service and contact content.",
          "Plan who handles enquiries.",
          "Compare initial costs and yearly renewal before starting.",
        ],
      },
    ],
  },
  {
    slug: "static-vs-dynamic-websites",
    title: "Static vs dynamic websites: which does your business need?",
    category: "Choosing your scope",
    description:
      "Compare rarely changing business pages, editable content and custom requirements before choosing LAUNCH, GROWTH or BESPOKE.",
    sections: [
      {
        heading: "Think about how the information changes",
        paragraphs: [
          "A static website serves prepared pages. It is often a sensible choice for a business introduction, a stable service list and contact details. A dynamic website can produce pages from managed information or support editing workflows. These terms describe how a site works; neither automatically tells you whether it looks professional or is useful.",
        ],
      },
      {
        heading: "When a static presence is enough",
        paragraphs: [
          "If your main information rarely changes and customers mostly need to understand your offer and contact you, a static scope can be appropriate. Ask how changes will be requested and agreed after launch. Do not assume that “static” includes a customer editing dashboard, or that every small content change is covered forever. Confirm responsibilities in your project scope.",
        ],
      },
      {
        heading: "When changing content matters",
        paragraphs: [
          "A travel business updating itineraries, an organisation publishing announcements or a business maintaining an evolving catalogue should explain how often information changes and who updates it. Dynamic development may help, but the required editing screens, permissions and workflows must be agreed. A package name does not promise every possible booking, payment or inventory feature.",
        ],
      },
      {
        heading: "When to discuss custom development",
        paragraphs: [
          "A blog, specialist workflow, member area or complex integration may need an individually assessed project. Write down what each person needs to do and which external services are involved. This gives a designer something concrete to assess rather than a vague request for a “big website”. NyotaOne’s BESPOKE starting reference is not a fixed quotation.",
        ],
      },
      {
        heading: "Use a simple decision checklist",
        paragraphs: [
          `NyotaOne maps a rarely changing presence to LAUNCH (${ugx(launch.price)}) and a dynamic business website to GROWTH (${ugx(growth.price)}). Advanced or larger requirements are assessed under BESPOKE. The guided questions in Pricing can recommend a starting point, but you can choose a different package and confirm the scope before work.`,
        ],
        checklist: [
          "How often will information change?",
          "Who needs to update it?",
          "Do customers only enquire, or complete a workflow?",
          "Which custom features are essential now?",
          "What are the renewal and support arrangements?",
        ],
      },
    ],
  },
  {
    slug: "choose-website-designer-uganda",
    title: "How to choose a website designer in Uganda",
    category: "Choosing a partner",
    description:
      "A practical checklist for evaluating scope, portfolio evidence, quotations, mobile quality, communication and ongoing website costs.",
    sections: [
      {
        heading: "Write a brief before comparing offers",
        paragraphs: [
          "Compare designers against the same business problem. Describe your audience, the action you want visitors to take, proposed pages, content readiness and any essential features. Share examples as references, not instructions to copy someone else’s work. This makes it easier to compare quotations without confusing a simple presence with a custom application.",
        ],
      },
      {
        heading: "Look at evidence and ask what it represents",
        paragraphs: [
          "Open portfolio examples on a phone and a computer. Check whether the navigation, text and contact actions are usable. Ask which items are delivered client projects and which are concepts. NyotaOne labels its current portfolio as concept demonstrations; these show design directions, not evidence of fictional customer outcomes.",
        ],
      },
      {
        heading: "Ask for an itemised quotation",
        paragraphs: [
          "A useful quotation distinguishes initial work, domain additions, included email accounts and recurring costs. Check what is excluded and how custom features are assessed. A low headline number is not enough to compare value, and a high number is not proof of quality. Avoid choosing solely on unsupported “cheapest” or “best” claims.",
        ],
      },
      {
        heading: "Clarify working arrangements",
        paragraphs: [
          "Agree who supplies text, photographs and the logo; who approves the design; and what needs to happen before launch. Ask how changes and future updates are requested. Keep account access and handover expectations clear. A preferred deadline should be discussed against the actual scope and content readiness, not treated as a guarantee.",
        ],
      },
      {
        heading: "Check the customer journey",
        paragraphs: [
          "Try requesting a quotation, following the contact links and sending the agreed details. The experience should make your next step clear. NyotaOne’s Pricing page carries your selected package and optional project brief into Contact, WhatsApp and email, so you do not need to rewrite the whole request.",
        ],
        checklist: [
          "Portfolio labels are honest.",
          "The proposed scope matches your needs.",
          "Initial and yearly costs are separate.",
          "Approvals, materials and payment terms are clear.",
          "Mobile navigation and enquiry options are usable.",
        ],
      },
    ],
  },
  {
    slug: "professional-business-email",
    title: "Why your business should use a professional email address",
    category: "Business email",
    description:
      "Understand custom-domain business email, plan team addresses and compare NyotaOne’s standalone offer with website-package inboxes.",
    sections: [
      {
        heading: "Make the business identity clear",
        paragraphs: [
          "A custom address such as info@yourbusiness.com connects a message to your business domain. It gives customers a recognisable contact point and helps keep business correspondence separate from a personal inbox. It does not guarantee that messages reach every recipient, and it does not replace clear communication or good account security.",
        ],
      },
      {
        heading: "Plan roles before creating accounts",
        paragraphs: [
          "List the people who need individual accounts and the business functions customers contact. Addresses such as sales, support and info can be useful examples, but discuss whether each should be a separate mailbox or another agreed arrangement. Avoid creating accounts that nobody checks. Decide who owns the responsibility for each address.",
        ],
      },
      {
        heading: "Choose email without a website if that is what you need",
        paragraphs: [
          `NyotaOne offers standalone business email at ${ugx(pricing.email.ugx ?? 100_000)} for the first three email addresses, without a website purchase. The published offer does not specify a billing period or additional-account schedule, so ask for confirmation rather than assuming website-package email rates apply. If you need more than three addresses, include that in your request.`,
        ],
      },
      {
        heading: "Understand included and additional website inboxes",
        paragraphs: [
          `LAUNCH includes one email account and GROWTH includes three. Extra website-package accounts are billed separately each year. The rate is ${ugx(inboxRates.standard)} per additional inbox below ${inboxRates.threshold} total accounts and ${ugx(inboxRates.bulk)} at ${inboxRates.threshold} or more. Included accounts count toward the threshold but are not charged as extras.`,
        ],
      },
      {
        heading: "Prepare a careful setup or migration",
        paragraphs: [
          "Tell NyotaOne your domain, preferred addresses, devices and any existing mail you need to retain. Do not send passwords in an ordinary enquiry. Ask how access will be arranged securely and how any migration is planned. Before relying on the new addresses, test sending and receiving with the devices and contacts that matter to your business.",
        ],
        checklist: [
          "Choose a domain and a monitored contact address.",
          "Count individual accounts accurately.",
          "Describe existing mail and migration needs.",
          "Confirm costs and setup scope.",
          "Test sending and receiving before changing public contacts.",
        ],
      },
    ],
  },
  {
    slug: "choose-business-domain",
    title: "How to choose a domain name for your business",
    category: "Business foundations",
    description:
      "Choose a clear business domain, compare generic and Uganda extensions and understand NyotaOne’s included-domain and addition rules.",
    sections: [
      {
        heading: "Choose a name customers can repeat",
        paragraphs: [
          "A useful domain is easy to read, type and explain in a conversation. Start with your real business name where practical. Avoid a spelling that customers routinely confuse, unnecessary punctuation or a string of keywords that no longer sounds like your brand. Try reading the full address aloud and asking someone to type it.",
        ],
      },
      {
        heading: "Consider the extension deliberately",
        paragraphs: [
          "Generic extensions such as .com, .net and .org and Uganda extensions such as .ug and .co.ug give you different naming choices. Choose one that fits your business identity and check its availability. A domain extension alone does not guarantee a Google ranking or prove that a business has an office in a particular location.",
        ],
      },
      {
        heading: "Understand NyotaOne’s package options",
        paragraphs: [
          `A generic domain is included in LAUNCH and GROWTH at no additional charge. A Uganda domain adds ${ugx(domainAddition)} to the initial project quotation. That produces a ${ugx(launch.price + domainAddition)} LAUNCH total or ${ugx(growth.price + domainAddition)} GROWTH total. This is a package option, not a separate domain-registration service.`,
        ],
      },
      {
        heading: "Check existing ownership before replacing a domain",
        paragraphs: [
          "If you already have a domain, include it in your project brief and explain where your website and email currently run. Confirm who controls the account and which services depend on it before making changes. A rushed switch can disrupt contact details or existing mail. Do not share account passwords through the contact form.",
        ],
      },
      {
        heading: "Plan for renewal and email",
        paragraphs: [
          "The website package has a separate yearly renewal at its starting package price, with design included free. Extra website inboxes have their own annual charges. Ask how your chosen name and email addresses will be used and confirm availability before assuming a specific address is reserved. NyotaOne’s quotation calculator prices the domain option; it is not a live availability checker.",
        ],
        checklist: [
          "The name is easy to read and spell.",
          "The extension fits your business identity.",
          "Availability and control are confirmed.",
          "Existing website and email dependencies are understood.",
          "Initial additions and yearly package renewal are clear.",
        ],
      },
    ],
  },
  {
    slug: "professional-website-checklist",
    title: "What should a professional business website include?",
    category: "Website planning",
    description:
      "Plan useful business content, trustworthy evidence, contact options and mobile usability without assuming every feature belongs in every package.",
    sections: [
      {
        heading: "Answer the first questions immediately",
        paragraphs: [
          "A new visitor should understand what you do, who you help and what to do next. Use a clear introduction and meaningful service descriptions. A beautiful opening should not make someone hunt for the actual offer. Keep the most important information understandable without opening a slider or waiting for an animation.",
        ],
      },
      {
        heading: "Show the information customers need to decide",
        paragraphs: [
          "Explain relevant services, the working process and what a customer should prepare. If you publish prices, say what they include and distinguish recurring costs. If pricing depends on scope, explain how the quotation is agreed. For a school, travel operator or NGO, the content priorities will differ from those of an online retailer.",
        ],
      },
      {
        heading: "Use genuine evidence",
        paragraphs: [
          "Use approved photographs, real business facts and clearly explained portfolio work. Publish customer reviews only when they are genuine and authorised. Concepts are useful for exploring design, but must not be presented as completed client work. Avoid adding a street address or opening hours simply to make the page look more established.",
        ],
      },
      {
        heading: "Make enquiries easy and safe",
        paragraphs: [
          "Provide a clear contact action and ask only for the information needed to respond. Explain what happens next. Test the form, WhatsApp and email links rather than assuming they work because they are visible. Do not ask visitors to send passwords, payment credentials or confidential records in a general project enquiry.",
        ],
      },
      {
        heading: "Agree the technical scope",
        paragraphs: [
          "Check readable mobile layouts, image loading, headings and descriptive links. Decide whether content is rarely changing, needs an editing workflow or requires custom development. This checklist is a planning aid, not a promise that every feature is included in every NyotaOne package. Use the guided project brief to turn priorities into an agreed scope.",
        ],
        checklist: [
          "Clear business introduction and services.",
          "Accurate contact details and useful enquiry action.",
          "Honest evidence and concept labels.",
          "Content that works on a phone.",
          "Agreed pages, editing needs and payment terms.",
        ],
      },
    ],
  },
  {
    slug: "mobile-friendly-business-website",
    title: "How to make your business website mobile-friendly",
    category: "Customer experience",
    description:
      "Check text, touch controls, images, forms and performance from a customer’s phone perspective before launching a business website.",
    sections: [
      {
        heading: "Start with a real customer task",
        paragraphs: [
          "Choose a task such as finding a service, comparing a package or sending an enquiry. Try completing it on a narrow phone screen. A mobile-friendly site is not simply a desktop page scaled down: the information order, controls and form fields should help someone complete the task comfortably.",
        ],
      },
      {
        heading: "Keep reading and navigation comfortable",
        paragraphs: [
          "Text should be readable without zooming, and the page should not require sideways scrolling for ordinary content. Navigation must remain understandable when space is limited. Check that fixed headers or bottom controls do not cover links, form errors or the last part of the page. A concise label is more useful than an icon with no explanation.",
        ],
      },
      {
        heading: "Make touch actions forgiving",
        paragraphs: [
          "Buttons need enough space to tap without activating a neighbouring control. Do not hide essential actions behind a mouse-only interaction. Test dropdowns, progress steps, dialogs and Back actions on a touch screen. Keyboard navigation matters too: a visitor should be able to reach and identify the active control.",
        ],
      },
      {
        heading: "Treat images and forms as part of usability",
        paragraphs: [
          "Use appropriately sized images and reserve their layout space so content does not jump as they load. Make form labels visible, explain errors next to fields and avoid collecting unnecessary information. Check that the keyboard does not make it impossible to reach the submit action, and that selections survive moving between quotation steps.",
        ],
      },
      {
        heading: "Test beyond one screenshot",
        paragraphs: [
          "Check a small phone, a larger phone, a tablet and a desktop. Try slower connections as well as fast Wi-Fi. Browser simulation is useful but does not replace testing Safari, Android browsers and real WhatsApp or email applications. Agree which devices matter most to your customers and record any untested cases before launch.",
        ],
        checklist: [
          "No ordinary-content sideways scrolling.",
          "Readable text and clear navigation.",
          "Comfortable touch targets and visible focus.",
          "Stable image space and useful form errors.",
          "The full enquiry journey works, not just the homepage.",
        ],
      },
    ],
  },
  {
    slug: "customers-find-business-google",
    title: "How customers can find your business on Google",
    category: "Search visibility",
    description:
      "Understand search-friendly pages, Google Business Profile accuracy, Search Console and the difference between setup and actual search results.",
    sections: [
      {
        heading: "Make the website answer a customer question",
        paragraphs: [
          "Search visibility starts with useful public content. Explain your real services, who they help and how a customer can act. Use descriptive titles and headings in natural language. Repeating a location in every sentence or publishing nearly identical city pages does not make the underlying information more helpful.",
        ],
      },
      {
        heading: "Keep your Google business identity accurate",
        paragraphs: [
          "If you have a Google Business Profile, keep the business name and contact information consistent with the website. Link to the correct existing profile rather than creating a duplicate. Use only verified location, hours and service information. Do not claim a Kampala or Entebbe office unless that is genuinely your business location.",
        ],
      },
      {
        heading: "Help crawlers understand the public pages",
        paragraphs: [
          "A sitemap lists discoverable pages; canonical URLs indicate the preferred address; page descriptions explain the content. Important text should be available without completing an interactive calculator. These are technical foundations, not guarantees that every page will be indexed or rank for a particular phrase.",
        ],
      },
      {
        heading: "Use Search Console for evidence",
        paragraphs: [
          "Google Search Console can report indexing information and search performance for a verified property. The www and non-www forms of a site are different URL-prefix properties. Check the property that covers your chosen canonical address. A successful browser visit does not prove that Google has indexed the page, and a connected account alone does not prove that every address is verified.",
        ],
      },
      {
        heading: "Measure the enquiries that matter",
        paragraphs: [
          "Look beyond visits to the steps customers take: starting a quotation, choosing a package, completing it, opening WhatsApp or submitting an enquiry. Analytics must be configured with real identifiers and appropriate privacy choices. A click is not the same as a completed sale. Use genuine customer questions to improve the pages over time rather than promising immediate rankings.",
        ],
        checklist: [
          "Accurate service pages and contact information.",
          "The correct existing Google profile link.",
          "Canonical domain, sitemap and public content.",
          "A verified Search Console property.",
          "Meaningful conversion measurements with appropriate consent.",
        ],
      },
    ],
  },
  {
    slug: "small-business-website-mistakes",
    title: "Website design mistakes small businesses should avoid",
    category: "Better decisions",
    description:
      "Avoid unclear offers, invented evidence, unsuitable scope, confusing renewals and untested enquiry journeys when commissioning a business website.",
    sections: [
      {
        heading: "Making appearance the only goal",
        paragraphs: [
          "A distinctive design matters, but a customer still needs to understand the offer and take a useful action. A page can look impressive and fail commercially if services are vague or the contact path is hidden. Choose one primary customer task and make sure the design supports it rather than adding complexity for its own sake.",
        ],
      },
      {
        heading: "Buying a scope you cannot maintain",
        paragraphs: [
          "Do not request a large catalogue, blog or complicated workflow without deciding who will keep it accurate. A rarely changing presence may be enough at first. Conversely, if your business depends on frequent updates, explain the editing workflow instead of assuming a static page will meet that need. Agree custom features explicitly.",
        ],
      },
      {
        heading: "Using claims instead of evidence",
        paragraphs: [
          "Invented reviews, fictional customer projects and unsupported ranking claims create the wrong expectations. Use real material with permission and label concepts. Publish an office location or business hours only when confirmed. It is better to explain a genuine service clearly than to claim you are the best or cheapest without evidence.",
        ],
      },
      {
        heading: "Mixing initial and recurring costs",
        paragraphs: [
          "Ask for the package, one-time domain addition, annual renewal and extra inbox charges to be shown separately. For NyotaOne website packages, included accounts count toward the email rate threshold, but only additional inboxes are charged. BESPOKE is individually assessed. Treating every number as one initial bill makes comparison and budgeting harder.",
        ],
      },
      {
        heading: "Launching without testing the enquiry journey",
        paragraphs: [
          "Click every important contact action, carry a quotation into the enquiry and test the form’s validation and success state. Confirm where enquiries are delivered and who responds. Check phones as well as desktop screens. A visible form is not evidence of reliable notification delivery, and an email link does not prove that the recipient received a message.",
        ],
        checklist: [
          "The offer and next step are clear.",
          "Content maintenance has an owner.",
          "Evidence and location details are genuine.",
          "Initial and yearly costs are separate.",
          "Contact options are tested and monitored.",
        ],
      },
    ],
  },
];
