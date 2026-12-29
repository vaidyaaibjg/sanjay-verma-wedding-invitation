export interface CelebrationRitual {
  time: string;
  title: string;
  venueShort: string;
  note?: string;
}

export interface VenueLocation {
  dayTag: string;
  eventsTitle: string;
  timings: string[];
  venueName: string;
  subVenue?: string;
  addressLines: string[];
  description: string;
  mapsUrl: string;
  mapsEmbedQuery: string;
  artSrc: string;
  artAlt: string;
}

export interface CelebrationDay {
  dayLabel: string;
  day: number;
  month: string;
  year: number;
  weekday: string;
  title: string;
  rituals: CelebrationRitual[];
}

export const wedding = {
  invocation: "|| Om Ganeshay Namah ||",
  heading: "The Wedding of",
  headerLocation: "Pune, Maharashtra",
  headerDate: "29 January 2027",
  shortDates: "29 · 01 · 2027",
  dates: "29th January 2027",
  monthYear: "January 2027",
  city: "Pune, Maharashtra",
  countdownTarget: "2027-01-29T18:00:00+05:30",
  lastEventEnd: "2027-01-30T00:30:00+05:30",
  welcomeHeading: "We are so excited to celebrate with you!",
  invitationLead:
    "With immense joy and love, Mr. Anil Verma & Mrs. Mona Verma cordially invite you to join in celebrating the auspicious wedding of their beloved son",
  invitationSecond:
    "An evening of music, colour, blessings, and joyous warmth awaits in Pune as two families come together to celebrate Sanjay & Krisha. We cannot wait to create cherished memories with every one of you.",
  invitationShort:
    "Mr. Anil Verma & Mrs. Mona Verma cordially invite you to celebrate the auspicious wedding of Sanjay & Krisha on 29th January 2027 in Pune.",
  flatlayQuote: "Two souls, one forever. Join us as we celebrate with all we love.",
  groom: {
    first: "Sanjay",
    full: "Sanjay Verma",
    relation: "Son of",
    parents: "Mr. Anil Verma & Mrs. Mona Verma",
  },
  bride: {
    first: "Krisha",
    full: "Krisha Chauhan",
    relation: "Daughter of",
    parents: "Mrs. Beena & Mr. Vinit Chauhan",
  },
  calendar: {
    year: 2027,
    monthIndex: 0, // January (0-indexed)
    highlight: [29],
  },
  photos: {
    polaroidTop: {
      src: "/photos/couple-balustrade.webp",
      alt: "Sanjay and Krisha standing together beside a sunlit stone estate balustrade",
    },
    polaroidBottom: {
      src: "/photos/couple-festive.webp",
      alt: "Sanjay and Krisha smiling warmly in embroidered festive Indian attire",
    },
    photostrip: [
      {
        src: "/photos/couple-festive.webp",
        alt: "Sanjay and Krisha dressed for celebration",
      },
      {
        src: "/photos/couple-sunglasses.webp",
        alt: "Sanjay and Krisha sharing a candid sunny smile",
      },
      {
        src: "/photos/couple-balustrade.webp",
        alt: "Sanjay and Krisha in an estate garden portrait",
      },
      {
        src: "/photos/couple-glance.webp",
        alt: "Sanjay and Krisha in a joyful embrace",
      },
    ],
    triptych: [
      {
        src: "/photos/couple-glance.webp",
        alt: "Sanjay and Krisha sharing an intimate laugh",
      },
      {
        src: "/photos/couple-fairylights.webp",
        alt: "Sanjay tenderly kissing Krisha's cheek under warm draped lights",
      },
      {
        src: "/photos/couple-sunglasses.webp",
        alt: "Candid portrait of Sanjay and Krisha in monochrome film",
      },
    ],
  },
  venue: {
    dayTag: "Friday, 29 Jan · 6:00 PM Onwards",
    eventsTitle: "Sera Bandhi · Baraat · Varmala and Reception",
    timings: [
      "6:00 PM · Sera Bandhi",
      "6:30 PM · Baraat",
      "8:00 PM onwards · Varmala and Reception",
    ],
    venueName: "Hyatt Ista, Pune",
    subVenue: "Kalyani Nagar, Pune",
    addressLines: [
      "Ista Ballroom · Adjacent to Aga Khan Palace,",
      "Kalyani Nagar, Pune 411 006,",
      "Maharashtra",
    ],
    description:
      "Adjacent to the tranquil Aga Khan Palace grounds, hosting the sacred wedding rituals, Baraat procession, and celebratory dinner.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Hyatt+Pune+Kalyani+Nagar+Pune",
    mapsEmbedQuery: "Hyatt Pune Kalyani Nagar Pune",
    artSrc: "/art/venue-hyatt.webp",
    artAlt: "Monochrome editorial photograph of grand sandstone hotel arches and reflecting pool",
  } satisfies VenueLocation,
  details: [
    {
      key: "rituals",
      title: "Sera Bandhi & Baraat",
      text: "The evening begins with Sera Bandhi at 6:00 PM, followed by a joyous Baraat at 6:30 PM — both at Hyatt Ista, Pune.",
    },
    {
      key: "attire",
      title: "What to Wear",
      text: "Traditional Indian Heritage for the Wedding.",
      swatches: ["#d8dfd1", "#c9b5bb", "#e8d7b2", "#7e8068", "#5b5154"],
    },
    {
      key: "evenings",
      title: "Varmala & Reception",
      text: "Varmala and Reception from 8:00 PM onwards in the Ista Ballroom at Hyatt Ista, Pune.",
    },
    {
      key: "parking",
      title: "Valet & Travel",
      text: "Hyatt Ista, Pune is in Kalyani Nagar, adjacent to Aga Khan Palace, and offers complimentary valet parking.",
    },
    {
      key: "hospitality",
      title: "Feast & Warmth",
      text: "The celebratory wedding dinner follows Varmala and Reception at Hyatt Ista, Pune.",
    },
  ],
  days: [
    {
      dayLabel: "Friday",
      day: 29,
      month: "January",
      year: 2027,
      weekday: "Friday",
      title: "The Auspicious Wedding",
      rituals: [
        {
          time: "6:00 PM Onwards",
          title: "Sera Bandhi",
          venueShort: "Hyatt Ista, Pune · Kalyani Nagar",
        },
        {
          time: "6:30 PM Onwards",
          title: "Baraat",
          venueShort: "Hyatt Ista, Pune · Kalyani Nagar",
        },
        {
          time: "8:00 PM Onwards",
          title: "Varmala and Reception",
          venueShort: "Hyatt Ista, Pune · Celebratory Wedding Dinner",
        },
      ],
    },
  ] satisfies CelebrationDay[],
  blessingsNote: {
    kicker: "With Gratitude & Warmth",
    paragraphs: [
      "As we begin this cherished new chapter, our hearts are full knowing we will gather surrounded by our dearest family and friends. Your presence, laughter, and timeless blessings mean more to us than anything else in the world.",
      "With warm regards, love, and heartfelt blessings from Nanka's & Dadka's — we look forward to welcoming you in Pune.",
    ],
    families: "Nanka's & Dadka's · Verma & Chauhan Parivar",
    signature: "Sanjay & Krisha",
  },
};
