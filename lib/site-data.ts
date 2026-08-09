// Central place for every verified fact about LTBL so it only has to be
// corrected once if the client updates it.

export const ORG = {
  name: "Let There Be Light",
  shortName: "LTBL",
  cofounder: "Asanda Makanda",
  phone: "+27 81 410 2896",
  phoneHref: "tel:+27814102896",
  infoEmail: "info@ltbl.org.za",
  address: "138 Gordon Road, Durban, KZN 4000",
  facebook: "https://www.facebook.com/share/1849kM9g2W/",
  bankName: "Nedbank",
  bankAccountName: "Let There Be Light",
  bankAccountNumber: "121 525 2072",
  bankBranch: "Sandown",
  tagline:
    "Transitioning township, rural, and urban communities from consumers to owners of the economy — through focused local investment, land reclamation, and economic development.",
  logo: "/images/logo/logo.png",
  commonismLogo: "/images/logo/commonism-economy-logo.png",
  founderCard: "/images/team/founder-business-card.png",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programmes", href: "/#programmes" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const MAP = {
  embedSrc: `https://www.google.com/maps?q=${encodeURIComponent(
    ORG.address
  )}&output=embed`,
  directionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    ORG.address
  )}`,
};

export type ImageSlot = { seed: string; alt: string; src?: string };

export function resolveImage(slot: ImageSlot, width = 1200, height = 900) {
  return slot.src ?? placeholderImage(slot.seed, width, height);
}

export function placeholderImage(seed: string, width = 1200, height = 900) {
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}

export const IMAGES = {
  heroHome: {
    seed: "ltbl-hero-city",
    alt: "City street bathed in golden sunset light",
    src: "/images/gallery/city-sunset-1.jpg",
  },
  heroAbout: {
    seed: "ltbl-about-hero",
    alt: "Wide city skyline at sunset",
    src: "/images/gallery/city-sunset-2.jpg",
  },
  aboutTeaser: {
    seed: "ltbl-about-hands",
    alt: "Community members hoeing rows in a cooperative vegetable field",
    src: "/images/gallery/women-hoeing-field.jpg",
  },
  workflow: {
    seed: "ltbl-workflow",
    alt: "Community members attending an LTBL training workshop",
    src: "/images/gallery/training-workshop-2.jpg",
  },
  testimonialsBg: {
    seed: "ltbl-testimonial-bg",
    alt: "",
    src: "/images/gallery/calf-grazing-land.jpg",
  },
  programmes: {
    vukaRetail: {
      seed: "ltbl-prog-retail",
      alt: "Vuka Retail stallholders selling beadwork, fabric, and produce at a market",
      src: "/images/gallery/vuka-retail-market-stall.jpg",
    },
    landReform: {
      seed: "ltbl-prog-land",
      alt: "Cattle grazing beside a community maize field",
      src: "/images/gallery/cattle-grazing-maize-field.jpg",
    },
    communityEmpowerment: {
      seed: "ltbl-prog-empowerment",
      alt: "Community members at an LTBL planning meeting",
      src: "/images/gallery/community-planning-meeting.jpg",
    },
    localBusiness: {
      seed: "ltbl-prog-business",
      alt: "LTBL team and community members together after a site visit",
      src: "/images/gallery/team-community-group.jpg",
    },
    training: {
      seed: "ltbl-prog-training",
      alt: "Community members attending an LTBL training session",
      src: "/images/gallery/training-workshop-1.jpg",
    },
    sustainable: {
      seed: "ltbl-prog-sustainable",
      alt: "A community potato harvest spread out to dry",
      src: "/images/gallery/potato-harvest.jpg",
    },
  },
  testimonialAvatars: [
    { seed: "ltbl-avatar-1", alt: "", src: "/images/team/portrait-1.jpg" },
    { seed: "ltbl-avatar-2", alt: "", src: "/images/team/portrait-2.jpg" },
    { seed: "ltbl-avatar-3", alt: "", src: "/images/team/portrait-3.jpg" },
  ],
} satisfies Record<string, ImageSlot | Record<string, ImageSlot> | ImageSlot[]>;

export const HERO_CAROUSEL: ImageSlot[] = [IMAGES.heroHome, IMAGES.heroAbout];

export const GALLERY_IMAGES: ImageSlot[] = [
  {
    seed: "ltbl-city-2",
    alt: "Cattle being herded across a road through a South African township",
    src: "/images/gallery/cattle-herd-township.jpg",
  },
  {
    seed: "ltbl-farm-2",
    alt: "Community members hoeing rows in a cooperative vegetable field",
    src: "/images/gallery/women-hoeing-field.jpg",
  },
  {
    seed: "ltbl-farm-1",
    alt: "Cattle grazing beside a community maize field",
    src: "/images/gallery/cattle-grazing-maize-field.jpg",
  },
  {
    seed: "ltbl-produce-2",
    alt: "A community potato harvest spread out to dry",
    src: "/images/gallery/potato-harvest.jpg",
  },
  {
    seed: "ltbl-produce-1",
    alt: "Freshly harvested onions from a cooperative farm",
    src: "/images/gallery/onion-harvest.jpg",
  },
  {
    seed: "ltbl-hands-1",
    alt: "Cucumbers ripening in a community garden plot",
    src: "/images/gallery/cucumbers-growing.jpg",
  },
  {
    seed: "ltbl-people-1",
    alt: "Community members attending an LTBL training session",
    src: "/images/gallery/training-workshop-1.jpg",
  },
  {
    seed: "ltbl-people-2",
    alt: "Community members attending an LTBL training workshop",
    src: "/images/gallery/training-workshop-2.jpg",
  },
  {
    seed: "ltbl-market-1",
    alt: "A community training and poetry session in progress",
    src: "/images/gallery/community-training-session.jpg",
  },
  {
    seed: "ltbl-market-2",
    alt: "Community members at an LTBL planning meeting",
    src: "/images/gallery/community-planning-meeting.jpg",
  },
  {
    seed: "ltbl-warehouse-1",
    alt: "Community members gathered together at Hill of Blessing",
    src: "/images/gallery/community-gathering-hillofblessing.jpg",
  },
  {
    seed: "ltbl-city-1",
    alt: "Guests being welcomed at an LTBL community event",
    src: "/images/gallery/community-event-registration.jpg",
  },
  {
    seed: "ltbl-prog-business-gallery",
    alt: "LTBL team and community members together after a site visit",
    src: "/images/gallery/team-community-group.jpg",
  },
  {
    seed: "ltbl-calf",
    alt: "A calf on community grazing land, with township housing behind",
    src: "/images/gallery/calf-grazing-land.jpg",
  },
  {
    seed: "ltbl-team-1",
    alt: "LTBL community member",
    src: "/images/team/portrait-1.jpg",
  },
  {
    seed: "ltbl-team-2",
    alt: "LTBL community member",
    src: "/images/team/portrait-2.jpg",
  },
  {
    seed: "ltbl-team-3",
    alt: "LTBL community member",
    src: "/images/team/portrait-3.jpg",
  },
  {
    seed: "ltbl-tractor-field",
    alt: "A tractor ploughing a community field while a family looks on",
    src: "/images/gallery/tractor-family-field.jpg",
  },
  {
    seed: "ltbl-groundbreaking",
    alt: "Community members breaking ground on a new development site",
    src: "/images/gallery/community-groundbreaking.jpg",
  },
  {
    seed: "ltbl-gingham-skirt",
    alt: "A handmade gingham skirt laid out during production",
    src: "/images/gallery/gingham-skirt-sewing.jpg",
  },
  {
    seed: "ltbl-fabric-skirts",
    alt: "Fabric skirts in progress, cut and ready for sewing",
    src: "/images/gallery/fabric-skirts-in-progress.jpg",
  },
  {
    seed: "ltbl-market-stall",
    alt: "Vuka Retail stallholders selling beadwork, fabric, and produce at a market",
    src: "/images/gallery/vuka-retail-market-stall.jpg",
  },
];

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  avatar: ImageSlot;
};

export const TEAM: TeamMember[] = [
  {
    name: "Asanda Makanda",
    role: "Founder — Community Economic Development",
    bio: "Asanda Makanda is the founder and strategic visionary behind LTBL, bringing extensive community engagement experience dating back to 2016. Her early work focused on developing distributed energy solutions for communities without access to electricity. Over time, this evolved to include community governance, sovereignty, and the establishment of appropriate local structures that support long-term resilience. She is currently advancing the concept of a commonism economy: a human-centred, asset-backed economic model designed to support communities in moving from poverty toward self-sufficiency.",
    avatar: IMAGES.testimonialAvatars[0],
  },
  {
    name: "Masopa Moeshoeshoe",
    role: "Community Advisory",
    bio: "Masopa provides valuable insight into community needs, local dynamics, and informal norms. He acts as an important bridge between the community and LTBL's vision, helping to communicate key messages while also bringing forward critical feedback from the ground. His dedication to development, industrialisation, and the interconnection of African nations has been instrumental in building trust and strengthening community progress.",
    avatar: IMAGES.testimonialAvatars[1],
  },
  {
    name: "Lorraine Jansen",
    role: "Community Mentorship",
    bio: "Since 2020, Lorraine has worked closely with community members to build meaningful relationships and strengthen household-based enterprises. Her work focuses on connecting experienced household business owners with emerging entrepreneurs to encourage mentorship, collaboration, and sustainable growth. Her commitment to community empowerment plays a vital role in reducing isolation among small businesses and supporting the transfer of practical skills.",
    avatar: IMAGES.testimonialAvatars[2],
  },
];

export type FaqItem = { q: string; a: string };
export type FaqCategory = { category: string; items: FaqItem[] };

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    category: "About & Ideology",
    items: [
      {
        q: "What is Let There Be Light, and what do you do?",
        a: "We are a non-profit public benefit organisation focused on community economic development in South Africa.",
      },
      {
        q: "What is Commonism Economy?",
        a: "It is an economic model where resources, land, and profits are shared equally to ensure that no single community member is left without.",
      },
      {
        q: "How does Commonism work in agricultural projects?",
        a: "Community land is farmed collectively, and food produced is used to directly feed the community, while surplus crops are sold to fund local development. The goal is to uplift community members first.",
      },
      {
        q: "How does Commonism work in your retail projects?",
        a: "Our retail stores are community owned, meaning profits are reinvested into the community and used to support local families rather than enriching individual owners.",
      },
      {
        q: "How is Let There Be Light funded?",
        a: "Let There Be Light is funded by individuals, small businesses, and existing government programmes that align with our goals.",
      },
    ],
  },
  {
    category: "Land Use & PLAS Applications",
    items: [
      {
        q: "What is PLAS, and how do you help communities reclaim land?",
        a: "The Pro-active Land Acquisition Strategy (PLAS) is a government programme where the state buys agricultural land for redistribution. We assist local communities through legal, training, and commercial means to meet the government requirements so they succeed in bidding to acquire and manage the land.",
      },
      {
        q: "Who qualifies for your land / PLAS application support?",
        a: "We work with previously disadvantaged communities, and legal entities such as cooperatives and Communal Property Associations (CPAs) looking to acquire, manage, or operationalise agricultural land.",
      },
      {
        q: "Does our community have to pay for your assistance with land claims?",
        a: `Yes. Enquire about the process via email at ${ORG.infoEmail}, providing background on your community's situation, the number of people involved, and your location, or complete the application form.`,
      },
      {
        q: "How long does it usually take to get land through the PLAS programme?",
        a: "The process depends on what stage your community or organisation is at in their agricultural activities. We anticipate it can take a year or longer.",
      },
    ],
  },
  {
    category: "Vuka Retail Programme",
    items: [
      {
        q: "What is the Vuka Retail Programme?",
        a: "It is our flagship initiative designed to help community members establish, manage, and own successful retail stores.",
      },
      {
        q: "How can I apply to own a retail store through Vuka Retail?",
        a: `Get in touch through the office at ${ORG.infoEmail}, or complete the Vuka Retail application form.`,
      },
      {
        q: "Does Vuka Retail support online stores?",
        a: "Yes — the programme helps locals establish both traditional brick-and-mortar shops and modern e-commerce platforms.",
      },
      {
        q: "Do I need retail experience or capital to join Vuka Retail?",
        a: "No prior experience is required, but you do need to be able to contribute towards building your business. Get in touch to learn how to build your retail business.",
      },
    ],
  },
  {
    category: "Youth Training & Incubation",
    items: [
      {
        q: "What does the youth retail incubation programme offer?",
        a: "Bulk buying, warehousing, 50% discounted stock cost, mentorship, and retail space.",
      },
      {
        q: "Who is eligible for the wholesale and retail sector incubation?",
        a: "W&RSETA learnership candidates, and TVET or accredited private academy graduates who require practical Work-Integrated Learning (WIL) hours to complete their qualifications.",
      },
    ],
  },
  {
    category: "Get Involved",
    items: [
      {
        q: "How can individuals or communities partner with you?",
        a: "Partner with us through donations, or by getting your own community to participate in our initiatives.",
      },
      {
        q: "Can I volunteer or donate to Let There Be Light?",
        a: `You can donate directly via ${ORG.bankName}, account name "${ORG.bankAccountName}", account no. ${ORG.bankAccountNumber}, branch ${ORG.bankBranch}. To volunteer on any of our programmes, please email us.`,
      },
    ],
  },
];
