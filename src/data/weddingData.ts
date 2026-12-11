export interface WeddingEvent {
  id: string;
  name: string;
  subtitle: string;
  date: string;
  day: string;
  time: string;
  description: string;
  icon: 'nikkah' | 'valima';
}

export interface FamilyMember {
  relation: string;
  name: string;
  isLate?: boolean;
}

export interface FamilyContact {
  label: string;
  phone: string;
  telHref: string;
  whatsappHref: string;
}

export interface FamilyContactGroup {
  id: string;
  familyName: string;
  contacts: FamilyContact[];
}

export const weddingData = {
  monogram: 'N & I',
  bismillahArabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  bismillahEnglish: 'In the name of Allah, the Most Gracious, the Most Merciful',

  bride: {
    name: 'Naziya Banu A',
    shortName: 'Naziya Banu',
    familyTitle: "Bride's Family",
    members: [
      { relation: 'Father', name: 'Abdhul Subhan S' },
      { relation: 'Mother', name: 'Yasmeen A' },
      { relation: 'Brother', name: 'Bilal A' },
    ] as FamilyMember[],
  },

  groom: {
    name: 'Irfan Khan I',
    shortName: 'Irfan Khan',
    familyTitle: "Groom's Family",
    members: [
      { relation: 'Father', name: 'Late Imran Khan A', isLate: true },
      { relation: 'Mother', name: 'Hasina Banu I' },
      { relation: 'Sister', name: 'Fouziya Banu I' },
    ] as FamilyMember[],
  },

  // Configurable wedding target date/time (IST: UTC+05:30).
  // JavaScript Date automatically converts this instant to the visitor's local time.
  targetDateIso: '2027-01-14T11:30:00+05:30',
  displayDate: '14 January 2027',
  displayDay: 'Thursday',

  invitationMessage: {
    opening:
      'With the boundless blessings of Almighty Allah and the love and prayers of our families, we cordially invite you to grace the auspicious occasion of the wedding of our beloved children.',
    closing:
      'Your gracious presence, heartfelt prayers, and warm blessings will make this joyous celebration truly memorable.',
  },

  events: [
    {
      id: 'nikkah',
      name: 'Nikkah',
      subtitle: 'Solemnization of Marriage',
      date: '14 January 2027',
      day: 'Thursday',
      time: '11:30 AM – 12:30 PM',
      description:
        'Join us as Naziya Banu A and Irfan Khan I unite in the sacred bond of Nikkah with the blessings of Almighty Allah.',
      icon: 'nikkah',
    },
    {
      id: 'valima',
      name: 'Valima',
      subtitle: 'Wedding Feast & Celebration',
      date: '14 January 2027',
      day: 'Thursday',
      time: '1:00 PM – 3:00 PM',
      description:
        'Following the Nikkah, we warmly welcome you to share in a joyous Valima banquet celebrating the newlyweds.',
      icon: 'valima',
    },
  ] as WeddingEvent[],

  venue: {
    name: 'Sri Selvavinayagar Mahal',
    location: 'Shenbakkam, Vellore, Tamil Nadu',
    mapsUrl: 'https://maps.app.goo.gl/vvbqJCEbLZtG4K7T6',
  },

  contactGroups: [
    {
      id: 'groom-contacts',
      familyName: "Groom's Family",
      contacts: [
        {
          label: 'Contact Person 1',
          phone: '9994615786',
          telHref: 'tel:+919994615786',
          whatsappHref: 'https://wa.me/919994615786',
        },
        {
          label: 'Contact Person 2',
          phone: '9677401372',
          telHref: 'tel:+919677401372',
          whatsappHref: 'https://wa.me/919677401372',
        },
      ],
    },
    {
      id: 'bride-contacts',
      familyName: "Bride's Family",
      contacts: [
        {
          label: 'Contact Person 1',
          phone: '6381274620',
          telHref: 'tel:+916381274620',
          whatsappHref: 'https://wa.me/916381274620',
        },
        {
          label: 'Contact Person 2',
          phone: '6374046620',
          telHref: 'tel:+916374046620',
          whatsappHref: 'https://wa.me/916374046620',
        },
      ],
    },
  ] as FamilyContactGroup[],

  duaLantern: {
    title: 'Send Your Duas & Blessings',
    intro:
      'A beautiful beginning deserves beautiful duas. Leave your heartfelt wishes and release a lantern carrying your blessings for Naziya & Irfan.',
    buttonLabel: 'Release My Dua Lantern',
    replayLabel: 'Release Another Lantern',
    defaultWish: 'Heartfelt duas & barakah for Naziya & Irfan',
    closingMessage:
      'May Allah bless Naziya & Irfan with endless love, happiness, understanding and barakah in their journey together. Ameen!',
  },

  closing: {
    duaArabic: 'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    duaEnglish:
      'May Allah bless you both, shower His blessings upon you, and unite you together in goodness.',
    thankYou:
      'We sincerely thank you for your love, duas, and gracious presence as Naziya Banu A & Irfan Khan I begin this blessed new chapter together.',
    hostedBy: 'With Warm Regards & Best Compliments From',
    familiesLine: 'The Families of Abdhul Subhan S & Late Imran Khan A',
  },
};
