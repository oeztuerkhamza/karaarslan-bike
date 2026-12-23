import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  Injectable,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';

export type Language = 'de' | 'en' | 'fr' | 'tr' | 'nl';

export const SUPPORTED_LANGUAGES: Language[] = ['de', 'en', 'fr', 'tr', 'nl'];

/** Languages that have full long-form content (blog, city pages). Others fall back to English. */
export const CONTENT_LANGUAGES: Language[] = ['de', 'en', 'fr', 'tr'];

export interface Translations {
  // Meta / SEO
  metaTitle: string;
  metaDescription: string;

  // Nav
  home: string;
  showroom: string;
  accessories: string;
  about: string;
  contact: string;

  // Hero
  heroH1: string;
  heroSub: string;
  ctaPrimary: string;
  ctaSecondary: string;

  // Value Proposition
  valueLabel: string;
  valueTitle: string;
  value1Title: string;
  value1Desc: string;
  value2Title: string;
  value2Desc: string;
  value3Title: string;
  value3Desc: string;
  value4Title: string;
  value4Desc: string;

  // Showroom Preview
  showroomLabel: string;
  showroomTitle: string;
  showroomSub: string;
  viewAll: string;
  viewDetails: string;
  newBikes: string;
  usedBikes: string;
  allBikes: string;

  // Home Bike Sections
  newBikesLabel: string;
  newBikesTitle: string;
  newBikesSub: string;
  browseNewBikes: string;
  usedBikesLabel: string;
  usedBikesTitle: string;
  usedBikesSub: string;
  browseUsedBikes: string;

  // Showroom Page
  allCategories: string;
  noBikesFound: string;
  searchPlaceholder: string;
  priceOnRequest: string;
  viewOnKleinanzeigen: string;
  lastUpdated: string;
  bikesAvailable: string;

  // Service Carousel
  svcRepairBadge: string;
  svcRepairTitle: string;
  svcRepairSub: string;
  svcRepairItem1: string;
  svcRepairItem2: string;
  svcRepairItem3: string;
  svcRepairItem4: string;
  svcRepairCta: string;
  svcRepairWaCta: string;
  svcAngeboteBadge: string;
  svcAngeboteTitle: string;
  svcAngeboteSub: string;
  svcAngeboteCta: string;

  filterByCategory: string;
  sortBy: string;
  sortNewest: string;
  sortPriceLow: string;
  sortPriceHigh: string;
  sortAZ: string;
  priceRange: string;
  allPrices: string;
  under500: string;
  range500to1000: string;
  over1000: string;
  filters: string;
  clearFilters: string;
  showFilters: string;
  hideFilters: string;

  // Detail
  description: string;
  price: string;
  category: string;
  location: string;
  photos: string;
  backToShowroom: string;

  // Trust
  trustLabel: string;
  trustTitle: string;
  trustSub: string;
  trust1: string;
  trust2: string;
  trust3: string;
  trust4: string;

  // Brand Story
  storyLabel: string;
  storyTitle: string;
  storyText: string;
  storyValue1Title: string;
  storyValue1Desc: string;
  storyValue2Title: string;
  storyValue2Desc: string;
  storyValue3Title: string;
  storyValue3Desc: string;

  // Shop Gallery
  galleryLabel: string;
  galleryTitle: string;
  gallerySub: string;

  // Bike Check Service
  bikeCheckLabel: string;
  bikeCheckTitle: string;
  bikeCheckSub: string;
  bikeCheckFreeTitle: string;
  bikeCheckBrakeCheck: string;
  bikeCheckGearTest: string;
  bikeCheckTireChain: string;
  bikeCheckLightCheck: string;
  bikeCheckReflectorCheck: string;
  bikeCheckBellCheck: string;
  bikeCheckSafetyCheck: string;
  bikeCheckRepairTitle: string;
  bikeCheckBrakeAdjust: string;
  bikeCheckChainCassette: string;
  bikeCheckGearAdjust: string;
  bikeCheckTireService: string;
  bikeCheckCableReplace: string;
  bikeCheckBottomBracket: string;
  bikeCheckSpokeRepair: string;
  bikeCheckLightInstall: string;
  bikeCheckPedalReplace: string;
  bikeCheckNote: string;
  bikeCheckExclusion: string;
  bikeCheckNoLiability: string;
  bikeCheckFairPrices: string;

  // CTA
  ctaSectionTitle: string;
  ctaSectionSub: string;
  ctaSectionButton: string;
  heroEyebrow: string;
  catLabel: string;
  catTitle: string;
  catSub: string;
  catCta: string;
  ctaWhatsapp: string;
  ctaRoute: string;

  // About
  aboutLabel: string;
  aboutTitle: string;
  aboutText: string;
  aboutMission: string;
  openingHours: string;
  findUs: string;

  // Contact
  contactLabel: string;
  contactTitle: string;
  contactSub: string;
  phone: string;
  email: string;
  address: string;
  visitUs: string;

  // Footer
  footerTagline: string;
  quickLinks: string;
  legalNotice: string;
  privacy: string;
  warrantyTerms: string;
  terms: string;
  allRights: string;

  // Warranty Page
  warrantyPageLabel: string;
  warrantyPageTitle: string;
  warrantyNewTitle: string;
  warrantyNewText: string;
  warrantyUsedTitle: string;
  warrantyUsedText: string;
  warrantyRepairNote: string;
  warrantyExcludedTitle: string;
  warrantyExcludedItems: string;
  warrantyReturnTitle: string;
  warrantyReturnText: string;

  // General
  loading: string;
  error: string;
  noResults: string;
  categories: string;
  ourShowroom: string;
  conditionNew: string;
  conditionUsed: string;
  conditionLikeNew: string;
  contactEmailHint: string;
  contactKaHint: string;

  // Testimonials
  testimonialsLabel: string;
  testimonialsTitle: string;
  testimonialsSub: string;

  // Repair Showcases
  repairLabel: string;
  repairTitle: string;
  repairSub: string;

  // FAQ
  faqLabel: string;
  faqTitle: string;
  faqSub: string;
  faq1Q: string;
  faq1A: string;
  faq2Q: string;
  faq2A: string;
  faq3Q: string;
  faq3A: string;
  faq4Q: string;
  faq4A: string;
  faq5Q: string;
  faq5A: string;

  // WhatsApp Contact
  whatsappTitle: string;
  whatsappPlaceholder: string;
  whatsappSend: string;
  whatsappInterested: string;
  whatsappQuestion: string;

  // Ankauf
  ankaufTitle: string;
  ankaufDesc: string;
  ankaufCta: string;
  ankaufHint: string;
  reviewTitle: string;
  reviewDesc: string;
  reviewCta: string;
  reviewCountLabel: string;
  ankaufMessage: string;

  // About page extended
  aboutBadge: string;
  aboutHeadline: string;
  aboutHeadlineAccent: string;
  aboutIntroText: string;
  aboutFeatureInvoice: string;
  aboutFeatureTrust: string;
  aboutQuote: string;
  aboutQuoteAuthor: string;
  aboutMetaTitle: string;
  aboutMetaDescription: string;

  // Brands
  brandsLabel: string;
  brandsTitle: string;
  brandsIntro: string;
  brandsNewTitle: string;
  brandVictoriaDesc: string;
  brandConwayDesc: string;
  brandBikestarDesc: string;
  brandPyroDesc: string;
  brandXtractDesc: string;
  brandsUsedTitle: string;
  brandsUsedDesc: string;
  brandsAndMore: string;
  brandsDisclaimerLabel: string;
  brandsDisclaimer: string;

  // Days (full)
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
  sunday: string;
  closed: string;
  restDay: string;
  openGoogleMaps: string;

  // Holiday closure (Betriebsurlaub)
  holidayLabel: string;
  holidayClosedNow: string;
  holidayClosedSoon: string;
  holidayClosedRange: string;
  holidayReopen: string;
  holidayContactHint: string;
  newYearGreeting: string;

  // Days (short) for contact
  monShort: string;
  tueShort: string;
  wedShort: string;
  thuShort: string;
  friShort: string;
  satShort: string;
  sunShort: string;

  // Contact extended
  contactWhatsappHint: string;
  contactMetaTitle: string;
  contactMetaDescription: string;

  // Home trust badges
  trustBadgeSince: string;
  trustBadgeCustomers: string;
  ariaStarsRating: string;

  // Showroom filters
  filterCondition: string;
  filterCategory: string;
  filterTireSize: string;
  filterGears: string;
  gearsUnit: string;
  filterFrameSize: string;
  showroomMetaTitle: string;
  showroomMetaDescription: string;

  // Showroom detail
  detailMetaDescSuffix: string;
  bikeFallbackCategory: string;

  // Footer
  legalLabel: string;
  languageLabel: string;

  // Bike card
  bikeAltSuffix: string;

  // Category translations
  catDamen: string;
  catHerren: string;
  catKinder: string;
  catZubehoer: string;
  catEBike: string;
  catTrekking: string;
  catMountain: string;
  catCity: string;
  catRennrad: string;
  catSonstige: string;

  // Accessories page
  accessoriesMetaTitle: string;
  accessoriesMetaDescription: string;
  accessoriesTitle: string;
  accessoriesSub: string;
  accessoriesNoItems: string;
  accessoriesAllCategories: string;
  accessoriesViewDetails: string;
  accessoriesBrand: string;
  accessoriesPriceOnRequest: string;

  // Neue Fahrräder page
  neueFahrraeder: string;
  neueFahrraederMetaTitle: string;
  neueFahrraederMetaDescription: string;
  neueFahrraederTitle: string;
  neueFahrraederSub: string;
  neueFahrraederBrand: string;
  neueFahrraederModel: string;
  neueFahrraederColor: string;
  neueFahrraederFrameSize: string;
  neueFahrraederWheelSize: string;
  neueFahrraederGears: string;
  neueFahrraederCondition: string;
  neueFahrraederWarranty: string;
  neueFahrraederBackToList: string;
  neueFahrraederNoItems: string;
  neueFahrraederContactUs: string;
  neueFahrraederInterested: string;

  // Ratgeber / Blog
  ratgeberNav: string;
  ratgeberLabel: string;
  ratgeberTitle: string;
  ratgeberSub: string;
  ratgeberMetaTitle: string;
  ratgeberMetaDescription: string;
  ratgeberReadMore: string;
  ratgeberReadTime: string;
  ratgeberTip: string;
  ratgeberTldr: string;
  ratgeberRelated: string;
  ratgeberBackToList: string;
  faqMetaTitle: string;
  faqMetaDescription: string;
  garantieMetaTitle: string;
  garantieMetaDescription: string;
  impressumMetaTitle: string;
  impressumMetaDescription: string;
  datenschutzMetaTitle: string;
  datenschutzMetaDescription: string;
  faqCtaText: string;
  faqCtaButton: string;
  faqQ1: string;
  faqA1: string;
  faqQ2: string;
  faqA2: string;
  faqQ3: string;
  faqA3: string;
  faqQ4: string;
  faqA4: string;
  faqQ5: string;
  faqA5: string;
  faqQ6: string;
  faqA6: string;
  faqQ7: string;
  faqA7: string;
  faqQ8: string;
  faqA8: string;
  faqQ9: string;
  faqA9: string;
  faqQ10: string;
  faqA10: string;

  // City landing pages
  cityWarrantyIncl: string;
  cityMin: string;
  cityDirectionsFrom: string;
  cityOpenMap: string;
  cityViewShowroom: string;
  footerLocations: string;

  // Showroom detail — internal linking
  relatedBikes: string;
  blogCta1: string;
  blogCta2: string;
  blogCta3: string;
  navUsedBikes: string;
  lifeLabel: string;
  lifeTitle: string;
  lifeSub: string;
  navSizeGuide: string;
  navKidsAge: string;
  guideLinksLabel: string;
  navXmasGift: string;
  xmasTeaserLabel: string;
  xmasTeaserTitle: string;
  xmasTeaserText: string;
  xmasTeaserCta: string;
}

const TRANSLATIONS: Record<Language, Translations> = {
  de: {
    metaTitle: 'Fahrradladen Lünen — Fahrrad kaufen | Karaarslan Bike',
    metaDescription:
      'Ihr Fahrradladen in Lünen-Alstedde ✓ Neue & gebrauchte Räder kaufen ✓ E-Bike, City, Trekking, Kinderfahrrad ✓ 3 Monate Garantie. Kein Termin — Alstedder Straße 5!',

    home: 'Start',
    showroom: 'Showroom',
    accessories: 'Zubehör',
    about: 'Über uns',
    contact: 'Kontakt',

    heroH1: 'Fahrräder in Lünen — neu & gebraucht.',
    heroSub:
      'Über 100 geprüfte Fahrräder ✓ E-Bike, City & Trekking ✓ 3 Monate Garantie ✓ Sofort fahrbereit — Alstedder Straße 5, Lünen.',
    ctaPrimary: 'Neue Fahrräder entdecken',
    ctaSecondary: 'Showroom ansehen',

    valueLabel: 'WARUM WIR',
    valueTitle: 'Mehr als nur ein Fahrradladen.',
    value1Title: 'Geprüfte Qualität',
    value1Desc:
      'Jedes Gebrauchtrad durchläuft einen mehrstufigen Inspektions- und Aufbereitungsprozess.',
    value2Title: 'Faire Preise',
    value2Desc:
      'Transparent kalkuliert. Kein Verhandeln, kein Kleingedrucktes.',
    value3Title: 'Persönliche Beratung',
    value3Desc: 'Wir finden gemeinsam das Rad, das wirklich zu Ihnen passt.',
    value4Title: 'Nachhaltig handeln',
    value4Desc:
      'Gebrauchträder verlängern Lebenszyklen und schonen Ressourcen.',

    showroomLabel: 'SHOWROOM',
    showroomTitle: 'Aktuelle Fahrräder.',
    showroomSub: 'Entdecken Sie unser Sortiment — regelmäßig aktualisiert.',
    viewAll: 'Alle ansehen',
    viewDetails: 'Details',
    newBikes: 'Neue Räder',
    usedBikes: 'Gebrauchträder',
    allBikes: 'Alle Räder',

    newBikesLabel: 'NEU IM SORTIMENT',
    newBikesTitle: 'Neue Fahrräder entdecken.',
    newBikesSub: 'Fabrikneue Räder mit 2 Jahren Geschäftsgarantie.',
    browseNewBikes: 'Neue Räder ansehen',
    usedBikesLabel: 'GEPRÜFT & BEREIT',
    usedBikesTitle: 'Gebrauchträder entdecken.',
    usedBikesSub: 'Sorgfältig geprüft, aufbereitet und sofort fahrbereit.',
    browseUsedBikes: 'Gebrauchträder ansehen',

    allCategories: 'Alle',
    noBikesFound: 'Aktuell keine Fahrräder in dieser Kategorie.',
    searchPlaceholder: 'Suche nach Marke, Typ oder Größe...',
    priceOnRequest: 'Preis auf Anfrage',
    viewOnKleinanzeigen: 'Auf Kleinanzeigen ansehen',
    lastUpdated: 'Letzte Aktualisierung',
    bikesAvailable: 'Fahrräder verfügbar',
    filterByCategory: 'Kategorie',
    sortBy: 'Sortieren',
    sortNewest: 'Neueste zuerst',
    sortPriceLow: 'Preis aufsteigend',
    sortPriceHigh: 'Preis absteigend',
    sortAZ: 'A — Z',
    priceRange: 'Preisbereich',
    allPrices: 'Alle Preise',
    under500: 'Unter 500 €',
    range500to1000: '500 € — 1.000 €',
    over1000: 'Über 1.000 €',
    filters: 'Filter',
    clearFilters: 'Filter zurücksetzen',
    showFilters: 'Filter anzeigen',
    hideFilters: 'Filter ausblenden',

    description: 'Beschreibung',
    price: 'Preis',
    category: 'Kategorie',
    location: 'Standort',
    photos: 'Fotos',
    backToShowroom: 'Zurück zum Showroom',

    trustLabel: 'QUALITÄT',
    trustTitle: 'Qualität, der Sie vertrauen können.',
    trustSub:
      'Jedes Fahrrad bei Karaarslan Bike wird sorgfältig geprüft, bevor es in unseren Showroom kommt.',
    trust1: 'Technische Inspektion aller sicherheitsrelevanten Komponenten',
    trust2: 'Professionelle Aufbereitung und gründliche Reinigung',
    trust3: 'Faire Bewertung und transparente Preisgestaltung',
    trust4: 'Garantie: 24 Monate (Neurad) / 3 Monate (Gebrauchtrad)',

    storyLabel: 'UNSERE GESCHICHTE',
    storyTitle: 'Aus Leidenschaft für das Radfahren.',
    storyText:
      'Karaarslan Bike wurde aus der Überzeugung gegründet, dass gute Fahrräder nicht teuer sein müssen — und dass jedes Rad eine zweite Chance verdient.',
    storyValue1Title: 'Nachhaltigkeit',
    storyValue1Desc:
      'Jedes Gebrauchtrad, das wir aufbereiten, bedeutet weniger Abfall und mehr Mobilität.',
    storyValue2Title: 'Gemeinschaft',
    storyValue2Desc: 'Wir bringen Menschen aufs Rad — unabhängig vom Budget.',
    storyValue3Title: 'Handwerk',
    storyValue3Desc:
      'Mechanik trifft Leidenschaft. Jedes Rad wird mit Sorgfalt behandelt.',

    galleryLabel: 'UNSER LADEN',
    galleryTitle: 'Einblicke in unser Karaarslan Bike.',
    gallerySub:
      'Schauen Sie sich unseren Laden in Lünen an — hier warten Ihre nächsten Räder auf Sie.',

    bikeCheckLabel: 'SERVICE',
    bikeCheckTitle: 'Kostenloser Fahrrad-Check!',
    bikeCheckSub:
      'Reparatur nur nach Wunsch — faire Preise, transparente Beratung.',
    bikeCheckFreeTitle: 'Kostenloser Check',
    bikeCheckBrakeCheck: 'Bremsenprüfung',
    bikeCheckGearTest: 'Schaltungstest',
    bikeCheckTireChain: 'Reifen & Kette prüfen',
    bikeCheckLightCheck: 'Lichtanlage prüfen',
    bikeCheckReflectorCheck: 'Reflektoren & Sichtbarkeit',
    bikeCheckBellCheck: 'Klingel & Hupe prüfen',
    bikeCheckSafetyCheck: 'Allgemeine Sicherheitsprüfung',
    bikeCheckRepairTitle: 'Service auf Wunsch',
    bikeCheckBrakeAdjust: 'Bremsen einstellen',
    bikeCheckChainCassette: 'Kette & Kassette tauschen',
    bikeCheckGearAdjust: 'Schaltung justieren',
    bikeCheckTireService: 'Reifenservice',
    bikeCheckCableReplace: 'Bowdenzug wechseln',
    bikeCheckBottomBracket: 'Tretlager warten',
    bikeCheckSpokeRepair: 'Speichen reparieren & zentrieren',
    bikeCheckLightInstall: 'Licht nachrüsten',
    bikeCheckPedalReplace: 'Pedale tauschen',
    bikeCheckNote: 'Nur für normale Fahrräder',
    bikeCheckExclusion: 'Keine E-Bikes, keine Rennräder',
    bikeCheckNoLiability: 'Keine Haftung für Reparaturen',
    bikeCheckFairPrices: 'Faire Preise — Transparente Beratung.',

    ctaSectionTitle: 'Bereit für Ihr nächstes Abenteuer?',
    ctaSectionSub:
      'Besuchen Sie unseren Showroom oder stöbern Sie online durch unser aktuelles Angebot.',
    ctaSectionButton: 'Jetzt Fahrrad finden',
    heroEyebrow: 'Fahrradladen & Werkstatt in Lünen',
    catLabel: 'SORTIMENT',
    catTitle: 'Für jeden Weg das richtige Rad.',
    catSub: 'Vom Alltagsrad bis zum E-Bike — geprüft, eingestellt und sofort fahrbereit.',
    catCta: 'Im Showroom ansehen',
    ctaWhatsapp: 'Per WhatsApp schreiben',
    ctaRoute: 'Route planen',

    aboutLabel: 'ÜBER UNS',
    aboutTitle: 'Wer wir sind.',
    aboutText:
      'Wir sind ein unabhängiger Fahrradhändler in Lünen. Unser Sortiment umfasst geprüfte Gebrauchträder und ausgewählte Neuräder — für jeden Einsatzzweck und jedes Budget.',
    aboutMission:
      'Unsere Mission: Hochwertige Mobilität zugänglich machen — nachhaltig, fair und persönlich.',
    openingHours: 'Öffnungszeiten',
    findUs: 'So finden Sie uns',

    contactLabel: 'KONTAKT',
    contactTitle: 'Sprechen Sie mit uns.',
    contactSub: 'Wir beraten Sie gerne — persönlich vor Ort oder per Telefon.',
    phone: 'Telefon',
    email: 'E-Mail',
    address: 'Adresse',
    visitUs: 'Besuchen Sie uns',

    footerTagline: 'Neue & gebrauchte Fahrräder in Lünen.',
    quickLinks: 'Navigation',
    legalNotice: 'Impressum',
    privacy: 'Datenschutz',
    warrantyTerms: 'Garantiebedingungen',
    terms: 'AGB',
    allRights: 'Alle Rechte vorbehalten.',

    // Warranty Page
    warrantyPageLabel: 'RECHTLICHES',
    warrantyPageTitle: 'Garantiebedingungen',
    warrantyNewTitle: 'Neue Fahrräder',
    warrantyNewText:
      'Dieses Fahrrad ist Neuwaren und unterliegt der gesetzlichen 2-jährigen Gewährleistung. Die Rechnung wird mitgeliefert. Der Verkäufer garantiert, dass das Fahrrad bei Übergabe mängelfrei ist. Der Käufer hat das Recht, das Fahrrad innerhalb von 3 Tagen ohne Angabe von Gründen zurückzugeben, vorausgesetzt, das Fahrrad wird vollständig und unversehrt zurückgegeben.',
    warrantyUsedTitle: 'Gebrauchte Fahrräder',
    warrantyUsedText:
      '3 Monate Garantie auf: Kette, Schaltung, Schaltwerk, Dynamo, Pedale und hydraulische Bremsen.',
    warrantyRepairNote:
      'Reparaturen im Garantiefall dürfen ausschließlich durch Karaarslan Bike durchgeführt werden.',
    warrantyExcludedTitle: 'Von der Garantie ausgeschlossen',
    warrantyExcludedItems:
      'Reifen, Schläuche, Bremsbeläge, Lampen. Ebenfalls ausgeschlossen: Schäden durch Unfälle oder unsachgemäße Nutzung.',
    warrantyReturnTitle: 'Rückgaberecht',
    warrantyReturnText: 'Innerhalb von 3 Arbeitstagen.',

    loading: 'Wird geladen...',
    error: 'Ein Fehler ist aufgetreten.',
    noResults: 'Keine Ergebnisse.',
    categories: 'Kategorien',
    ourShowroom: 'Showroom',
    conditionNew: 'Neu',
    conditionUsed: 'Gebraucht',
    conditionLikeNew: 'Erneuert',
    contactEmailHint: 'Wir antworten innerhalb von 24 Stunden',
    contactKaHint: 'Alle unsere Angebote auf Kleinanzeigen ansehen',

    testimonialsLabel: 'KUNDENSTIMMEN',
    testimonialsTitle: 'Was unsere Kunden sagen',
    testimonialsSub: 'Über 500 zufriedene Kunden in Lünen vertrauen uns',

    repairLabel: 'WERKSTATT',
    repairTitle: 'Unsere Reparaturen',
    repairSub: 'Einblicke in unsere professionelle Fahrradwerkstatt',

    faqLabel: 'HÄUFIGE FRAGEN',
    faqTitle: 'Fragen & Antworten',
    faqSub: 'Alles, was Sie über unseren Service wissen müssen.',
    faq1Q: 'Kann ich ein Fahrrad vor dem Kauf testen?',
    faq1A:
      'Ja! Kommen Sie einfach während unserer Öffnungszeiten vorbei — kein Termin erforderlich.',
    faq2Q: 'Bieten Sie eine Garantie auf Gebrauchträder?',
    faq2A:
      'Jedes Gebrauchtrad wird technisch geprüft. 3 Tage Rückgaberecht, 3 Monate Garantie auf Gebrauchträder, 24 Monate auf Neuraeder.',
    faq3Q: 'Wie kann ich bezahlen?',
    faq3A: 'Barzahlung, EC-Karte, Überweisung und PayPal.',
    faq4Q: 'Reparieren Sie auch Fahrräder?',
    faq4A:
      'Ja: kostenloser Fahrrad-Check und Reparaturen auf Wunsch (nicht für E-Bikes und Rennräder). Melden Sie sich am besten vorher per WhatsApp an.',
    faq5Q: 'Wo finde ich Sie?',
    faq5A:
      'Alstedder Straße 5, 44534 Lünen. Kommen Sie einfach während der Öffnungszeiten vorbei — kein Termin nötig.',

    // WhatsApp Contact
    whatsappTitle: 'Verkäufer kontaktieren',
    whatsappPlaceholder: 'Ihre Frage oder Nachricht...',
    whatsappSend: 'Per WhatsApp senden',
    whatsappInterested: 'Ich interessiere mich für dieses Fahrrad:',
    whatsappQuestion: 'Meine Frage:',

    // Ankauf
    ankaufTitle: 'Fahrrad verkaufen?',
    ankaufDesc:
      'Wir kaufen Ihr gebrauchtes Fahrrad! Schicken Sie uns einfach Fotos und Ihren Wunschpreis per WhatsApp.',
    ankaufCta: 'Angebot senden',
    ankaufHint: 'Fotos + Wunschpreis per WhatsApp',
    reviewTitle: 'Zufrieden mit uns? Bewerten Sie uns!',
    reviewDesc:
      'Ihre Bewertung auf Google hilft uns und anderen Kunden. Vielen Dank!',
    reviewCta: 'Google Bewertung schreiben',
    reviewCountLabel: 'Bewertungen',
    ankaufMessage:
      'Hallo, ich möchte mein Fahrrad verkaufen.\n\nMarke/Modell:\nZustand:\nWunschpreis:\n\n(Bitte Fotos anhängen)',

    // About page extended
    aboutBadge: 'Familienbetrieb seit 2021',
    aboutHeadline: 'Mehr als nur Fahrräder.',
    aboutHeadlineAccent: 'Eine Leidenschaft.',
    aboutIntroText:
      'Was als bescheidene Idee begann, ist heute ein Ort geworden, an dem Menschen aller Altersgruppen ihr perfektes Fahrrad finden. Als kleines Familienunternehmen in Lünen glauben wir daran, dass jedes Rad eine Geschichte erzählt — und jeder Mensch die Freiheit verdient, seine eigene Geschichte auf zwei Rädern zu schreiben.',
    aboutFeatureInvoice: 'Rechnung & Kaufvertrag',
    aboutFeatureTrust: 'Vertrauen & Qualität',
    aboutQuote:
      'Jedes Fahrrad, das wir verkaufen, bringt Freude — und das ist der schönste Lohn.',
    aboutQuoteAuthor: '— Die Familie hinter Karaarslan Bike',
    aboutMetaTitle: 'Über uns — Karaarslan Bike | Fahrradladen in Lünen-Alstedde',
    aboutMetaDescription:
      'Karaarslan Bike in Alstedde — Ihr persönlicher Fahrradladen seit 2020. Über 500 zufriedene Kunden ✓ 3 Monate Garantie ✓ Neue & gebrauchte Räder. Lernen Sie uns kennen!',

    // Brands
    brandsLabel: 'MARKEN',
    brandsTitle: 'Unsere Marken — Neu & Gebraucht',
    brandsIntro:
      'In unserem Geschäft bieten wir eine sorgfältig ausgewählte Auswahl an Fahrrädern an. Bitte beachten Sie: Wir sind kein offizieller Händler aller Marken, verkaufen jedoch Fahrräder, die wir über legale Quellen beziehen.',
    brandsNewTitle: 'Neue Fahrräder',
    brandVictoriaDesc: 'Robuste und elegante Cityräder',
    brandConwayDesc: 'Zuverlässige Leistung bei Mountain- und Stadträdern',
    brandBikestarDesc: 'Kinder- und Jugendräder',
    brandPyroDesc: 'Leichte und schnelle Sportfahrräder',
    brandXtractDesc: 'Funktionale und preiswerte Modelle',
    brandsUsedTitle: 'Gebrauchte Fahrräder',
    brandsUsedDesc:
      'Wir führen gebrauchte Fahrräder bekannter Marken. Diese Fahrräder stammen direkt von Privatpersonen oder aus anderen legalen Quellen.',
    brandsAndMore: 'und viele weitere',
    brandsDisclaimerLabel: 'Hinweis:',
    brandsDisclaimer:
      'Wir verwenden die Markennamen zur Beschreibung der Produkte. Offizielle Garantie oder Serviceleistungen der Markenhersteller können wir ohne autorisierte Partnerschaft nicht anbieten.',

    // Days (full)
    monday: 'Montag',
    tuesday: 'Dienstag',
    wednesday: 'Mittwoch',
    thursday: 'Donnerstag',
    friday: 'Freitag',
    saturday: 'Samstag',
    sunday: 'Sonntag',
    closed: 'Geschlossen',
    restDay: 'Geschlossen',
    openGoogleMaps: 'Google Maps öffnen',

    // Holiday closure (Betriebsurlaub)
    holidayLabel: 'Betriebsurlaub',
    holidayClosedNow: 'Wir sind vom {from} bis {to} im Urlaub — der Laden bleibt geschlossen.',
    holidayClosedSoon: 'Vom {from} bis {to} bleibt unser Laden wegen Betriebsurlaub geschlossen.',
    holidayClosedRange: '{from} – {to} geschlossen',
    holidayReopen: 'Ab {weekday}, {reopen} sind wir wieder wie gewohnt für Sie da.',
    holidayContactHint:
      'Anfragen per WhatsApp und E-Mail beantworten wir nach unserer Rückkehr.',
    newYearGreeting: 'Wir wünschen Ihnen ein frohes und gesundes neues Jahr 2027!',

    // Days (short)
    monShort: 'Mo',
    tueShort: 'Di',
    wedShort: 'Mi',
    thuShort: 'Do',
    friShort: 'Fr',
    satShort: 'Sa',
    sunShort: 'So',

    // Contact extended
    contactWhatsappHint: 'Direkt schreiben',
    contactMetaTitle:
      'Fahrradladen Lünen — Kontakt, Adresse & Öffnungszeiten | Karaarslan Bike',
    contactMetaDescription:
      'Karaarslan Bike Alstedde — Alstedder Straße 5, 44534 Lünen ✓ Öffnungszeiten: Mo–Do 09–18, Fr 09–13 & 15–18, Sa 09–18 ✓ WhatsApp: +49 163 7390 301.',

    // Home trust badges
    trustBadgeSince: 'Seit 2020 in Lünen',
    trustBadgeCustomers: '500+ zufriedene Kunden',
    ariaStarsRating: '5 von 5 Sternen',

    // Showroom filters
    filterCondition: 'Zustand',
    filterCategory: 'Kategorie',
    filterTireSize: 'Reifengröße (Zoll)',
    filterGears: 'Gänge',
    gearsUnit: 'Gänge',
    filterFrameSize: 'Rahmengröße (Size)',
    showroomMetaTitle:
      'Gebrauchte Fahrräder kaufen Lünen | Showroom | Karaarslan Bike',
    showroomMetaDescription:
      'Gebrauchte & neue Fahrräder kaufen in Lünen ✓ Über 100 geprüfte Räder ✓ City, Trekking, Mountain, E-Bike ✓ 3 Monate Garantie ✓ Sofort abholbereit. Karaarslan Bike.',

    // Showroom detail
    detailMetaDescSuffix: 'Jetzt bei Karaarslan Bike in 44534 Lünen ansehen.',
    bikeFallbackCategory: 'Fahrrad',

    // Footer
    legalLabel: 'Rechtliches',
    languageLabel: 'Sprache',

    // Bike card
    bikeAltSuffix: ' — Fahrrad bei Karaarslan Bike',

    // Category translations
    catDamen: 'Damen-Fahrräder',
    catHerren: 'Herren-Fahrräder',
    catKinder: 'Kinder-Fahrräder',
    catZubehoer: 'Zubehör',
    catEBike: 'E-Bikes',
    catTrekking: 'Trekkingräder',
    catMountain: 'Mountainbikes',
    catCity: 'Cityräder',
    catRennrad: 'Rennräder',
    catSonstige: 'Sonstige Fahrräder',

    // Accessories page
    accessoriesMetaTitle:
      'Fahrradzubehör Lünen | Helme, Taschen & Schlösser | Karaarslan Bike',
    accessoriesMetaDescription:
      'Fahrradzubehör in Lünen kaufen ✓ Helme, Taschen, Schlösser, Beleuchtung & mehr ✓ Direkt im Karaarslan Bike — Alstedder Straße 5, 44534 Lünen.',
    accessoriesTitle: 'Zubehör',
    accessoriesSub: 'Taschen, Helme, Schlösser und mehr für Ihr Fahrrad.',
    accessoriesNoItems: 'Derzeit keine Zubehörartikel verfügbar.',
    accessoriesAllCategories: 'Alle Kategorien',
    accessoriesViewDetails: 'Details ansehen',
    accessoriesBrand: 'Marke',
    accessoriesPriceOnRequest: 'Preis auf Anfrage',

    // Neue Fahrräder
    neueFahrraeder: 'Neue Fahrräder',
    neueFahrraederMetaTitle:
      'Neue Fahrräder kaufen Lünen | City, Trekking, E-Bike | Karaarslan Bike',
    neueFahrraederMetaDescription:
      'Neue Fahrräder in Lünen kaufen ✓ City, Trekking, Mountain & E-Bikes ✓ 2 Jahre Garantie ✓ Sofort verfügbar ✓ Faire Preise. Jetzt im Showroom ansehen — Karaarslan Bike.',
    neueFahrraederTitle: 'Neue Fahrräder',
    neueFahrraederSub: 'Fabrikneue Räder mit 2 Jahren Geschäftsgarantie.',
    neueFahrraederBrand: 'Marke',
    neueFahrraederModel: 'Modell',
    neueFahrraederColor: 'Farbe',
    neueFahrraederFrameSize: 'Rahmengröße',
    neueFahrraederWheelSize: 'Reifengröße',
    neueFahrraederGears: 'Gangschaltung',
    neueFahrraederCondition: 'Zustand',
    neueFahrraederWarranty: '2 Jahre Garantie',
    neueFahrraederBackToList: 'Zurück zur Übersicht',
    neueFahrraederNoItems: 'Aktuell keine neuen Fahrräder verfügbar.',
    neueFahrraederContactUs: 'Kontaktieren Sie uns',
    neueFahrraederInterested: 'Interesse an diesem Fahrrad?',

    // Ratgeber / Blog
    ratgeberNav: 'Ratgeber',
    ratgeberLabel: 'Wissen & Tipps',
    ratgeberTitle: 'Fahrrad Ratgeber',
    ratgeberSub:
      'Tipps, Checklisten und Wissenswertes rund ums Fahrrad — von Ihrem Fahrradhändler in Lünen.',
    ratgeberMetaTitle: 'Fahrrad Ratgeber — Tipps & Wissen | Karaarslan Bike',
    ratgeberMetaDescription:
      'Fahrrad Ratgeber: Gebrauchtes Fahrrad kaufen, Rahmengröße berechnen, E-Bike Tipps und mehr. Expertenwissen von Karaarslan Bike.',
    ratgeberReadMore: 'Weiterlesen',
    ratgeberReadTime: 'Lesezeit',
    ratgeberTip: 'Tipp von Karaarslan Bike',
    ratgeberTldr: 'Zusammenfassung',
    ratgeberRelated: 'Weitere Ratgeber',
    ratgeberBackToList: 'Alle Ratgeber anzeigen',
    faqMetaTitle: 'FAQ Fahrrad Lünen — Häufige Fragen | Karaarslan Bike',
    faqMetaDescription:
      'Häufige Fragen zu Fahrrad kaufen in Lünen: Garantie, E-Bikes, Probefahrt, Öffnungszeiten, Preise. Alle Antworten von Karaarslan Bike.',
    garantieMetaTitle: 'Garantiebedingungen — Karaarslan Bike',
    garantieMetaDescription:
      'Garantiebedingungen für neue und gebrauchte Fahrräder bei Karaarslan Bike. 2 Jahre für Neuräder, 3 Monate für Gebrauchträder.',
    impressumMetaTitle: 'Impressum — Karaarslan Bike',
    impressumMetaDescription:
      'Impressum und rechtliche Angaben von Karaarslan Bike gemäß § 5 TMG.',
    datenschutzMetaTitle: 'Datenschutz — Karaarslan Bike',
    datenschutzMetaDescription:
      'Datenschutzerklärung von Karaarslan Bike. Informationen zur Verarbeitung Ihrer personenbezogenen Daten.',
    faqCtaText: 'Noch Fragen? Kontaktieren Sie uns!',
    faqCtaButton: 'Kontakt aufnehmen',
    faqQ1: 'Wo kann ich ein Fahrrad in Lünen kaufen?',
    faqA1:
      'Bei Karaarslan Bike in der Alstedder Straße 5, 44534 Lünen. Wir haben über 100 neue und gebrauchte Fahrräder vorrätig — einfach vorbeikommen, kein Termin nötig.',
    faqQ2: 'Kann ich ein Fahrrad vor dem Kauf probefahren?',
    faqA2:
      'Ja! Alle Fahrräder können während unserer Öffnungszeiten vor Ort probegefahren werden — ohne Termin, einfach vorbeikommen.',
    faqQ3: 'Bieten Sie Garantie auf Gebrauchträder?',
    faqA3:
      'Jedes Gebrauchtrad wird technisch geprüft. Sie erhalten 3 Tage Rückgaberecht und 3 Monate Garantie auf alle Gebrauchträder. Neue Fahrräder haben 24 Monate Garantie.',
    faqQ4: 'Was kostet ein gebrauchtes Fahrrad?',
    faqA4:
      'Gebrauchte Fahrräder beginnen ab ca. 80 €. Gebrauchte E-Bikes ab ca. 800 €. Alle Preise sind fair kalkuliert.',
    faqQ5: 'Gibt es gebrauchte E-Bikes?',
    faqA5:
      'Ja, wir bieten hochwertige gebrauchte E-Bikes mit dokumentiertem Akku-Zustand und Garantie an. Alle E-Bikes werden vor dem Verkauf geprüft.',
    faqQ6: 'Welche Zahlungsmethoden akzeptieren Sie?',
    faqA6:
      'Wir akzeptieren Barzahlung, EC-Karte, Kreditkarte, PayPal und Überweisung.',
    faqQ7: 'Kaufen Sie auch Fahrräder an?',
    faqA7:
      'Ja, wir kaufen gebrauchte Fahrräder in gutem Zustand zu fairen Preisen an. Bringen Sie Ihr Fahrrad einfach vorbei.',
    faqQ8: 'Welche Fahrradtypen führen Sie?',
    faqA8:
      'Citybikes, Trekkingräder, Mountainbikes, E-Bikes, Kinderfahrräder, Hollandräder und Rennräder — sowohl neu als auch gebraucht.',
    faqQ9: 'Was sind Ihre Öffnungszeiten?',
    faqA9:
      'Montag bis Donnerstag: 09:00–18:00 Uhr. Freitag: 09:00–13:00 & 15:00–18:00 Uhr. Samstag: 09:00–18:00 Uhr. Sonn- und feiertags geschlossen.',
    faqQ10: 'Kann ich mein altes Fahrrad in Zahlung geben?',
    faqA10:
      'Ja, in Einzelfällen ist eine Inzahlungnahme möglich. Sprechen Sie uns einfach an — wir finden eine Lösung.',

    svcRepairBadge: 'Service',
    svcRepairTitle: 'Fahrrad Reparatur',
    svcRepairSub:
      'Professionelle Wartung & Service – schnell, zuverlässig, fair.',
    svcRepairItem1: 'Bremsen, Schaltung, Reifen',
    svcRepairItem2: 'Komplette Inspektion',
    svcRepairItem3: 'Fahrrad Diagnose & Wartung',
    svcRepairItem4: 'Ersatzteile auf Lager',
    svcRepairCta: 'Termin anfragen',
    svcRepairWaCta: 'Termin via WhatsApp',
    svcAngeboteBadge: 'Neue Fahrräder',
    svcAngeboteTitle: 'Neue Fahrräder',
    svcAngeboteSub:
      'Fabrikneue Räder mit 2 Jahren Händlergarantie – direkt aus Lünen.',
    svcAngeboteCta: 'Alle neuen Fahrräder',

    cityWarrantyIncl: 'Garantie inkl.',
    cityMin: 'Min.',
    cityDirectionsFrom: 'Anfahrt von',
    cityOpenMap: 'Route in Google Maps öffnen →',
    cityViewShowroom: 'Showroom ansehen',
    footerLocations: 'Standorte',

    relatedBikes: 'Ähnliche Fahrräder',
    blogCta1: 'Gebrauchtes Fahrrad kaufen — Tipps & Checkliste',
    blogCta2: 'Welches Fahrrad passt zu mir?',
    blogCta3: 'Fahrrad Inspektion — Was kostet es?',
    navUsedBikes: 'Gebrauchte Fahrräder',
    lifeLabel: 'UNTERWEGS',
    lifeTitle: 'Raus aufs Rad — rund um Lünen.',
    lifeSub: 'Ob Familientour an der Lippe, Pendeln nach Dortmund oder Feierabendrunde: Wir haben das passende Rad für jeden Moment.',
    navSizeGuide: 'Welche Fahrradgröße passt?',
    navKidsAge: 'Kinderfahrrad nach Alter',
    guideLinksLabel: 'Ratgeber:',
    navXmasGift: 'Fahrrad als Weihnachtsgeschenk',
    xmasTeaserLabel: 'WEIHNACHTEN & NEUJAHR',
    xmasTeaserTitle: 'Ein Fahrrad unterm Weihnachtsbaum?',
    xmasTeaserText: 'Kinderfahrrad, E-Bike oder Zubehör: unsere Geschenkideen für Weihnachten — neu und gebraucht, persönlich beraten in Lünen.',
    xmasTeaserCta: 'Geschenkideen ansehen',
  },

  en: {
    metaTitle: 'Buy a Bike in Lünen | Karaarslan Bike',
    metaDescription:
      'Bike shop in Lünen-Alstedde ✓ Buy a bike ✓ 100+ inspected bikes ✓ City, Trekking, E-Bike ✓ 3-month warranty. No appointment needed — Alstedder Straße 5!',

    home: 'Home',
    showroom: 'Showroom',
    accessories: 'Accessories',
    about: 'About',
    contact: 'Contact',

    heroH1: 'Bikes in Lünen — new & used.',
    heroSub:
      'Buy a bike in Lünen ✓ Inspected used bikes from €80 ✓ City, Trekking & E-Bikes ✓ Pick up same day.',
    ctaPrimary: 'Discover New Bikes',
    ctaSecondary: 'View Showroom',

    valueLabel: 'WHY US',
    valueTitle: 'More than just a bike shop.',
    value1Title: 'Certified Quality',
    value1Desc:
      'Every used bike goes through a multi-step inspection and refurbishment process.',
    value2Title: 'Fair Prices',
    value2Desc: 'Transparently calculated. No haggling, no fine print.',
    value3Title: 'Personal Advice',
    value3Desc: 'We help you find the bike that truly fits you.',
    value4Title: 'Sustainable Action',
    value4Desc: 'Used bikes extend lifecycles and conserve resources.',

    showroomLabel: 'SHOWROOM',
    showroomTitle: 'Current Bikes.',
    showroomSub: 'Discover our selection — regularly updated.',
    viewAll: 'View All',
    viewDetails: 'Details',
    newBikes: 'New Bikes',
    usedBikes: 'Used Bikes',
    allBikes: 'All Bikes',

    newBikesLabel: 'NEW IN STOCK',
    newBikesTitle: 'Discover New Bikes.',
    newBikesSub: 'Brand new bikes with 2 years shop warranty.',
    browseNewBikes: 'Browse New Bikes',
    usedBikesLabel: 'CERTIFIED & READY',
    usedBikesTitle: 'Discover Used Bikes.',
    usedBikesSub: 'Carefully inspected, refurbished, and ready to ride.',
    browseUsedBikes: 'Browse Used Bikes',

    allCategories: 'All',
    noBikesFound: 'No bikes available in this category.',
    searchPlaceholder: 'Search by brand, type, or size...',
    priceOnRequest: 'Price on request',
    viewOnKleinanzeigen: 'View on Kleinanzeigen',
    lastUpdated: 'Last updated',
    bikesAvailable: 'Bikes available',
    filterByCategory: 'Category',
    sortBy: 'Sort by',
    sortNewest: 'Newest first',
    sortPriceLow: 'Price low to high',
    sortPriceHigh: 'Price high to low',
    sortAZ: 'A — Z',
    priceRange: 'Price range',
    allPrices: 'All prices',
    under500: 'Under €500',
    range500to1000: '€500 — €1,000',
    over1000: 'Over €1,000',
    filters: 'Filters',
    clearFilters: 'Clear filters',
    showFilters: 'Show filters',
    hideFilters: 'Hide filters',

    description: 'Description',
    price: 'Price',
    category: 'Category',
    location: 'Location',
    photos: 'Photos',
    backToShowroom: 'Back to Showroom',

    trustLabel: 'QUALITY',
    trustTitle: 'Quality you can trust.',
    trustSub:
      'Every bike at Karaarslan Bike is carefully inspected before entering our showroom.',
    trust1: 'Technical inspection of all safety-relevant components',
    trust2: 'Professional refurbishment and thorough cleaning',
    trust3: 'Fair evaluation and transparent pricing',
    trust4: 'Warranty: 24 months (new) / 3 months (used)',

    storyLabel: 'OUR STORY',
    storyTitle: 'Driven by passion for cycling.',
    storyText:
      "Karaarslan Bike was founded on the belief that good bikes don't have to be expensive — and that every bike deserves a second chance.",
    storyValue1Title: 'Sustainability',
    storyValue1Desc:
      'Every used bike we refurbish means less waste and more mobility.',
    storyValue2Title: 'Community',
    storyValue2Desc: 'We get people on bikes — regardless of budget.',
    storyValue3Title: 'Craftsmanship',
    storyValue3Desc:
      'Mechanics meets passion. Every bike is treated with care.',

    galleryLabel: 'OUR SHOP',
    galleryTitle: 'Inside our Karaarslan Bike.',
    gallerySub: 'Take a look at our shop in Lünen — your next bike awaits.',

    bikeCheckLabel: 'SERVICE',
    bikeCheckTitle: 'Free Bike Check!',
    bikeCheckSub: 'Repairs only on request — fair prices, transparent advice.',
    bikeCheckFreeTitle: 'Free Check',
    bikeCheckBrakeCheck: 'Brake inspection',
    bikeCheckGearTest: 'Gear test',
    bikeCheckTireChain: 'Tire & chain check',
    bikeCheckLightCheck: 'Light system check',
    bikeCheckReflectorCheck: 'Reflectors & visibility',
    bikeCheckBellCheck: 'Bell & horn check',
    bikeCheckSafetyCheck: 'General safety inspection',
    bikeCheckRepairTitle: 'Service on Request',
    bikeCheckBrakeAdjust: 'Brake adjustment',
    bikeCheckChainCassette: 'Chain & cassette replacement',
    bikeCheckGearAdjust: 'Gear adjustment',
    bikeCheckTireService: 'Tire service',
    bikeCheckCableReplace: 'Cable replacement',
    bikeCheckBottomBracket: 'Bottom bracket service',
    bikeCheckSpokeRepair: 'Spoke repair & truing',
    bikeCheckLightInstall: 'Light installation',
    bikeCheckPedalReplace: 'Pedal replacement',
    bikeCheckNote: 'Regular bikes only',
    bikeCheckExclusion: 'No e-bikes, no racing bikes',
    bikeCheckNoLiability: 'No liability for repairs',
    bikeCheckFairPrices: 'Fair prices — Transparent advice.',

    ctaSectionTitle: 'Ready for your next adventure?',
    ctaSectionSub: 'Visit our showroom or browse our current selection online.',
    ctaSectionButton: 'Find a Bike Now',
    heroEyebrow: 'Bike shop & workshop in Lünen',
    catLabel: 'RANGE',
    catTitle: 'The right bike for every road.',
    catSub: 'From everyday bikes to e-bikes — inspected, tuned and ready to ride.',
    catCta: 'View in showroom',
    ctaWhatsapp: 'Message us on WhatsApp',
    ctaRoute: 'Get directions',

    aboutLabel: 'ABOUT US',
    aboutTitle: 'Who we are.',
    aboutText:
      'We are an independent bicycle dealer in Lünen. Our range includes certified used bikes and selected new bikes — for every purpose and every budget.',
    aboutMission:
      'Our mission: Making quality mobility accessible — sustainable, fair, and personal.',
    openingHours: 'Opening Hours',
    findUs: 'Find Us',

    contactLabel: 'CONTACT',
    contactTitle: 'Get in touch.',
    contactSub: "We're happy to advise you — in person or by phone.",
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
    visitUs: 'Visit Us',

    footerTagline: 'New & used bikes in Lünen.',
    quickLinks: 'Navigation',
    legalNotice: 'Legal Notice',
    privacy: 'Privacy Policy',
    warrantyTerms: 'Warranty Terms',
    terms: 'Terms',
    allRights: 'All rights reserved.',

    // Warranty Page
    warrantyPageLabel: 'LEGAL',
    warrantyPageTitle: 'Warranty Terms',
    warrantyNewTitle: 'New Bicycles',
    warrantyNewText:
      'This bicycle is new merchandise and is subject to the statutory 2-year warranty. The invoice is included. The seller guarantees that the bicycle is free of defects at handover. The buyer has the right to return the bicycle within 3 days without giving reasons, provided the bicycle is returned complete and undamaged.',
    warrantyUsedTitle: 'Used Bicycles',
    warrantyUsedText:
      '3 months warranty on: chain, gears, derailleur, dynamo, pedals and hydraulic brakes.',
    warrantyRepairNote:
      'Warranty repairs must be carried out exclusively by Karaarslan Bike.',
    warrantyExcludedTitle: 'Excluded from Warranty',
    warrantyExcludedItems:
      'Tires, tubes, brake pads, lights. Also excluded: damage from accidents or improper use.',
    warrantyReturnTitle: 'Return Policy',
    warrantyReturnText: 'Within 3 business days.',

    loading: 'Loading...',
    error: 'An error occurred.',
    noResults: 'No results.',
    categories: 'Categories',
    ourShowroom: 'Showroom',
    conditionNew: 'New',
    conditionUsed: 'Used',
    conditionLikeNew: 'Renewed',
    contactEmailHint: 'We respond within 24 hours',
    contactKaHint: 'View all our listings on Kleinanzeigen',

    testimonialsLabel: 'TESTIMONIALS',
    testimonialsTitle: 'What our customers say',
    testimonialsSub: 'Over 500 satisfied customers in Lünen trust us',

    repairLabel: 'WORKSHOP',
    repairTitle: 'Our Repairs',
    repairSub: 'Insights into our professional bicycle workshop',

    faqLabel: 'FAQ',
    faqTitle: 'Questions & Answers',
    faqSub: 'Everything you need to know about our service.',
    faq1Q: 'Can I test a bike before buying?',
    faq1A:
      'Yes! Just drop by during our opening hours — no appointment needed.',
    faq2Q: 'Do you offer a warranty on used bikes?',
    faq2A:
      'Every used bike is technically inspected. 3-day return policy, 3 months warranty on used bikes, 24 months on new bikes.',
    faq3Q: 'How can I pay?',
    faq3A: 'Cash, debit card, bank transfer, and PayPal.',
    faq4Q: 'Do you also repair bikes?',
    faq4A:
      'Yes: a free bike check and repairs on request (not for e-bikes or road bikes). Best let us know in advance via WhatsApp.',
    faq5Q: 'Where can I find you?',
    faq5A:
      'Alstedder Straße 5, 44534 Lünen. Just drop by during opening hours — no appointment needed.',

    whatsappTitle: 'Contact Seller',
    whatsappPlaceholder: 'Your question or message...',
    whatsappSend: 'Send via WhatsApp',
    whatsappInterested: "I'm interested in this bike:",
    whatsappQuestion: 'My question:',

    ankaufTitle: 'Sell your bike?',
    ankaufDesc:
      'We buy your used bike! Just send us photos and your asking price via WhatsApp.',
    ankaufCta: 'Send Offer',
    ankaufHint: 'Photos + asking price via WhatsApp',
    reviewTitle: 'Happy with us? Leave a review!',
    reviewDesc: 'Your Google review helps us and other customers. Thank you!',
    reviewCta: 'Write a Google Review',
    reviewCountLabel: 'Reviews',
    ankaufMessage:
      'Hello, I would like to sell my bike.\n\nBrand/Model:\nCondition:\nAsking price:\n\n(Please attach photos)',

    aboutBadge: 'Family business since 2021',
    aboutHeadline: 'More than just bikes.',
    aboutHeadlineAccent: 'A passion.',
    aboutIntroText:
      'What started as a humble idea has become a place where people of all ages find their perfect bike. As a small family business in Lünen, we believe that every bike tells a story — and everyone deserves the freedom to write their own story on two wheels.',
    aboutFeatureInvoice: 'Invoice & Purchase Contract',
    aboutFeatureTrust: 'Trust & Quality',
    aboutQuote:
      "Every bike we sell brings joy — and that's the greatest reward.",
    aboutQuoteAuthor: '— The Family Behind Karaarslan Bike',
    aboutMetaTitle: 'About Us — Karaarslan Bike | Your Bicycle Dealer',
    aboutMetaDescription:
      'Get to know Karaarslan Bike. Fair, sustainable, personal — your local bicycle dealer in Lünen for new and used bikes.',

    brandsLabel: 'BRANDS',
    brandsTitle: 'Our Brands — New & Used',
    brandsIntro:
      'We offer a carefully selected range of bicycles in our shop. Please note: We are not an official dealer for all brands, but we sell bikes sourced through legal channels.',
    brandsNewTitle: 'New Bikes',
    brandVictoriaDesc: 'Robust and elegant city bikes',
    brandConwayDesc: 'Reliable performance in mountain and city bikes',
    brandBikestarDesc: 'Children and youth bikes',
    brandPyroDesc: 'Light and fast sports bikes',
    brandXtractDesc: 'Functional and affordable models',
    brandsUsedTitle: 'Used Bikes',
    brandsUsedDesc:
      'We carry used bikes from well-known brands. These bikes come directly from private individuals or other legal sources.',
    brandsAndMore: 'and many more',
    brandsDisclaimerLabel: 'Note:',
    brandsDisclaimer:
      'We use brand names to describe products. Without authorized partnership, we cannot offer official warranty or service from brand manufacturers.',

    monday: 'Monday',
    tuesday: 'Tuesday',
    wednesday: 'Wednesday',
    thursday: 'Thursday',
    friday: 'Friday',
    saturday: 'Saturday',
    sunday: 'Sunday',
    closed: 'Closed',
    restDay: 'Closed',
    openGoogleMaps: 'Open Google Maps',

    // Holiday closure
    holidayLabel: 'Holiday closure',
    holidayClosedNow: 'We are on holiday from {from} to {to} — the shop stays closed.',
    holidayClosedSoon: 'Our shop will be closed for holidays from {from} to {to}.',
    holidayClosedRange: 'Closed {from} – {to}',
    holidayReopen: 'We are back for you on {weekday}, {reopen}.',
    holidayContactHint:
      'We will answer WhatsApp messages and emails once we are back.',
    newYearGreeting: 'We wish you a happy and healthy New Year 2027!',

    monShort: 'Mon',
    tueShort: 'Tue',
    wedShort: 'Wed',
    thuShort: 'Thu',
    friShort: 'Fri',
    satShort: 'Sat',
    sunShort: 'Sun',

    contactWhatsappHint: 'Write directly',
    contactMetaTitle: 'Contact — Karaarslan Bike | Address & Hours',
    contactMetaDescription:
      'Karaarslan Bike ✓ Alstedder Straße 5, 44534 Lünen ✓ Mon–Sat 9am–6pm ✓ WhatsApp: +49 163 7390 301 ✓ No appointment needed — just drop by!',

    trustBadgeSince: 'In Lünen since 2020',
    trustBadgeCustomers: '500+ satisfied customers',
    ariaStarsRating: '5 out of 5 stars',

    filterCondition: 'Condition',
    filterCategory: 'Category',
    filterTireSize: 'Tire Size (inches)',
    filterGears: 'Gears',
    gearsUnit: 'gears',
    filterFrameSize: 'Frame Size',
    showroomMetaTitle: 'Buy Used Bikes in Lünen | Showroom | Karaarslan Bike',
    showroomMetaDescription:
      'Buy used & new bikes in Lünen ✓ 100+ inspected bikes ✓ City, Trekking, Mountain, E-Bike ✓ 3-month warranty ✓ Ready to ride. Karaarslan Bike.',

    detailMetaDescSuffix: 'View now at Karaarslan Bike in 44534 Lünen.',
    bikeFallbackCategory: 'Bicycle',

    legalLabel: 'Legal',
    languageLabel: 'Language',

    bikeAltSuffix: ' — Bike at Karaarslan Bike',

    catDamen: "Women's Bikes",
    catHerren: "Men's Bikes",
    catKinder: "Kids' Bikes",
    catZubehoer: 'Accessories',
    catEBike: 'E-Bikes',
    catTrekking: 'Trekking Bikes',
    catMountain: 'Mountain Bikes',
    catCity: 'City Bikes',
    catRennrad: 'Road Bikes',
    catSonstige: 'Other Bikes',

    accessoriesMetaTitle:
      'Bike Accessories Lünen | Helmets, Bags & Locks | Karaarslan Bike',
    accessoriesMetaDescription:
      'Buy bike accessories in Lünen ✓ Helmets, bags, locks, lights & more ✓ In-store at Karaarslan Bike — Alstedder Straße 5, 44534 Lünen.',
    accessoriesTitle: 'Accessories',
    accessoriesSub: 'Bags, helmets, locks, and more for your bike.',
    accessoriesNoItems: 'No accessories available at the moment.',
    accessoriesAllCategories: 'All Categories',
    accessoriesViewDetails: 'View Details',
    accessoriesBrand: 'Brand',
    accessoriesPriceOnRequest: 'Price on request',

    neueFahrraeder: 'New Bikes',
    neueFahrraederMetaTitle:
      'New Bikes Lünen | City, Trekking & E-Bikes | Karaarslan Bike',
    neueFahrraederMetaDescription:
      'Buy new bikes in Lünen ✓ City, Trekking, Mountain & E-Bikes ✓ 2-year warranty ✓ In stock & ready to ride ✓ Fair prices. Visit our showroom — Karaarslan Bike.',
    neueFahrraederTitle: 'New Bikes',
    neueFahrraederSub: 'Brand new bikes with 2 years shop warranty.',
    neueFahrraederBrand: 'Brand',
    neueFahrraederModel: 'Model',
    neueFahrraederColor: 'Color',
    neueFahrraederFrameSize: 'Frame Size',
    neueFahrraederWheelSize: 'Wheel Size',
    neueFahrraederGears: 'Gears',
    neueFahrraederCondition: 'Condition',
    neueFahrraederWarranty: '2 Year Warranty',
    neueFahrraederBackToList: 'Back to List',
    neueFahrraederNoItems: 'No new bikes available at the moment.',
    neueFahrraederContactUs: 'Contact Us',
    neueFahrraederInterested: 'Interested in this bike?',

    // Ratgeber / Blog
    ratgeberNav: 'Guide',
    ratgeberLabel: 'Knowledge & Tips',
    ratgeberTitle: 'Bike Guide',
    ratgeberSub:
      'Tips, checklists and everything you need to know about bikes — from your Lünen bike dealer.',
    ratgeberMetaTitle:
      'Bike Guide Lünen — Tips, Checklists & Advice | Karaarslan Bike',
    ratgeberMetaDescription:
      'Bike buying guides and cycling routes in Lünen. Expert advice from your local bike shop — Karaarslan Bike.',
    ratgeberReadMore: 'Read more',
    ratgeberReadTime: 'read',
    ratgeberTip: 'Tip from Karaarslan Bike',
    ratgeberTldr: 'Summary',
    ratgeberRelated: 'Related guides',
    ratgeberBackToList: 'Back to all guides',
    faqMetaTitle:
      'FAQ — Bike Shop Lünen | Frequently Asked Questions | Karaarslan Bike',
    faqMetaDescription:
      'Frequently asked questions about buying bikes in Lünen: warranty, e-bikes, test rides, opening hours, prices. Answered by Karaarslan Bike.',
    garantieMetaTitle: 'Warranty Terms — Karaarslan Bike',
    garantieMetaDescription:
      'Warranty terms for new and used bicycles at Karaarslan Bike. 2 years for new bikes, 3 months for used bikes.',
    impressumMetaTitle: 'Legal Notice — Karaarslan Bike',
    impressumMetaDescription:
      'Legal notice and business information of Karaarslan Bike according to § 5 TMG.',
    datenschutzMetaTitle: 'Privacy Policy — Karaarslan Bike',
    datenschutzMetaDescription:
      'Privacy policy of Karaarslan Bike. Information about the processing of your personal data.',
    faqCtaText: 'Still have questions? Contact us!',
    faqCtaButton: 'Get in touch',
    faqQ1: 'Where can I buy a bike in Lünen?',
    faqA1:
      'At Karaarslan Bike, Alstedder Straße 5, 44534 Lünen. We have over 100 new and used bikes in stock — just stop by, no appointment needed.',
    faqQ2: 'Can I test ride a bike before buying?',
    faqA2:
      'Yes! All bikes can be test ridden during our opening hours — no appointment required.',
    faqQ3: 'Do you offer warranty on used bikes?',
    faqA3:
      'Every used bike is technically inspected. You get 3 days return policy and 3 months warranty on all used bikes. New bikes come with 24 months warranty.',
    faqQ4: 'How much does a used bike cost?',
    faqA4:
      'Used bikes start from approx. €80. Used e-bikes from approx. €800. All prices are fairly calculated.',
    faqQ5: 'Do you have used e-bikes?',
    faqA5:
      'Yes, we offer high-quality used e-bikes with documented battery condition and warranty.',
    faqQ6: 'What payment methods do you accept?',
    faqA6: 'We accept cash, debit card, credit card, PayPal and bank transfer.',
    faqQ7: 'Do you buy used bikes?',
    faqA7:
      'Yes, we buy used bikes in good condition at fair prices. Just bring your bike by.',
    faqQ8: 'What bike types do you carry?',
    faqA8:
      "City bikes, trekking bikes, mountain bikes, e-bikes, children's bikes, Dutch bikes and road bikes — both new and used.",
    faqQ9: 'What are your opening hours?',
    faqA9:
      'Monday to Thursday: 09:00–18:00. Friday: 09:00–13:00 & 15:00–18:00. Saturday: 09:00–18:00. Sunday and holidays: closed.',
    faqQ10: 'Can I trade in my old bike?',
    faqA10:
      'Yes, a trade-in is possible in individual cases. Just talk to us — we will find a solution.',

    svcRepairBadge: 'Service',
    svcRepairTitle: 'Bicycle Repair',
    svcRepairSub: 'Professional maintenance & repairs – fast, reliable, fair.',
    svcRepairItem1: 'Brakes, Gears, Tyres',
    svcRepairItem2: 'Full Inspection',
    svcRepairItem3: 'Bike Diagnostics & Maintenance',
    svcRepairItem4: 'Spare Parts in Stock',
    svcRepairCta: 'Request Appointment',
    svcRepairWaCta: 'Book via WhatsApp',
    svcAngeboteBadge: 'New Bikes',
    svcAngeboteTitle: 'New Bikes',
    svcAngeboteSub:
      'Brand-new bikes with 2-year dealer warranty – direct from Lünen.',
    svcAngeboteCta: 'All New Bikes',

    cityWarrantyIncl: 'Warranty incl.',
    cityMin: 'min.',
    cityDirectionsFrom: 'Directions from',
    cityOpenMap: 'Open route in Google Maps →',
    cityViewShowroom: 'View Showroom',
    footerLocations: 'Locations',

    relatedBikes: 'Similar Bikes',
    blogCta1: 'Buying a Used Bike — Tips & Checklist',
    blogCta2: 'Which Bike Fits Me?',
    blogCta3: 'Bike Inspection — What Does It Cost?',
    navUsedBikes: 'Used Bikes',
    lifeLabel: 'ON THE ROAD',
    lifeTitle: 'Get out and ride — around Lünen.',
    lifeSub: 'Family rides along the Lippe, commuting to Dortmund or an evening loop: we have the right bike for every moment.',
    navSizeGuide: 'Which bike size fits?',
    navKidsAge: 'Kids’ bike by age',
    guideLinksLabel: 'Guides:',
    navXmasGift: 'Bike as a Christmas gift',
    xmasTeaserLabel: 'CHRISTMAS & NEW YEAR',
    xmasTeaserTitle: 'A bike under the Christmas tree?',
    xmasTeaserText: "Kids' bike, e-bike or accessories: our Christmas gift ideas — new and used, with personal advice in Lünen.",
    xmasTeaserCta: 'See gift ideas',
  },

  fr: {
    metaTitle: 'Acheter un vélo à Lünen | Karaarslan Bike',
    metaDescription:
      'Votre magasin de vélos à Lünen-Alstedde ✓ Vélos neufs & d’occasion ✓ 100+ vélos contrôlés ✓ Ville, Trekking, VAE ✓ Contrôle vélo gratuit ✓ 3 mois de garantie. Sans rendez-vous — Alstedder Straße 5!',

    home: 'Accueil',
    showroom: 'Showroom',
    accessories: 'Accessoires',
    about: 'À propos',
    contact: 'Contact',

    heroH1: 'Vélos à Lünen — neufs & occasion.',
    heroSub:
      "Achetez votre vélo à Lünen ✓ Vélos d’occasion contrôlés dès 80 € ✓ Ville, Trekking & VAE ✓ À emporter le jour même.",
    ctaPrimary: 'Découvrir les nouveaux vélos',
    ctaSecondary: 'Voir le showroom',

    valueLabel: 'POURQUOI NOUS',
    valueTitle: "Plus qu'un simple magasin de vélos.",
    value1Title: 'Qualité certifiée',
    value1Desc:
      "Chaque vélo d'occasion passe par un processus d'inspection et de remise en état rigoureux.",
    value2Title: 'Prix honnêtes',
    value2Desc:
      'Calculés de manière transparente. Pas de négociation, pas de surprise.',
    value3Title: 'Conseil personnalisé',
    value3Desc: 'Nous trouvons ensemble le vélo qui vous correspond vraiment.',
    value4Title: 'Engagement durable',
    value4Desc:
      "Les vélos d'occasion prolongent les cycles de vie et préservent les ressources.",

    showroomLabel: 'SHOWROOM',
    showroomTitle: 'Vélos disponibles.',
    showroomSub: 'Découvrez notre sélection — mise à jour régulièrement.',
    viewAll: 'Tout voir',
    viewDetails: 'Détails',
    newBikes: 'Vélos neufs',
    usedBikes: 'Occasion',
    allBikes: 'Tous les vélos',

    newBikesLabel: 'NOUVEAUTÉS',
    newBikesTitle: 'Découvrez nos vélos neufs.',
    newBikesSub: 'Vélos neufs avec 2 ans de garantie magasin.',
    browseNewBikes: 'Voir les vélos neufs',
    usedBikesLabel: 'CONTRÔLÉS & PRÊTS',
    usedBikesTitle: "Découvrez nos vélos d'occasion.",
    usedBikesSub: 'Vérifiés avec soin, remis en état et prêts à rouler.',
    browseUsedBikes: "Voir les vélos d'occasion",

    allCategories: 'Tous',
    noBikesFound: 'Aucun vélo dans cette catégorie actuellement.',
    searchPlaceholder: 'Recherche par marque, type ou taille...',
    priceOnRequest: 'Prix sur demande',
    viewOnKleinanzeigen: 'Voir sur Kleinanzeigen',
    lastUpdated: 'Dernière mise à jour',
    bikesAvailable: 'vélos disponibles',
    filterByCategory: 'Catégorie',
    sortBy: 'Trier par',
    sortNewest: 'Plus récent',
    sortPriceLow: 'Prix croissant',
    sortPriceHigh: 'Prix décroissant',
    sortAZ: 'A — Z',
    priceRange: 'Gamme de prix',
    allPrices: 'Tous les prix',
    under500: 'Moins de 500 €',
    range500to1000: '500 € — 1 000 €',
    over1000: 'Plus de 1 000 €',
    filters: 'Filtres',
    clearFilters: 'Réinitialiser',
    showFilters: 'Afficher les filtres',
    hideFilters: 'Masquer les filtres',

    description: 'Description',
    price: 'Prix',
    category: 'Catégorie',
    location: 'Localisation',
    photos: 'Photos',
    backToShowroom: 'Retour au showroom',

    trustLabel: 'QUALITÉ',
    trustTitle: 'Une qualité en laquelle vous pouvez avoir confiance.',
    trustSub:
      "Chaque vélo chez Karaarslan Bike est soigneusement inspecté avant d'être proposé.",
    trust1: 'Inspection technique complète de tous les composants de sécurité',
    trust2: 'Remise en état professionnelle et nettoyage approfondi',
    trust3: 'Évaluation honnête et tarification transparente',
    trust4: 'Garantie : 24 mois (neuf) / 3 mois (occasion)',

    storyLabel: 'NOTRE HISTOIRE',
    storyTitle: 'Par passion pour le vélo.',
    storyText:
      'Karaarslan Bike est né de la conviction que les bons vélos ne doivent pas coûter cher — et que chaque vélo mérite une seconde chance.',
    storyValue1Title: 'Durabilité',
    storyValue1Desc:
      "Chaque vélo d'occasion que nous remettons en état signifie moins de déchets.",
    storyValue2Title: 'Communauté',
    storyValue2Desc:
      'Nous mettons les gens en selle — quel que soit leur budget.',
    storyValue3Title: 'Artisanat',
    storyValue3Desc:
      'La mécanique rencontre la passion. Chaque vélo est traité avec soin.',

    galleryLabel: 'NOTRE BOUTIQUE',
    galleryTitle: 'Aperçu de notre Karaarslan Bike.',
    gallerySub:
      'Découvrez notre magasin à Lünen — vos prochains vélos vous y attendent.',

    bikeCheckLabel: 'SERVICE',
    bikeCheckTitle: 'Contrôle vélo gratuit !',
    bikeCheckSub:
      'Réparation uniquement sur demande — prix justes, conseil transparent.',
    bikeCheckFreeTitle: 'Contrôle gratuit',
    bikeCheckBrakeCheck: 'Vérification des freins',
    bikeCheckGearTest: 'Test des vitesses',
    bikeCheckTireChain: 'Vérification pneus & chaîne',
    bikeCheckLightCheck: "Vérification de l'éclairage",
    bikeCheckReflectorCheck: 'Réflecteurs & visibilité',
    bikeCheckBellCheck: 'Vérification sonnette & klaxon',
    bikeCheckSafetyCheck: 'Contrôle de sécurité général',
    bikeCheckRepairTitle: 'Service sur demande',
    bikeCheckBrakeAdjust: 'Réglage des freins',
    bikeCheckChainCassette: 'Remplacement chaîne & cassette',
    bikeCheckGearAdjust: 'Ajustement des vitesses',
    bikeCheckTireService: 'Service pneus',
    bikeCheckCableReplace: 'Remplacement de câble',
    bikeCheckBottomBracket: 'Entretien du pédalier',
    bikeCheckSpokeRepair: 'Réparation & centrage des rayons',
    bikeCheckLightInstall: "Installation d'éclairage",
    bikeCheckPedalReplace: 'Remplacement des pédales',
    bikeCheckNote: 'Uniquement pour les vélos classiques',
    bikeCheckExclusion: 'Pas de vélos électriques, pas de vélos de course',
    bikeCheckNoLiability: 'Pas de responsabilité pour les réparations',
    bikeCheckFairPrices: 'Prix justes — Conseil transparent.',

    ctaSectionTitle: 'Prêt pour votre prochaine aventure ?',
    ctaSectionSub:
      'Visitez notre showroom ou parcourez notre sélection en ligne.',
    ctaSectionButton: 'Trouver un vélo',
    heroEyebrow: 'Magasin & atelier vélo à Lünen',
    catLabel: 'GAMME',
    catTitle: 'Le bon vélo pour chaque trajet.',
    catSub: 'Du vélo du quotidien au VAE — contrôlé, réglé et prêt à rouler.',
    catCta: 'Voir au showroom',
    ctaWhatsapp: 'Écrire sur WhatsApp',
    ctaRoute: 'Itinéraire',

    aboutLabel: 'À PROPOS',
    aboutTitle: 'Qui nous sommes.',
    aboutText:
      "Nous sommes un marchand de vélos indépendant à Lünen. Notre sélection comprend des vélos d'occasion certifiés et des vélos neufs — pour chaque usage et chaque budget.",
    aboutMission:
      'Notre mission : rendre la mobilité de qualité accessible — de manière durable, honnête et personnelle.',
    openingHours: "Heures d'ouverture",
    findUs: 'Comment nous trouver',

    contactLabel: 'CONTACT',
    contactTitle: 'Parlons ensemble.',
    contactSub:
      'Nous serons ravis de vous conseiller — en personne ou par téléphone.',
    phone: 'Téléphone',
    email: 'E-mail',
    address: 'Adresse',
    visitUs: 'Rendez-nous visite',

    footerTagline: "Vélos neufs & d'occasion à Lünen.",
    quickLinks: 'Navigation',
    legalNotice: 'Mentions légales',
    privacy: 'Confidentialité',
    warrantyTerms: 'Conditions de garantie',
    terms: 'CGV',
    allRights: 'Tous droits réservés.',

    // Warranty Page
    warrantyPageLabel: 'JURIDIQUE',
    warrantyPageTitle: 'Conditions de garantie',
    warrantyNewTitle: 'Vélos neufs',
    warrantyNewText:
      "Ce vélo est un produit neuf et est soumis à la garantie légale de 2 ans. La facture est fournie. Le vendeur garantit que le vélo est exempt de défauts lors de la remise. L'acheteur a le droit de retourner le vélo dans les 3 jours sans donner de raison, à condition que le vélo soit retourné complet et en bon état.",
    warrantyUsedTitle: "Vélos d'occasion",
    warrantyUsedText:
      '3 mois de garantie sur : chaîne, vitesses, dérailleur, dynamo, pédales et freins hydrauliques.',
    warrantyRepairNote:
      'Les réparations sous garantie doivent être effectuées exclusivement par Karaarslan Bike.',
    warrantyExcludedTitle: 'Exclus de la garantie',
    warrantyExcludedItems:
      'Pneus, chambres à air, plaquettes de frein, lampes. Également exclus : dommages causés par des accidents ou une utilisation inappropriée.',
    warrantyReturnTitle: 'Droit de retour',
    warrantyReturnText: 'Dans les 3 jours ouvrables.',

    loading: 'Chargement...',
    error: 'Une erreur est survenue.',
    noResults: 'Aucun résultat.',
    categories: 'Catégories',
    ourShowroom: 'Showroom',
    conditionNew: 'Neuf',
    conditionUsed: 'Occasion',
    conditionLikeNew: 'Rénové',
    contactEmailHint: 'Nous répondons sous 24 heures',
    contactKaHint: 'Voir toutes nos offres sur Kleinanzeigen',

    testimonialsLabel: 'TÉMOIGNAGES',
    testimonialsTitle: 'Ce que disent nos clients',
    testimonialsSub:
      'Plus de 500 clients satisfaits à Lünen nous font confiance',

    repairLabel: 'ATELIER',
    repairTitle: 'Nos réparations',
    repairSub: 'Aperçu de notre atelier de réparation de vélos professionnel',

    faqLabel: 'QUESTIONS FRÉQUENTES',
    faqTitle: 'Questions & Réponses',
    faqSub: 'Tout ce que vous devez savoir sur notre service.',
    faq1Q: "Puis-je essayer un vélo avant de l'acheter ?",
    faq1A:
      "Oui ! Passez simplement pendant nos heures d'ouverture — pas de rendez-vous nécessaire.",
    faq2Q: "Offrez-vous une garantie sur les vélos d'occasion ?",
    faq2A:
      "Chaque vélo d'occasion est vérifié techniquement. 3 jours pour retourner, 3 mois de garantie sur l'occasion, 24 mois sur le neuf.",
    faq3Q: 'Comment puis-je payer ?',
    faq3A: 'Espèces, carte bancaire, virement et PayPal.',
    faq4Q: 'Réparez-vous aussi les vélos ?',
    faq4A:
      "Oui : contrôle gratuit et réparations sur demande (hors VAE et vélos de route). Prévenez-nous de préférence par WhatsApp.",
    faq5Q: 'Où vous trouver ?',
    faq5A:
      "Alstedder Straße 5, 44534 Lünen. Passez simplement pendant les heures d'ouverture — pas de rendez-vous nécessaire.",

    // WhatsApp Contact
    whatsappTitle: 'Contacter le vendeur',
    whatsappPlaceholder: 'Votre question ou message...',
    whatsappSend: 'Envoyer via WhatsApp',
    whatsappInterested: 'Je suis intéressé(e) par ce vélo :',
    whatsappQuestion: 'Ma question :',

    // Ankauf
    ankaufTitle: 'Vendre votre vélo ?',
    ankaufDesc:
      "Nous achetons votre vélo d'occasion ! Envoyez-nous simplement des photos et votre prix souhaité via WhatsApp.",
    ankaufCta: 'Envoyer une offre',
    ankaufHint: 'Photos + prix souhaité via WhatsApp',
    reviewTitle: 'Satisfait de notre service? Laissez un avis!',
    reviewDesc:
      'Votre avis Google nous aide ainsi que les autres clients. Merci!',
    reviewCta: 'Écrire un avis Google',
    reviewCountLabel: 'Avis',
    ankaufMessage:
      'Bonjour, je souhaite vendre mon vélo.\n\nMarque/Modèle :\nÉtat :\nPrix souhaité :\n\n(Veuillez joindre des photos)',

    // About page extended
    aboutBadge: 'Entreprise familiale depuis 2021',
    aboutHeadline: 'Plus que de simples vélos.',
    aboutHeadlineAccent: 'Une passion.',
    aboutIntroText:
      "Ce qui a commencé comme une modeste idée est devenu un lieu où des personnes de tous âges trouvent leur vélo idéal. En tant que petite entreprise familiale à Lünen, nous croyons que chaque vélo raconte une histoire — et que chacun mérite la liberté d'écrire la sienne sur deux roues.",
    aboutFeatureInvoice: 'Facture & contrat de vente',
    aboutFeatureTrust: 'Confiance & Qualité',
    aboutQuote:
      "Chaque vélo que nous vendons apporte de la joie — et c'est la plus belle récompense.",
    aboutQuoteAuthor: '— La famille derrière Karaarslan Bike',
    aboutMetaTitle: 'À propos — Karaarslan Bike | Votre marchand de vélos',
    aboutMetaDescription:
      "Découvrez Karaarslan Bike. Honnête, durable, personnel — votre marchand de vélos local à Lünen pour vélos neufs et d'occasion.",

    // Brands
    brandsLabel: 'MARQUES',
    brandsTitle: 'Nos marques — Neufs & Occasion',
    brandsIntro:
      'Dans notre magasin, nous proposons une sélection soigneusement choisie de vélos. Veuillez noter : nous ne sommes pas un revendeur officiel de toutes les marques, mais nous vendons des vélos provenant de sources légales.',
    brandsNewTitle: 'Vélos neufs',
    brandVictoriaDesc: 'Vélos de ville robustes et élégants',
    brandConwayDesc: 'Performance fiable pour VTT et vélos urbains',
    brandBikestarDesc: 'Vélos pour enfants et adolescents',
    brandPyroDesc: 'Vélos de sport légers et rapides',
    brandXtractDesc: 'Modèles fonctionnels et abordables',
    brandsUsedTitle: "Vélos d'occasion",
    brandsUsedDesc:
      "Nous proposons des vélos d'occasion de marques connues. Ces vélos proviennent directement de particuliers ou d'autres sources légales.",
    brandsAndMore: "et bien d'autres",
    brandsDisclaimerLabel: 'Remarque :',
    brandsDisclaimer:
      'Nous utilisons les noms de marques pour décrire les produits. Sans partenariat autorisé, nous ne pouvons pas offrir de garantie officielle ou de services des fabricants.',

    // Days (full)
    monday: 'Lundi',
    tuesday: 'Mardi',
    wednesday: 'Mercredi',
    thursday: 'Jeudi',
    friday: 'Vendredi',
    saturday: 'Samedi',
    sunday: 'Dimanche',
    closed: 'Fermé',
    restDay: 'Fermé',
    openGoogleMaps: 'Ouvrir Google Maps',

    // Fermeture annuelle
    holidayLabel: 'Congés annuels',
    holidayClosedNow: 'Nous sommes en congés du {from} au {to} — le magasin reste fermé.',
    holidayClosedSoon: 'Notre magasin sera fermé pour congés annuels du {from} au {to}.',
    holidayClosedRange: 'Fermé du {from} au {to}',
    holidayReopen: 'Nous vous accueillons à nouveau {weekday} {reopen}.',
    holidayContactHint:
      'Nous répondrons aux messages WhatsApp et aux e-mails dès notre retour.',
    newYearGreeting: 'Nous vous souhaitons une bonne et heureuse année 2027 !',

    // Days (short)
    monShort: 'Lu',
    tueShort: 'Ma',
    wedShort: 'Me',
    thuShort: 'Je',
    friShort: 'Ve',
    satShort: 'Sa',
    sunShort: 'Di',

    // Contact extended
    contactWhatsappHint: 'Écrire directement',
    contactMetaTitle: 'Contact — Karaarslan Bike | Adresse & Horaires',
    contactMetaDescription:
      'Karaarslan Bike ✓ Alstedder Straße 5, Lünen ✓ Lun–Sam 11h–17h30 ✓ WhatsApp: +49 163 7390 301 ✓ Sans rendez-vous — venez nous rendre visite !',

    // Home trust badges
    trustBadgeSince: 'Depuis 2020 à Lünen',
    trustBadgeCustomers: '500+ clients satisfaits',
    ariaStarsRating: '5 étoiles sur 5',

    // Showroom filters
    filterCondition: 'État',
    filterCategory: 'Catégorie',
    filterTireSize: 'Taille de pneu (pouces)',
    filterGears: 'Vitesses',
    gearsUnit: 'vitesses',
    filterFrameSize: 'Taille de cadre',
    showroomMetaTitle: 'Acheter vélo Lünen | Showroom | Karaarslan Bike',
    showroomMetaDescription:
      "Achetez des vélos neufs et d'occasion à Lünen ✓ 100+ vélos certifiés ✓ Ville, Trekking, VTT, VAE ✓ 3 mois de garantie ✓ Disponibles immédiatement.",

    // Showroom detail
    detailMetaDescSuffix:
      'Voir maintenant chez Karaarslan Bike à 44534 Lünen.',
    bikeFallbackCategory: 'Vélo',

    // Footer
    legalLabel: 'Mentions légales',
    languageLabel: 'Langue',

    // Bike card
    bikeAltSuffix: ' — Vélo chez Karaarslan Bike',

    // Category translations
    catDamen: 'Vélos femmes',
    catHerren: 'Vélos hommes',
    catKinder: 'Vélos enfants',
    catZubehoer: 'Accessoires',
    catEBike: 'Vélos électriques',
    catTrekking: 'Vélos trekking',
    catMountain: 'VTT',
    catCity: 'Vélos de ville',
    catRennrad: 'Vélos de course',
    catSonstige: 'Autres vélos',

    // Accessories page
    accessoriesMetaTitle:
      'Accessoires vélo Lünen | Casques, Sacoches & Antivols | Karaarslan Bike',
    accessoriesMetaDescription:
      'Achetez des accessoires vélo à Lünen ✓ Casques, sacoches, antivols, éclairage & plus ✓ En magasin — Alstedder Straße 5, 44534 Lünen.',
    accessoriesTitle: 'Accessoires',
    accessoriesSub: 'Sacoches, casques, antivols et plus pour votre vélo.',
    accessoriesNoItems: 'Aucun accessoire disponible pour le moment.',
    accessoriesAllCategories: 'Toutes les catégories',
    accessoriesViewDetails: 'Voir les détails',
    accessoriesBrand: 'Marque',
    accessoriesPriceOnRequest: 'Prix sur demande',

    // Neue Fahrräder
    neueFahrraeder: 'Vélos neufs',
    neueFahrraederMetaTitle:
      'Acheter vélos neufs à Lünen | City, Trekking, VAE | Karaarslan Bike',
    neueFahrraederMetaDescription:
      'Achetez des vélos neufs à Lünen ✓ Vélos de ville, trekking, VTT & VAE ✓ 2 ans de garantie ✓ En stock immédiatement ✓ Prix honnêtes. Karaarslan Bike.',
    neueFahrraederTitle: 'Vélos neufs',
    neueFahrraederSub: 'Vélos neufs avec 2 ans de garantie magasin.',
    neueFahrraederBrand: 'Marque',
    neueFahrraederModel: 'Modèle',
    neueFahrraederColor: 'Couleur',
    neueFahrraederFrameSize: 'Taille du cadre',
    neueFahrraederWheelSize: 'Taille des pneus',
    neueFahrraederGears: 'Vitesses',
    neueFahrraederCondition: 'État',
    neueFahrraederWarranty: '2 ans de garantie',
    neueFahrraederBackToList: 'Retour à la liste',
    neueFahrraederNoItems: 'Aucun vélo neuf disponible actuellement.',
    neueFahrraederContactUs: 'Contactez-nous',
    neueFahrraederInterested: 'Intéressé par ce vélo ?',

    // Ratgeber / Blog
    ratgeberNav: 'Guide',
    ratgeberLabel: 'Savoir & Conseils',
    ratgeberTitle: 'Guide Vélo',
    ratgeberSub:
      "Conseils, checklists et tout ce qu'il faut savoir sur les vélos — par votre vélociste à Lünen.",
    ratgeberMetaTitle:
      'Guide Vélo Lünen — Conseils & Astuces | Karaarslan Bike',
    ratgeberMetaDescription:
      "Guides d'achat vélo, conseils de taille et itinéraires cyclables à Lünen. Expertise de votre vélociste local — Karaarslan Bike.",
    ratgeberReadMore: 'Lire la suite',
    ratgeberReadTime: 'de lecture',
    ratgeberTip: 'Conseil de Karaarslan Bike',
    ratgeberTldr: 'Résumé',
    ratgeberRelated: 'Autres guides',
    ratgeberBackToList: 'Retour aux guides',
    faqMetaTitle:
      'FAQ — Magasin vélo Lünen | Questions fréquentes | Karaarslan Bike',
    faqMetaDescription:
      "Questions fréquentes sur l'achat de vélos à Lünen : garantie, VAE, essais, horaires, tarifs. Répondu par Karaarslan Bike.",
    garantieMetaTitle: 'Conditions de garantie — Karaarslan Bike',
    garantieMetaDescription:
      "Conditions de garantie pour les vélos neufs et d'occasion chez Karaarslan Bike. 2 ans pour les neufs, 3 mois pour les occasions.",
    impressumMetaTitle: 'Mentions légales — Karaarslan Bike',
    impressumMetaDescription:
      'Mentions légales et informations juridiques de Karaarslan Bike conformément au § 5 TMG.',
    datenschutzMetaTitle: 'Politique de confidentialité — Karaarslan Bike',
    datenschutzMetaDescription:
      'Politique de confidentialité de Karaarslan Bike. Informations sur le traitement de vos données personnelles.',
    faqCtaText: 'Encore des questions ? Contactez-nous !',
    faqCtaButton: 'Nous contacter',
    faqQ1: 'Où acheter un vélo à Lünen ?',
    faqA1:
      'Chez Karaarslan Bike, Alstedder Straße 5, 44534 Lünen. Plus de 100 vélos neufs et occasion en stock — venez sans rendez-vous.',
    faqQ2: "Puis-je essayer un vélo avant l'achat ?",
    faqA2:
      "Oui ! Tous les vélos peuvent être testés pendant nos heures d'ouverture — sans rendez-vous.",
    faqQ3: "Offrez-vous une garantie sur les vélos d'occasion ?",
    faqA3:
      "Chaque vélo d'occasion est contrôlé. Vous bénéficiez de 3 jours de droit de retour et 3 mois de garantie. Les vélos neufs ont 24 mois de garantie.",
    faqQ4: "Combien coûte un vélo d'occasion ?",
    faqA4:
      "Les vélos d'occasion commencent à env. 80 €. Les VAE d'occasion à env. 800 €.",
    faqQ5: "Avez-vous des VAE d'occasion ?",
    faqA5:
      "Oui, nous proposons des VAE d'occasion contrôlés avec état de batterie documenté et garantie.",
    faqQ6: 'Quels modes de paiement acceptez-vous ?',
    faqA6: 'Espèces, carte bancaire, carte de crédit, PayPal et virement.',
    faqQ7: 'Rachetez-vous des vélos ?',
    faqA7: 'Oui, nous rachetons les vélos en bon état à des prix justes.',
    faqQ8: 'Quels types de vélos proposez-vous ?',
    faqA8:
      'Vélos de ville, trekking, VTT, VAE, vélos enfants, hollandais et vélos de route — neufs et occasion.',
    faqQ9: 'Quels sont vos horaires ?',
    faqA9:
      'Du lundi au jeudi : 09:00–18:00. Vendredi : 09:00–13:00 & 15:00–18:00. Samedi : 09:00–18:00. Dimanche et jours fériés : fermé.',
    faqQ10: 'Puis-je faire reprendre mon ancien vélo ?',
    faqA10:
      'Oui, une reprise est possible au cas par cas. Contactez-nous — nous trouverons une solution.',

    svcRepairBadge: 'Service',
    svcRepairTitle: 'Réparation de vélos',
    svcRepairSub:
      'Entretien & réparation professionnels – rapide, fiable, juste.',
    svcRepairItem1: 'Freins, Vitesses, Pneus',
    svcRepairItem2: 'Inspection complète',
    svcRepairItem3: 'Diagnostic & entretien E-Bike',
    svcRepairItem4: 'Pièces détachées en stock',
    svcRepairCta: 'Prendre rendez-vous',
    svcRepairWaCta: 'Réserver via WhatsApp',
    svcAngeboteBadge: 'Vélos neufs',
    svcAngeboteTitle: 'Vélos neufs',
    svcAngeboteSub:
      'Vélos neufs de marque avec 2 ans de garantie revendeur – depuis Lünen.',
    svcAngeboteCta: 'Tous les vélos neufs',

    cityWarrantyIncl: 'Garantie incl.',
    cityMin: 'min.',
    cityDirectionsFrom: 'Itinéraire depuis',
    cityOpenMap: "Ouvrir l'itinéraire dans Google Maps →",
    cityViewShowroom: 'Voir le showroom',
    footerLocations: 'Emplacements',

    relatedBikes: 'Vélos similaires',
    blogCta1: "Acheter un vélo d'occasion — Conseils & Checklist",
    blogCta2: 'Quel vélo me convient?',
    blogCta3: 'Révision vélo — Combien ça coûte?',
    navUsedBikes: "Vélos d'occasion",
    lifeLabel: 'EN ROUTE',
    lifeTitle: 'En selle — autour de Lünen.',
    lifeSub: 'Balade en famille le long de la Lippe, trajet vers Dortmund ou sortie du soir : nous avons le bon vélo pour chaque moment.',
    navSizeGuide: 'Quelle taille de vélo ?',
    navKidsAge: 'Vélo enfant selon l’âge',
    guideLinksLabel: 'Guides :',
    navXmasGift: 'Vélo cadeau de Noël',
    xmasTeaserLabel: 'NOËL & NOUVEL AN',
    xmasTeaserTitle: 'Un vélo sous le sapin ?',
    xmasTeaserText: 'Vélo enfant, vélo électrique ou accessoires : nos idées cadeaux de Noël — neuf et occasion, conseil personnalisé à Lünen.',
    xmasTeaserCta: 'Voir les idées cadeaux',
  },

  tr: {
    metaTitle: "Lünen'da Bisiklet Al | Karaarslan Bike",
    metaDescription:
      "Lünen-Alstedde'de bisiklet mağazanız ✓ Yeni & ikinci el bisiklet ✓ 3 ay garanti ✓ Randevu gerekmez — Alstedder Straße 5, Lünen!",

    home: 'Ana Sayfa',
    showroom: 'Showroom',
    accessories: 'Aksesuar',
    about: 'Hakkımızda',
    contact: 'İletişim',

    heroH1: "Lünen'da Bisikletler — yeni & ikinci el.",
    heroSub:
      "Lünen'da yeni ve kontrol edilmiş ikinci el bisikletler — adil fiyat, sürdürülebilir bakım, kişisel danışmanlık.",
    ctaPrimary: 'Yeni Bisikletleri Keşfet',
    ctaSecondary: "Showroom'u Gör",

    valueLabel: 'NEDEN BİZ',
    valueTitle: 'Sıradan bir bisiklet dükkanından fazlası.',
    value1Title: 'Kontrol Edilmiş Kalite',
    value1Desc:
      'Her ikinci el bisiklet, çok aşamalı bir kontrol ve yenileme sürecinden geçer.',
    value2Title: 'Adil Fiyatlar',
    value2Desc: 'Şeffaf hesaplanmış. Pazarlık yok, sürpriz yok.',
    value3Title: 'Kişisel Danışmanlık',
    value3Desc: 'Size gerçekten uyan bisikleti birlikte buluyoruz.',
    value4Title: 'Sürdürülebilir Hareket',
    value4Desc:
      'İkinci el bisikletler yaşam döngülerini uzatır ve kaynakları korur.',

    showroomLabel: 'SHOWROOM',
    showroomTitle: 'Mevcut Bisikletler.',
    showroomSub: 'Seçkimizi keşfedin — düzenli olarak güncellenir.',
    viewAll: 'Tümünü Gör',
    viewDetails: 'Detaylar',
    newBikes: 'Yeni Bisikletler',
    usedBikes: 'İkinci El',
    allBikes: 'Tüm Bisikletler',

    newBikesLabel: 'YENİ ÜRÜNLER',
    newBikesTitle: 'Yeni bisikletleri keşfedin.',
    newBikesSub: '2 yıl mağaza garantili sıfır bisikletler.',
    browseNewBikes: 'Yeni bisikletleri gör',
    usedBikesLabel: 'KONTROL EDİLMİŞ & HAZIR',
    usedBikesTitle: 'İkinci el bisikletleri keşfedin.',
    usedBikesSub: 'Titizlikle kontrol edilmiş, yenilenmiş ve sürüşe hazır.',
    browseUsedBikes: 'İkinci el bisikletleri gör',

    allCategories: 'Tümü',
    noBikesFound: 'Bu kategoride şu an bisiklet bulunmuyor.',
    searchPlaceholder: 'Marka, tür veya beden ara...',
    priceOnRequest: 'Fiyat sorulacak',
    viewOnKleinanzeigen: "Kleinanzeigen'de Gör",
    lastUpdated: 'Son güncelleme',
    bikesAvailable: 'bisiklet mevcut',
    filterByCategory: 'Kategori',
    sortBy: 'Sırala',
    sortNewest: 'En yeni',
    sortPriceLow: 'Fiyat artan',
    sortPriceHigh: 'Fiyat azalan',
    sortAZ: 'A — Z',
    priceRange: 'Fiyat aralığı',
    allPrices: 'Tüm fiyatlar',
    under500: '500 € altı',
    range500to1000: '500 € — 1.000 €',
    over1000: '1.000 € üzeri',
    filters: 'Filtreler',
    clearFilters: 'Filtreleri temizle',
    showFilters: 'Filtreleri göster',
    hideFilters: 'Filtreleri gizle',

    description: 'Açıklama',
    price: 'Fiyat',
    category: 'Kategori',
    location: 'Konum',
    photos: 'Fotoğraflar',
    backToShowroom: "Showroom'a Dön",

    trustLabel: 'KALİTE',
    trustTitle: 'Güvenebileceğiniz kalite.',
    trustSub:
      "Karaarslan Bike'daki her bisiklet, showroom'a çıkmadan önce titizlikle kontrol edilir.",
    trust1: 'Tüm güvenlik bileşenlerinin teknik kontrolü',
    trust2: 'Profesyonel yenileme ve kapsamlı temizlik',
    trust3: 'Adil değerleme ve şeffaf fiyatlandırma',
    trust4: 'Garanti: 24 ay (yeni) / 3 ay (ikinci el)',

    storyLabel: 'HİKAYEMİZ',
    storyTitle: 'Bisiklet tutkusuyla.',
    storyText:
      'Karaarslan Bike, iyi bisikletlerin pahalı olması gerekmediği ve her bisikletin ikinci bir şansı hak ettiği inancıyla kuruldu.',
    storyValue1Title: 'Sürdürülebilirlik',
    storyValue1Desc:
      'Yenilediğimiz her ikinci el bisiklet, daha az atık ve daha fazla mobilite demek.',
    storyValue2Title: 'Topluluk',
    storyValue2Desc: 'Bütçe ne olursa olsun insanları bisiklete bindiriyoruz.',
    storyValue3Title: 'Zanaatkarlık',
    storyValue3Desc:
      'Mekanik tutku ile buluşur. Her bisiklet özenle ele alınır.',

    galleryLabel: 'DÜKKAN',
    galleryTitle: "Karaarslan Bike'tan kareler.",
    gallerySub:
      "Lünen'daki dükkânımıza göz atın — bir sonraki bisikletiniz sizi burada bekliyor.",

    bikeCheckLabel: 'SERVİS',
    bikeCheckTitle: 'Ücretsiz Bisiklet Kontrolü!',
    bikeCheckSub:
      'Tamir sadece istek üzerine — adil fiyatlar, şeffaf danışmanlık.',
    bikeCheckFreeTitle: 'Ücretsiz Kontrol',
    bikeCheckBrakeCheck: 'Fren kontrolü',
    bikeCheckGearTest: 'Vites testi',
    bikeCheckTireChain: 'Lastik & zincir kontrolü',
    bikeCheckLightCheck: 'Aydınlatma kontrolü',
    bikeCheckReflectorCheck: 'Reflektör & görünürlük',
    bikeCheckBellCheck: 'Zil & korna kontrolü',
    bikeCheckSafetyCheck: 'Genel güvenlik kontrolü',
    bikeCheckRepairTitle: 'İsteğe Bağlı Servis',
    bikeCheckBrakeAdjust: 'Fren ayarı',
    bikeCheckChainCassette: 'Zincir & kaset değişimi',
    bikeCheckGearAdjust: 'Vites ayarı',
    bikeCheckTireService: 'Lastik servisi',
    bikeCheckCableReplace: 'Bowden teli değişimi',
    bikeCheckBottomBracket: 'Orta göbek bakımı',
    bikeCheckSpokeRepair: 'Jant teli onarımı & merkezleme',
    bikeCheckLightInstall: 'Aydınlatma montajı',
    bikeCheckPedalReplace: 'Pedal değişimi',
    bikeCheckNote: 'Sadece normal bisikletler için',
    bikeCheckExclusion: 'E-Bike ve yarış bisikleti hariç',
    bikeCheckNoLiability: 'Tamir için sorumluluk kabul edilmez',
    bikeCheckFairPrices: 'Adil fiyatlar — Şeffaf danışmanlık.',

    ctaSectionTitle: 'Bir sonraki maceranıza hazır mısınız?',
    ctaSectionSub:
      "Showroom'umuzu ziyaret edin veya güncel seçkimize online göz atın.",
    ctaSectionButton: 'Bisiklet Bul',
    heroEyebrow: "Lünen'de bisiklet mağazası & atölye",
    catLabel: 'ÜRÜNLER',
    catTitle: 'Her yol için doğru bisiklet.',
    catSub: 'Günlük bisikletten e-bisiklete — kontrol edilmiş, ayarlanmış ve hemen sürüşe hazır.',
    catCta: "Showroom'da gör",
    ctaWhatsapp: "WhatsApp'tan yaz",
    ctaRoute: 'Yol tarifi al',

    aboutLabel: 'HAKKIMIZDA',
    aboutTitle: 'Biz kimiz.',
    aboutText:
      "Lünen'da bağımsız bir bisiklet satıcısıyız. Seçkimiz kontrol edilmiş ikinci el bisikletler ve özenle seçilmiş yeni bisikletlerden oluşur — her kullanım amacı ve bütçe için.",
    aboutMission:
      'Misyonumuz: Kaliteli mobiliteyi erişilebilir kılmak — sürdürülebilir, adil ve kişisel.',
    openingHours: 'Çalışma Saatleri',
    findUs: 'Bizi Bulun',

    contactLabel: 'İLETİŞİM',
    contactTitle: 'Bizimle konuşun.',
    contactSub:
      'Size yardımcı olmaktan memnuniyet duyarız — mağazamızda veya telefonla.',
    phone: 'Telefon',
    email: 'E-posta',
    address: 'Adres',
    visitUs: 'Bizi Ziyaret Edin',

    footerTagline: "Lünen'da yeni & ikinci el bisikletler.",
    quickLinks: 'Navigasyon',
    legalNotice: 'Yasal Bildirim',
    privacy: 'Gizlilik',
    warrantyTerms: 'Garanti Şartları',
    terms: 'Şartlar',
    allRights: 'Tüm hakları saklıdır.',

    // Warranty Page
    warrantyPageLabel: 'YASAL',
    warrantyPageTitle: 'Garanti Şartları',
    warrantyNewTitle: 'Yeni Bisikletler',
    warrantyNewText:
      'Bu bisiklet yeni üründür ve yasal 2 yıllık garanti kapsamındadır. Fatura dahildir. Satıcı, bisikletin teslim anında kusursuz olduğunu garanti eder. Alıcı, bisikletin eksiksiz ve hasarsız olarak iade edilmesi koşuluyla, 3 gün içinde sebep göstermeksizin bisikleti iade etme hakkına sahiptir.',
    warrantyUsedTitle: 'İkinci El Bisikletler',
    warrantyUsedText:
      '3 ay garanti: zincir, vites, aktarıcı, dinamo, pedallar ve hidrolik frenler.',
    warrantyRepairNote:
      'Garanti kapsamındaki onarımlar yalnızca Karaarslan Bike tarafından yapılmalıdır.',
    warrantyExcludedTitle: 'Garanti Dışı',
    warrantyExcludedItems:
      'Lastikler, iç lastikler, fren balataları, lambalar. Ayrıca kapsam dışı: kaza veya uygunsuz kullanımdan kaynaklanan hasarlar.',
    warrantyReturnTitle: 'İade Hakkı',
    warrantyReturnText: '3 iş günü içinde.',

    loading: 'Yükleniyor...',
    error: 'Bir hata oluştu.',
    noResults: 'Sonuç bulunamadı.',
    categories: 'Kategoriler',
    ourShowroom: 'Showroom',
    conditionNew: 'Yeni',
    conditionUsed: 'İkinci El',
    conditionLikeNew: 'Yenilenmiş',
    contactEmailHint: '24 saat içinde yanıt veriyoruz',
    contactKaHint: "Tüm ilanlarımızı Kleinanzeigen'de görün",

    testimonialsLabel: 'MÜŞTERİ YORUMLARI',
    testimonialsTitle: 'Müşterilerimiz ne diyor',
    testimonialsSub: "Lünen'da 500'den fazla memnun müşteri bize güveniyor",

    repairLabel: 'ATÖLYE',
    repairTitle: 'Tamir Çalışmalarımız',
    repairSub: 'Profesyonel bisiklet atölyemizden görüntüler',

    faqLabel: 'SIK SORULAN SORULAR',
    faqTitle: 'Sorular & Cevaplar',
    faqSub: 'Hizmetimiz hakkında bilmeniz gereken her şey.',
    faq1Q: 'Satın almadan önce bisikleti test edebilir miyim?',
    faq1A: 'Evet! Açılış saatlerinde gelin — randevu gerekmiyor.',
    faq2Q: 'İkinci el bisikletlerde garanti var mı?',
    faq2A:
      'Her ikinci el bisiklet teknik olarak kontrol edilir. 3 gün iade hakkı, ikinci el için 3 ay garanti, yeni için 24 ay garanti.',
    faq3Q: 'Nasıl ödeme yapabilirim?',
    faq3A: 'Nakit, banka kartı, havale ve PayPal.',
    faq4Q: 'Bisiklet tamiri de yapıyor musunuz?',
    faq4A:
      "Evet: ücretsiz bisiklet kontrolü ve isteğe bağlı tamir (e-bisiklet ve yol bisikleti hariç). Önceden WhatsApp'tan haber vermeniz en iyisi.",
    faq5Q: 'Sizi nerede bulabilirim?',
    faq5A:
      'Alstedder Straße 5, 44534 Lünen. Açılış saatlerinde gelin — randevu gerekmiyor.',

    // WhatsApp Contact
    whatsappTitle: 'Satıcıyla İletişime Geç',
    whatsappPlaceholder: 'Sorunuzu veya mesajınızı yazın...',
    whatsappSend: 'WhatsApp ile Gönder',
    whatsappInterested: 'Bu bisikletle ilgileniyorum:',
    whatsappQuestion: 'Sorum:',

    // Ankauf
    ankaufTitle: 'Bisikletinizi satmak mı istiyorsunuz?',
    ankaufDesc:
      'İkinci el bisikletinizi satın alıyoruz! Bize WhatsApp üzerinden fotoğraf ve istediğiniz fiyatı gönderin.',
    ankaufCta: 'Teklif gönder',
    ankaufHint: 'Fotoğraf + istenen fiyat WhatsApp ile',
    reviewTitle: 'Bizi beğendiniz mi? Değerlendirin!',
    reviewDesc:
      'Google değerlendirmeniz bize ve diğer müşterilere yardımcı olur. Teşekkürler!',
    reviewCta: 'Google Değerlendirmesi Yaz',
    reviewCountLabel: 'Değerlendirme',
    ankaufMessage:
      'Merhaba, bisikletimi satmak istiyorum.\n\nMarka/Model:\nDurum:\nİstenen fiyat:\n\n(Lütfen fotoğraf ekleyin)',

    // About page extended
    aboutBadge: "2021'den beri aile işletmesi",
    aboutHeadline: 'Bisikletten fazlası.',
    aboutHeadlineAccent: 'Bir tutku.',
    aboutIntroText:
      "Mütevazı bir fikirle başlayan şey, bugün her yaştan insanın mükemmel bisikletini bulduğu bir yer haline geldi. Lünen'daki küçük bir aile işletmesi olarak, her bisikletin bir hikaye anlattığına ve herkesin iki tekerlek üzerinde kendi hikayesini yazma özgürlüğünü hak ettiğine inanıyoruz.",
    aboutFeatureInvoice: 'Fatura & Satış Sözleşmesi',
    aboutFeatureTrust: 'Güven & Kalite',
    aboutQuote:
      'Sattığımız her bisiklet mutluluk getiriyor — ve bu en güzel ödül.',
    aboutQuoteAuthor: "— Karaarslan Bike'un arkasındaki aile",
    aboutMetaTitle: 'Hakkımızda — Karaarslan Bike | Bisiklet Mağazanız',
    aboutMetaDescription:
      "Karaarslan Bike'u tanıyın. Adil, sürdürülebilir, kişisel — Lünen'daki yerel bisiklet mağazanız.",

    // Brands
    brandsLabel: 'MARKALAR',
    brandsTitle: 'Markalarımız — Yeni & İkinci El',
    brandsIntro:
      'Mağazamızda özenle seçilmiş bir bisiklet yelpazesi sunuyoruz. Lütfen dikkat: tüm markaların resmi satıcısı değiliz, ancak yasal kaynaklardan temin ettiğimiz bisikletleri satıyoruz.',
    brandsNewTitle: 'Yeni Bisikletler',
    brandVictoriaDesc: 'Sağlam ve zarif şehir bisikletleri',
    brandConwayDesc: 'Dağ ve şehir bisikletlerinde güvenilir performans',
    brandBikestarDesc: 'Çocuk ve gençlik bisikletleri',
    brandPyroDesc: 'Hafif ve hızlı spor bisikletleri',
    brandXtractDesc: 'Fonksiyonel ve uygun fiyatlı modeller',
    brandsUsedTitle: 'İkinci El Bisikletler',
    brandsUsedDesc:
      'Tanınmış markaların ikinci el bisikletlerini sunuyoruz. Bu bisikletler doğrudan bireylerden veya diğer yasal kaynaklardan temin edilmektedir.',
    brandsAndMore: 've daha fazlası',
    brandsDisclaimerLabel: 'Not:',
    brandsDisclaimer:
      'Marka adlarını ürünleri tanımlamak için kullanıyoruz. Yetkili ortaklık olmadan üreticilerin resmi garanti veya servis hizmetlerini sunamayız.',

    // Days (full)
    monday: 'Pazartesi',
    tuesday: 'Salı',
    wednesday: 'Çarşamba',
    thursday: 'Perşembe',
    friday: 'Cuma',
    saturday: 'Cumartesi',
    sunday: 'Pazar',
    closed: 'Kapalı',
    restDay: 'Kapalı',
    openGoogleMaps: "Google Maps'i aç",

    // Yıllık izin
    holidayLabel: 'Yıllık İzin',
    holidayClosedNow: '{from} - {to} tarihleri arasında tatildeyiz — dükkânımız kapalıdır.',
    holidayClosedSoon: '{from} - {to} tarihleri arasında yıllık izin nedeniyle kapalıyız.',
    holidayClosedRange: '{from} - {to} kapalı',
    holidayReopen: '{reopen} {weekday} gününden itibaren yeniden hizmetinizdeyiz.',
    holidayContactHint:
      'WhatsApp ve e-posta mesajlarınızı dönüşümüzde yanıtlayacağız.',
    newYearGreeting: 'Yeni yılınızı kutlar, sağlıklı ve mutlu bir 2027 dileriz!',

    // Days (short)
    monShort: 'Pzt',
    tueShort: 'Sal',
    wedShort: 'Çar',
    thuShort: 'Per',
    friShort: 'Cum',
    satShort: 'Cmt',
    sunShort: 'Paz',

    // Contact extended
    contactWhatsappHint: 'Doğrudan yaz',
    contactMetaTitle: 'İletişim — Karaarslan Bike | Adres & Çalışma Saatleri',
    contactMetaDescription:
      'Karaarslan Bike ✓ Alstedder Straße 5, 44534 Lünen ✓ Pzt–Cmt 09:00–18:00 ✓ WhatsApp: +49 163 7390 301 ✓ Randevu gerekmez — bizi ziyaret edin!',

    // Home trust badges
    trustBadgeSince: "2020'den beri Lünen'da",
    trustBadgeCustomers: '500+ memnun müşteri',
    ariaStarsRating: '5 üzerinden 5 yıldız',

    // Showroom filters
    filterCondition: 'Durum',
    filterCategory: 'Kategori',
    filterTireSize: 'Lastik Boyutu (inç)',
    filterGears: 'Vites',
    gearsUnit: 'Vites',
    filterFrameSize: 'Kadro Boyutu',
    showroomMetaTitle:
      "Lünen'da İkinci El & Yeni Bisiklet Al | Showroom | Karaarslan Bike",
    showroomMetaDescription:
      "Lünen'da yeni ve ikinci el bisiklet satın alın ✓ 100+ kontrollü bisiklet ✓ Şehir, Trekking, Dağ, E-bisiklet ✓ 3 ay garanti ✓ Hemen teslim. Karaarslan Bike.",

    // Showroom detail
    detailMetaDescSuffix: "Şimdi 44534 Lünen'daki Karaarslan Bike'da görün.",
    bikeFallbackCategory: 'Bisiklet',

    // Footer
    legalLabel: 'Yasal',
    languageLabel: 'Dil',

    // Bike card
    bikeAltSuffix: " — Karaarslan Bike'da Bisiklet",

    // Category translations
    catDamen: 'Kadın Bisikletleri',
    catHerren: 'Erkek Bisikletleri',
    catKinder: 'Çocuk Bisikletleri',
    catZubehoer: 'Aksesuar',
    catEBike: 'Elektrikli Bisikletler',
    catTrekking: 'Trekking Bisikletleri',
    catMountain: 'Dağ Bisikletleri',
    catCity: 'Şehir Bisikletleri',
    catRennrad: 'Yarış Bisikletleri',
    catSonstige: 'Diğer Bisikletler',

    // Accessories page
    accessoriesMetaTitle:
      'Bisiklet Aksesuarları Lünen | Kask, Çanta & Kilit | Karaarslan Bike',
    accessoriesMetaDescription:
      "Lünen'da bisiklet aksesuarı satın alın ✓ Kask, çanta, kilit, aydınlatma & daha fazlası ✓ Karaarslan Bike — Alstedder Straße 5, 44534 Lünen.",
    accessoriesTitle: 'Aksesuar',
    accessoriesSub: 'Bisikletiniz için çanta, kask, kilit ve daha fazlası.',
    accessoriesNoItems: 'Şu anda mevcut aksesuar bulunmamaktadır.',
    accessoriesAllCategories: 'Tüm Kategoriler',
    accessoriesViewDetails: 'Detayları Gör',
    accessoriesBrand: 'Marka',
    accessoriesPriceOnRequest: 'Fiyat talep üzerine',

    // Neue Fahrräder
    neueFahrraeder: 'Yeni Bisikletler',
    neueFahrraederMetaTitle:
      "Lünen'da Yeni Bisiklet Al | Şehir, Trekking, E-Bisiklet | Karaarslan Bike",
    neueFahrraederMetaDescription:
      "Lünen'da yeni bisiklet satın alın ✓ Şehir, Trekking, Dağ & E-bisiklet ✓ 2 yıl garanti ✓ Stokta & hemen teslim ✓ Uygun fiyat. Karaarslan Bike.",
    neueFahrraederTitle: 'Yeni Bisikletler',
    neueFahrraederSub: '2 yıl mağaza garantili sıfır bisikletler.',
    neueFahrraederBrand: 'Marka',
    neueFahrraederModel: 'Model',
    neueFahrraederColor: 'Renk',
    neueFahrraederFrameSize: 'Kadro Boyutu',
    neueFahrraederWheelSize: 'Tekerlek Boyutu',
    neueFahrraederGears: 'Vites',
    neueFahrraederCondition: 'Durum',
    neueFahrraederWarranty: '2 Yıl Garanti',
    neueFahrraederBackToList: 'Listeye Dön',
    neueFahrraederNoItems: 'Şu anda yeni bisiklet mevcut değil.',
    neueFahrraederContactUs: 'Bize Ulaşın',
    neueFahrraederInterested: 'Bu bisikletle ilgileniyor musunuz?',

    // Ratgeber / Blog
    ratgeberNav: 'Rehber',
    ratgeberLabel: 'Bilgi & İpuçları',
    ratgeberTitle: 'Bisiklet Rehberi',
    ratgeberSub:
      'İpuçları, kontrol listeleri ve bisiklet hakkında bilmeniz gereken her şey.',
    ratgeberMetaTitle: 'Bisiklet Rehberi — İpuçları & Bilgi | Karaarslan Bike',
    ratgeberMetaDescription:
      'Bisiklet rehberi: ikinci el bisiklet alma, kadro boyu hesaplama, e-bisiklet ipuçları ve daha fazlası.',
    ratgeberReadMore: 'Devamını oku',
    ratgeberReadTime: 'okuma',
    ratgeberTip: 'Karaarslan Bike İpucu',
    ratgeberTldr: 'Özet',
    ratgeberRelated: 'İlgili rehberler',
    ratgeberBackToList: 'Tüm rehberlere dön',
    faqMetaTitle:
      'SSS — Lünen Bisiklet Mağazası | Sık Sorulan Sorular | Karaarslan Bike',
    faqMetaDescription:
      "Lünen'da bisiklet alma hakkında sık sorulan sorular: garanti, e-bisiklet, deneme sürüşü, çalışma saatleri, fiyatlar. Karaarslan Bike.",
    garantieMetaTitle: 'Garanti Koşulları — Karaarslan Bike',
    garantieMetaDescription:
      "Karaarslan Bike'da yeni ve ikinci el bisikletler için garanti koşulları. Yeni bisikletlerde 2 yıl, ikinci elde 3 ay garanti.",
    impressumMetaTitle: 'Yasal Bildirim — Karaarslan Bike',
    impressumMetaDescription:
      "Karaarslan Bike'un § 5 TMG uyarınca yasal bilgi ve künye bilgileri.",
    datenschutzMetaTitle: 'Gizlilik Politikası — Karaarslan Bike',
    datenschutzMetaDescription:
      'Karaarslan Bike gizlilik politikası. Kişisel verilerinizin işlenmesi hakkında bilgiler.',
    faqCtaText: 'Başka sorunuz mu var? Bize ulaşın!',
    faqCtaButton: 'İletişime geçin',
    faqQ1: "Lünen'da bisiklet nereden alabilirim?",
    faqA1:
      'Karaarslan Bike, Alstedder Straße 5, 44534 Lünen. 100+ yeni ve ikinci el bisiklet stokta — randevusuz gelin.',
    faqQ2: 'Satın almadan önce bisikleti deneyebilir miyim?',
    faqA2:
      'Evet! Tüm bisikletler çalışma saatlerinde denenebilir — randevu gerekmez.',
    faqQ3: 'İkinci el bisikletlerde garanti var mı?',
    faqA3:
      'Her ikinci el bisiklet teknik kontrolden geçer. 3 gün iade hakkı ve 3 ay garanti. Yeni bisikletlerde 24 ay garanti.',
    faqQ4: 'İkinci el bisiklet ne kadar?',
    faqA4:
      "İkinci el bisikletler yaklaşık 80 €'dan başlar. İkinci el e-bisikletler yaklaşık 800 €'dan.",
    faqQ5: 'İkinci el e-bisikletiniz var mı?',
    faqA5:
      'Evet, belgelenmiş akü durumu ve garantili kontrollü ikinci el e-bisikletler sunuyoruz.',
    faqQ6: 'Hangi ödeme yöntemlerini kabul ediyorsunuz?',
    faqA6: 'Nakit, banka kartı, kredi kartı, PayPal ve havale kabul ediyoruz.',
    faqQ7: 'Bisiklet satın alıyor musunuz?',
    faqA7:
      'Evet, iyi durumda ikinci el bisikletleri adil fiyatla satın alıyoruz.',
    faqQ8: 'Hangi bisiklet tiplerini satıyorsunuz?',
    faqA8:
      'Şehir, trekking, dağ, e-bisiklet, çocuk, Hollanda ve yol bisikletleri — yeni ve ikinci el.',
    faqQ9: 'Çalışma saatleriniz nedir?',
    faqA9:
      'Pazartesi–Perşembe: 09:00–18:00. Cuma: 09:00–13:00 & 15:00–18:00. Cumartesi: 09:00–18:00. Pazar ve tatil günleri: kapalı.',
    faqQ10: 'Eski bisikletimi takas edebilir miyim?',
    faqA10:
      'Evet, bireysel durumlarda takas mümkündür. Bize danışın — bir çözüm buluruz.',

    svcRepairBadge: 'Servis',
    svcRepairTitle: 'Bisiklet Tamiri',
    svcRepairSub: 'Profesyonel bakım & tamir – hızlı, güvenilir, adil.',
    svcRepairItem1: 'Frenler, Vites, Lastik',
    svcRepairItem2: 'Tam Kontrol',
    svcRepairItem3: 'Bisiklet Tanı & Bakım',
    svcRepairItem4: 'Yedek Parça Stokta',
    svcRepairCta: 'Randevu Talep Et',
    svcRepairWaCta: 'WhatsApp ile Randevu',
    svcAngeboteBadge: 'Yeni Bisikletler',
    svcAngeboteTitle: 'Yeni Bisikletler',
    svcAngeboteSub:
      "2 yıl bayi garantili sıfır bisikletler – Lünen'dan direkt.",
    svcAngeboteCta: 'Tüm Yeni Bisikletler',

    cityWarrantyIncl: 'Garanti dahil',
    cityMin: 'dk.',
    cityDirectionsFrom: 'Yol tarifi:',
    cityOpenMap: "Google Maps'ta rotayı aç →",
    cityViewShowroom: "Showroom'u Gör",
    footerLocations: 'Konumlar',

    relatedBikes: 'Benzer Bisikletler',
    blogCta1: 'İkinci El Bisiklet Alma — İpuçları & Kontrol Listesi',
    blogCta2: 'Hangi Bisiklet Bana Uyar?',
    blogCta3: 'Bisiklet Bakımı — Ne Kadara Mal Olur?',
    navUsedBikes: 'İkinci El Bisikletler',
    lifeLabel: 'YOLDA',
    lifeTitle: 'Bisiklete binin — Lünen çevresinde.',
    lifeSub: "Lippe kenarında aile turu, Dortmund'a işe gidiş ya da akşam turu: her an için doğru bisiklet bizde.",
    navSizeGuide: 'Hangi bisiklet boyu uyar?',
    navKidsAge: 'Yaşa göre çocuk bisikleti',
    guideLinksLabel: 'Rehberler:',
    navXmasGift: 'Yılbaşı hediyesi bisiklet',
    xmasTeaserLabel: 'NOEL & YILBAŞI',
    xmasTeaserTitle: 'Yılbaşı ağacının altında bir bisiklet?',
    xmasTeaserText: "Çocuk bisikleti, e-bisiklet ya da aksesuar: yılbaşı hediye fikirlerimiz — yeni ve ikinci el, Lünen'de kişisel danışmanlık.",
    xmasTeaserCta: 'Hediye fikirlerini gör',
  },
  nl: {
    metaTitle: 'Fiets kopen in Lünen | Fietsenwinkel | Karaarslan Bike',
    metaDescription:
      'Fietsenwinkel in Lünen-Alstedde ✓ Fiets kopen ✓ 100+ gecontroleerde fietsen ✓ Stads-, trekking- & e-bikes ✓ 3 maanden garantie. Zonder afspraak — Alstedder Straße 5!',

    home: 'Home',
    showroom: 'Showroom',
    accessories: 'Accessoires',
    about: 'Over ons',
    contact: 'Contact',

    heroH1: 'Fietsen in Lünen — nieuw & tweedehands.',
    heroSub:
      'Fiets kopen in Lünen ✓ Gecontroleerde tweedehands fietsen vanaf €80 ✓ Stads-, trekking- & e-bikes ✓ Dezelfde dag meenemen.',
    ctaPrimary: 'Nieuwe fietsen ontdekken',
    ctaSecondary: 'Showroom bekijken',

    valueLabel: 'WAAROM WIJ',
    valueTitle: 'Meer dan alleen een fietsenwinkel.',
    value1Title: 'Gecontroleerde kwaliteit',
    value1Desc:
      'Elke tweedehands fiets doorloopt een inspectie- en opknapproces in meerdere stappen.',
    value2Title: 'Eerlijke prijzen',
    value2Desc: 'Transparant berekend. Geen onderhandelen, geen kleine lettertjes.',
    value3Title: 'Persoonlijk advies',
    value3Desc: 'Samen vinden we de fiets die écht bij u past.',
    value4Title: 'Duurzaam handelen',
    value4Desc:
      'Tweedehands fietsen verlengen de levensduur en sparen grondstoffen.',

    showroomLabel: 'SHOWROOM',
    showroomTitle: 'Actuele fietsen.',
    showroomSub: 'Ontdek ons aanbod — regelmatig bijgewerkt.',
    viewAll: 'Alles bekijken',
    viewDetails: 'Details',
    newBikes: 'Nieuwe fietsen',
    usedBikes: 'Tweedehands fietsen',
    allBikes: 'Alle fietsen',

    newBikesLabel: 'NIEUW BINNEN',
    newBikesTitle: 'Nieuwe fietsen ontdekken.',
    newBikesSub: 'Fabrieksnieuwe fietsen met 2 jaar winkelgarantie.',
    browseNewBikes: 'Nieuwe fietsen bekijken',
    usedBikesLabel: 'GECONTROLEERD & KLAAR',
    usedBikesTitle: 'Tweedehands fietsen ontdekken.',
    usedBikesSub: 'Zorgvuldig gecontroleerd, opgeknapt en direct rijklaar.',
    browseUsedBikes: 'Tweedehands fietsen bekijken',

    allCategories: 'Alle',
    noBikesFound: 'Momenteel geen fietsen in deze categorie.',
    searchPlaceholder: 'Zoek op merk, type of maat...',
    priceOnRequest: 'Prijs op aanvraag',
    viewOnKleinanzeigen: 'Bekijken op Kleinanzeigen',
    lastUpdated: 'Laatst bijgewerkt',
    bikesAvailable: 'Fietsen beschikbaar',
    filterByCategory: 'Categorie',
    sortBy: 'Sorteren',
    sortNewest: 'Nieuwste eerst',
    sortPriceLow: 'Prijs oplopend',
    sortPriceHigh: 'Prijs aflopend',
    sortAZ: 'A — Z',
    priceRange: 'Prijsklasse',
    allPrices: 'Alle prijzen',
    under500: 'Onder €500',
    range500to1000: '€500 — €1.000',
    over1000: 'Boven €1.000',
    filters: 'Filters',
    clearFilters: 'Filters wissen',
    showFilters: 'Filters tonen',
    hideFilters: 'Filters verbergen',

    description: 'Beschrijving',
    price: 'Prijs',
    category: 'Categorie',
    location: 'Locatie',
    photos: "Foto's",
    backToShowroom: 'Terug naar de showroom',

    trustLabel: 'KWALITEIT',
    trustTitle: 'Kwaliteit waarop u kunt vertrouwen.',
    trustSub:
      'Elke fiets bij Karaarslan Bike wordt zorgvuldig gecontroleerd voordat hij in onze showroom komt.',
    trust1: 'Technische inspectie van alle veiligheidsrelevante onderdelen',
    trust2: 'Professioneel opknappen en grondig reinigen',
    trust3: 'Eerlijke taxatie en transparante prijzen',
    trust4: 'Garantie: 24 maanden (nieuw) / 3 maanden (tweedehands)',

    storyLabel: 'ONS VERHAAL',
    storyTitle: 'Uit passie voor het fietsen.',
    storyText:
      'Karaarslan Bike is opgericht vanuit de overtuiging dat goede fietsen niet duur hoeven te zijn — en dat elke fiets een tweede kans verdient.',
    storyValue1Title: 'Duurzaamheid',
    storyValue1Desc:
      'Elke tweedehands fiets die we opknappen betekent minder afval en meer mobiliteit.',
    storyValue2Title: 'Gemeenschap',
    storyValue2Desc: 'We brengen mensen op de fiets — ongeacht het budget.',
    storyValue3Title: 'Vakmanschap',
    storyValue3Desc:
      'Techniek ontmoet passie. Elke fiets wordt met zorg behandeld.',

    galleryLabel: 'ONZE WINKEL',
    galleryTitle: 'Een kijkje bij Karaarslan Bike.',
    gallerySub:
      'Bekijk onze winkel in Lünen — hier staat uw volgende fiets op u te wachten.',

    bikeCheckLabel: 'SERVICE',
    bikeCheckTitle: 'Gratis fietscheck!',
    bikeCheckSub:
      'Reparaties alleen op verzoek — eerlijke prijzen, transparant advies.',
    bikeCheckFreeTitle: 'Gratis check',
    bikeCheckBrakeCheck: 'Remmen controleren',
    bikeCheckGearTest: 'Versnellingen testen',
    bikeCheckTireChain: 'Banden & ketting controleren',
    bikeCheckLightCheck: 'Verlichting controleren',
    bikeCheckReflectorCheck: 'Reflectoren & zichtbaarheid',
    bikeCheckBellCheck: 'Bel controleren',
    bikeCheckSafetyCheck: 'Algemene veiligheidscontrole',
    bikeCheckRepairTitle: 'Service op verzoek',
    bikeCheckBrakeAdjust: 'Remmen afstellen',
    bikeCheckChainCassette: 'Ketting & cassette vervangen',
    bikeCheckGearAdjust: 'Versnellingen afstellen',
    bikeCheckTireService: 'Bandenservice',
    bikeCheckCableReplace: 'Kabels vervangen',
    bikeCheckBottomBracket: 'Trapas onderhouden',
    bikeCheckSpokeRepair: 'Spaken repareren & wiel richten',
    bikeCheckLightInstall: 'Verlichting monteren',
    bikeCheckPedalReplace: 'Pedalen vervangen',
    bikeCheckNote: 'Alleen voor gewone fietsen',
    bikeCheckExclusion: 'Geen e-bikes, geen racefietsen',
    bikeCheckNoLiability: 'Geen aansprakelijkheid voor reparaties',
    bikeCheckFairPrices: 'Eerlijke prijzen — transparant advies.',

    ctaSectionTitle: 'Klaar voor uw volgende avontuur?',
    ctaSectionSub:
      'Bezoek onze showroom of bekijk ons actuele aanbod online.',
    ctaSectionButton: 'Nu een fiets vinden',
    heroEyebrow: 'Fietsenwinkel & werkplaats in Lünen',
    catLabel: 'ASSORTIMENT',
    catTitle: 'Voor elke weg de juiste fiets.',
    catSub:
      'Van alledaagse fiets tot e-bike — gecontroleerd, afgesteld en direct rijklaar.',
    catCta: 'Bekijken in de showroom',
    ctaWhatsapp: 'Stuur ons een WhatsApp',
    ctaRoute: 'Route plannen',

    aboutLabel: 'OVER ONS',
    aboutTitle: 'Wie wij zijn.',
    aboutText:
      'Wij zijn een onafhankelijke fietshandel in Lünen. Ons assortiment bestaat uit gecontroleerde tweedehands fietsen en geselecteerde nieuwe fietsen — voor elk doel en elk budget.',
    aboutMission:
      'Onze missie: hoogwaardige mobiliteit toegankelijk maken — duurzaam, eerlijk en persoonlijk.',
    openingHours: 'Openingstijden',
    findUs: 'Zo vindt u ons',

    contactLabel: 'CONTACT',
    contactTitle: 'Neem contact op.',
    contactSub: 'We adviseren u graag — persoonlijk in de winkel of telefonisch.',
    phone: 'Telefoon',
    email: 'E-mail',
    address: 'Adres',
    visitUs: 'Kom langs',

    footerTagline: 'Nieuwe & tweedehands fietsen in Lünen.',
    quickLinks: 'Navigatie',
    legalNotice: 'Colofon',
    privacy: 'Privacyverklaring',
    warrantyTerms: 'Garantievoorwaarden',
    terms: 'Algemene voorwaarden',
    allRights: 'Alle rechten voorbehouden.',

    // Warranty Page
    warrantyPageLabel: 'JURIDISCH',
    warrantyPageTitle: 'Garantievoorwaarden',
    warrantyNewTitle: 'Nieuwe fietsen',
    warrantyNewText:
      'Deze fiets is nieuw en valt onder de wettelijke garantie van 2 jaar. De factuur wordt meegeleverd. De verkoper garandeert dat de fiets bij overdracht vrij is van gebreken. De koper heeft het recht de fiets binnen 3 dagen zonder opgave van redenen te retourneren, mits de fiets compleet en onbeschadigd wordt teruggebracht.',
    warrantyUsedTitle: 'Tweedehands fietsen',
    warrantyUsedText:
      '3 maanden garantie op: ketting, versnellingen, achterderailleur, dynamo, pedalen en hydraulische remmen.',
    warrantyRepairNote:
      'Garantiereparaties mogen uitsluitend door Karaarslan Bike worden uitgevoerd.',
    warrantyExcludedTitle: 'Uitgesloten van garantie',
    warrantyExcludedItems:
      'Banden, binnenbanden, remblokken, lampen. Eveneens uitgesloten: schade door ongevallen of onjuist gebruik.',
    warrantyReturnTitle: 'Retourrecht',
    warrantyReturnText: 'Binnen 3 werkdagen.',

    loading: 'Laden...',
    error: 'Er is een fout opgetreden.',
    noResults: 'Geen resultaten.',
    categories: 'Categorieën',
    ourShowroom: 'Showroom',
    conditionNew: 'Nieuw',
    conditionUsed: 'Tweedehands',
    conditionLikeNew: 'Vernieuwd',
    contactEmailHint: 'We antwoorden binnen 24 uur',
    contactKaHint: 'Bekijk al onze advertenties op Kleinanzeigen',

    testimonialsLabel: 'KLANTERVARINGEN',
    testimonialsTitle: 'Wat onze klanten zeggen',
    testimonialsSub: 'Meer dan 500 tevreden klanten in Lünen vertrouwen ons',

    repairLabel: 'WERKPLAATS',
    repairTitle: 'Onze reparaties',
    repairSub: 'Een kijkje in onze professionele fietswerkplaats',

    faqLabel: 'FAQ',
    faqTitle: 'Vragen & antwoorden',
    faqSub: 'Alles wat u over onze service moet weten.',
    faq1Q: 'Kan ik een fiets testen voordat ik hem koop?',
    faq1A:
      'Ja! Kom gewoon langs tijdens onze openingstijden — een afspraak is niet nodig.',
    faq2Q: 'Geeft u garantie op tweedehands fietsen?',
    faq2A:
      'Elke tweedehands fiets wordt technisch gecontroleerd. 3 dagen retourrecht, 3 maanden garantie op tweedehands fietsen, 24 maanden op nieuwe fietsen.',
    faq3Q: 'Hoe kan ik betalen?',
    faq3A: 'Contant, met pinpas, per overschrijving en met PayPal.',
    faq4Q: 'Repareert u ook fietsen?',
    faq4A:
      'Ja: gratis fietscheck en reparaties op verzoek (niet voor e-bikes en racefietsen). Meld u het liefst vooraf via WhatsApp.',
    faq5Q: 'Waar vind ik u?',
    faq5A:
      'Alstedder Straße 5, 44534 Lünen. Kom gewoon langs tijdens de openingstijden — zonder afspraak.',

    whatsappTitle: 'Contact met de verkoper',
    whatsappPlaceholder: 'Uw vraag of bericht...',
    whatsappSend: 'Versturen via WhatsApp',
    whatsappInterested: 'Ik heb interesse in deze fiets:',
    whatsappQuestion: 'Mijn vraag:',

    ankaufTitle: 'Fiets verkopen?',
    ankaufDesc:
      "Wij kopen uw tweedehands fiets! Stuur ons foto's en uw vraagprijs via WhatsApp.",
    ankaufCta: 'Aanbod versturen',
    ankaufHint: "Foto's + vraagprijs via WhatsApp",
    reviewTitle: 'Tevreden? Laat een review achter!',
    reviewDesc: 'Uw Google-review helpt ons en andere klanten. Bedankt!',
    reviewCta: 'Google-review schrijven',
    reviewCountLabel: 'reviews',
    ankaufMessage:
      "Hallo, ik wil graag mijn fiets verkopen.\n\nMerk/model:\nStaat:\nVraagprijs:\n\n(Foto's graag bijvoegen)",

    aboutBadge: 'Familiebedrijf sinds 2021',
    aboutHeadline: 'Meer dan alleen fietsen.',
    aboutHeadlineAccent: 'Een passie.',
    aboutIntroText:
      'Wat begon als een bescheiden idee, is uitgegroeid tot een plek waar mensen van alle leeftijden hun perfecte fiets vinden. Als klein familiebedrijf in Lünen geloven we dat elke fiets een verhaal vertelt — en dat iedereen de vrijheid verdient om zijn eigen verhaal op twee wielen te schrijven.',
    aboutFeatureInvoice: 'Factuur & koopovereenkomst',
    aboutFeatureTrust: 'Vertrouwen & kwaliteit',
    aboutQuote:
      'Elke fiets die we verkopen brengt vreugde — en dat is de mooiste beloning.',
    aboutQuoteAuthor: '— De familie achter Karaarslan Bike',
    aboutMetaTitle: 'Over ons — Karaarslan Bike | Uw fietshandel in Lünen',
    aboutMetaDescription:
      'Maak kennis met Karaarslan Bike. Eerlijk, duurzaam, persoonlijk — uw lokale fietshandel in Lünen voor nieuwe en tweedehands fietsen.',

    brandsLabel: 'MERKEN',
    brandsTitle: 'Onze merken — nieuw & tweedehands',
    brandsIntro:
      'In onze winkel bieden we een zorgvuldig geselecteerd assortiment fietsen. Let op: we zijn niet voor alle merken officieel dealer, maar verkopen fietsen die via legale kanalen zijn verkregen.',
    brandsNewTitle: 'Nieuwe fietsen',
    brandVictoriaDesc: 'Robuuste en elegante stadsfietsen',
    brandConwayDesc: 'Betrouwbare prestaties in mountainbikes en stadsfietsen',
    brandBikestarDesc: 'Kinder- en jeugdfietsen',
    brandPyroDesc: 'Lichte en snelle sportfietsen',
    brandXtractDesc: 'Functionele en betaalbare modellen',
    brandsUsedTitle: 'Tweedehands fietsen',
    brandsUsedDesc:
      'We hebben tweedehands fietsen van bekende merken. Deze komen rechtstreeks van particulieren of uit andere legale bronnen.',
    brandsAndMore: 'en nog veel meer',
    brandsDisclaimerLabel: 'Let op:',
    brandsDisclaimer:
      'We gebruiken merknamen om producten te beschrijven. Zonder geautoriseerd partnerschap kunnen we geen officiële garantie of service van de fabrikant bieden.',

    monday: 'Maandag',
    tuesday: 'Dinsdag',
    wednesday: 'Woensdag',
    thursday: 'Donderdag',
    friday: 'Vrijdag',
    saturday: 'Zaterdag',
    sunday: 'Zondag',
    closed: 'Gesloten',
    restDay: 'Gesloten',
    openGoogleMaps: 'Google Maps openen',

    // Holiday closure
    holidayLabel: 'Vakantiesluiting',
    holidayClosedNow:
      'We zijn met vakantie van {from} tot {to} — de winkel is gesloten.',
    holidayClosedSoon:
      'Onze winkel is wegens vakantie gesloten van {from} tot {to}.',
    holidayClosedRange: 'Gesloten {from} – {to}',
    holidayReopen: 'We zijn er weer voor u op {weekday} {reopen}.',
    holidayContactHint:
      'WhatsApp-berichten en e-mails beantwoorden we zodra we terug zijn.',
    newYearGreeting: 'Wij wensen u een gelukkig en gezond nieuwjaar 2027!',

    monShort: 'Ma',
    tueShort: 'Di',
    wedShort: 'Wo',
    thuShort: 'Do',
    friShort: 'Vr',
    satShort: 'Za',
    sunShort: 'Zo',

    contactWhatsappHint: 'Direct schrijven',
    contactMetaTitle: 'Contact — Karaarslan Bike | Adres & openingstijden',
    contactMetaDescription:
      'Karaarslan Bike ✓ Alstedder Straße 5, 44534 Lünen ✓ Ma–za 9–18 uur ✓ WhatsApp: +49 163 7390 301 ✓ Zonder afspraak — kom gewoon langs!',

    trustBadgeSince: 'Sinds 2020 in Lünen',
    trustBadgeCustomers: '500+ tevreden klanten',
    ariaStarsRating: '5 van de 5 sterren',

    filterCondition: 'Staat',
    filterCategory: 'Categorie',
    filterTireSize: 'Bandenmaat (inch)',
    filterGears: 'Versnellingen',
    gearsUnit: 'versnellingen',
    filterFrameSize: 'Framemaat',
    showroomMetaTitle:
      'Tweedehands fiets kopen in Lünen | Showroom | Karaarslan Bike',
    showroomMetaDescription:
      'Tweedehands & nieuwe fietsen kopen in Lünen ✓ 100+ gecontroleerde fietsen ✓ Stads-, trekking-, mountain- & e-bikes ✓ 3 maanden garantie ✓ Direct rijklaar. Karaarslan Bike.',

    detailMetaDescSuffix: 'Nu bekijken bij Karaarslan Bike in 44534 Lünen.',
    bikeFallbackCategory: 'Fiets',

    legalLabel: 'Juridisch',
    languageLabel: 'Taal',

    bikeAltSuffix: ' — fiets bij Karaarslan Bike',

    catDamen: 'Damesfietsen',
    catHerren: 'Herenfietsen',
    catKinder: 'Kinderfietsen',
    catZubehoer: 'Accessoires',
    catEBike: 'E-bikes',
    catTrekking: 'Trekkingfietsen',
    catMountain: 'Mountainbikes',
    catCity: 'Stadsfietsen',
    catRennrad: 'Racefietsen',
    catSonstige: 'Overige fietsen',

    accessoriesMetaTitle:
      'Fietsaccessoires Lünen | Helmen, tassen & sloten | Karaarslan Bike',
    accessoriesMetaDescription:
      'Fietsaccessoires kopen in Lünen ✓ Helmen, tassen, sloten, verlichting & meer ✓ In de winkel bij Karaarslan Bike — Alstedder Straße 5, 44534 Lünen.',
    accessoriesTitle: 'Accessoires',
    accessoriesSub: 'Tassen, helmen, sloten en meer voor uw fiets.',
    accessoriesNoItems: 'Momenteel geen accessoires beschikbaar.',
    accessoriesAllCategories: 'Alle categorieën',
    accessoriesViewDetails: 'Details bekijken',
    accessoriesBrand: 'Merk',
    accessoriesPriceOnRequest: 'Prijs op aanvraag',

    neueFahrraeder: 'Nieuwe fietsen',
    neueFahrraederMetaTitle:
      'Nieuwe fietsen Lünen | Stads-, trekking- & e-bikes | Karaarslan Bike',
    neueFahrraederMetaDescription:
      'Nieuwe fietsen kopen in Lünen ✓ Stads-, trekking-, mountain- & e-bikes ✓ 2 jaar garantie ✓ Op voorraad & rijklaar ✓ Eerlijke prijzen. Bezoek onze showroom — Karaarslan Bike.',
    neueFahrraederTitle: 'Nieuwe fietsen',
    neueFahrraederSub: 'Fabrieksnieuwe fietsen met 2 jaar winkelgarantie.',
    neueFahrraederBrand: 'Merk',
    neueFahrraederModel: 'Model',
    neueFahrraederColor: 'Kleur',
    neueFahrraederFrameSize: 'Framemaat',
    neueFahrraederWheelSize: 'Wielmaat',
    neueFahrraederGears: 'Versnellingen',
    neueFahrraederCondition: 'Staat',
    neueFahrraederWarranty: '2 jaar garantie',
    neueFahrraederBackToList: 'Terug naar het overzicht',
    neueFahrraederNoItems: 'Momenteel geen nieuwe fietsen beschikbaar.',
    neueFahrraederContactUs: 'Neem contact op',
    neueFahrraederInterested: 'Interesse in deze fiets?',

    // Ratgeber / Blog
    ratgeberNav: 'Gids',
    ratgeberLabel: 'Kennis & tips',
    ratgeberTitle: 'Fietsgids',
    ratgeberSub:
      'Tips, checklists en alles wat u over fietsen moet weten — van uw fietshandel in Lünen.',
    ratgeberMetaTitle:
      'Fietsgids Lünen — tips, checklists & advies | Karaarslan Bike',
    ratgeberMetaDescription:
      'Koopgidsen voor fietsen en fietsroutes rond Lünen. Deskundig advies van uw lokale fietsenwinkel — Karaarslan Bike.',
    ratgeberReadMore: 'Lees meer',
    ratgeberReadTime: 'leestijd',
    ratgeberTip: 'Tip van Karaarslan Bike',
    ratgeberTldr: 'Samenvatting',
    ratgeberRelated: 'Gerelateerde gidsen',
    ratgeberBackToList: 'Terug naar alle gidsen',
    faqMetaTitle:
      'FAQ — Fietsenwinkel Lünen | Veelgestelde vragen | Karaarslan Bike',
    faqMetaDescription:
      'Veelgestelde vragen over fietsen kopen in Lünen: garantie, e-bikes, proefritten, openingstijden, prijzen. Beantwoord door Karaarslan Bike.',
    garantieMetaTitle: 'Garantievoorwaarden — Karaarslan Bike',
    garantieMetaDescription:
      'Garantievoorwaarden voor nieuwe en tweedehands fietsen bij Karaarslan Bike. 2 jaar voor nieuwe fietsen, 3 maanden voor tweedehands fietsen.',
    impressumMetaTitle: 'Colofon — Karaarslan Bike',
    impressumMetaDescription:
      'Colofon en bedrijfsgegevens van Karaarslan Bike volgens § 5 TMG.',
    datenschutzMetaTitle: 'Privacyverklaring — Karaarslan Bike',
    datenschutzMetaDescription:
      'Privacyverklaring van Karaarslan Bike. Informatie over de verwerking van uw persoonsgegevens.',
    faqCtaText: 'Nog vragen? Neem contact met ons op!',
    faqCtaButton: 'Contact opnemen',
    faqQ1: 'Waar kan ik in Lünen een fiets kopen?',
    faqA1:
      'Bij Karaarslan Bike, Alstedder Straße 5, 44534 Lünen. We hebben meer dan 100 nieuwe en tweedehands fietsen op voorraad — kom gewoon langs, zonder afspraak.',
    faqQ2: 'Kan ik een proefrit maken voordat ik koop?',
    faqA2:
      'Ja! Alle fietsen kunnen tijdens onze openingstijden worden getest — een afspraak is niet nodig.',
    faqQ3: 'Geeft u garantie op tweedehands fietsen?',
    faqA3:
      'Elke tweedehands fiets wordt technisch gecontroleerd. U krijgt 3 dagen retourrecht en 3 maanden garantie op alle tweedehands fietsen. Nieuwe fietsen hebben 24 maanden garantie.',
    faqQ4: 'Wat kost een tweedehands fiets?',
    faqA4:
      'Tweedehands fietsen vanaf ca. €80. Tweedehands e-bikes vanaf ca. €800. Alle prijzen zijn eerlijk berekend.',
    faqQ5: 'Heeft u tweedehands e-bikes?',
    faqA5:
      'Ja, we bieden hoogwaardige tweedehands e-bikes met gedocumenteerde accustaat en garantie.',
    faqQ6: 'Welke betaalmethoden accepteert u?',
    faqA6: 'We accepteren contant, pinpas, creditcard, PayPal en overschrijving.',
    faqQ7: 'Koopt u tweedehands fietsen in?',
    faqA7:
      'Ja, we kopen tweedehands fietsen in goede staat in tegen eerlijke prijzen. Breng uw fiets gewoon langs.',
    faqQ8: 'Welke soorten fietsen heeft u?',
    faqA8:
      'Stadsfietsen, trekkingfietsen, mountainbikes, e-bikes, kinderfietsen, omafietsen en racefietsen — zowel nieuw als tweedehands.',
    faqQ9: 'Wat zijn uw openingstijden?',
    faqA9:
      'Maandag t/m donderdag: 09:00–18:00. Vrijdag: 09:00–13:00 & 15:00–18:00. Zaterdag: 09:00–18:00. Zon- en feestdagen: gesloten.',
    faqQ10: 'Kan ik mijn oude fiets inruilen?',
    faqA10:
      'Ja, inruilen is in individuele gevallen mogelijk. Spreek ons gewoon aan — we vinden een oplossing.',

    svcRepairBadge: 'Service',
    svcRepairTitle: 'Fietsreparatie',
    svcRepairSub: 'Professioneel onderhoud & reparaties – snel, betrouwbaar, eerlijk.',
    svcRepairItem1: 'Remmen, versnellingen, banden',
    svcRepairItem2: 'Complete inspectie',
    svcRepairItem3: 'Fietsdiagnose & onderhoud',
    svcRepairItem4: 'Onderdelen op voorraad',
    svcRepairCta: 'Afspraak aanvragen',
    svcRepairWaCta: 'Afspraak via WhatsApp',
    svcAngeboteBadge: 'Nieuwe fietsen',
    svcAngeboteTitle: 'Nieuwe fietsen',
    svcAngeboteSub:
      'Fabrieksnieuwe fietsen met 2 jaar dealergarantie – direct uit Lünen.',
    svcAngeboteCta: 'Alle nieuwe fietsen',

    cityWarrantyIncl: 'Incl. garantie',
    cityMin: 'min.',
    cityDirectionsFrom: 'Route vanaf',
    cityOpenMap: 'Route openen in Google Maps →',
    cityViewShowroom: 'Showroom bekijken',
    footerLocations: 'Locaties',

    relatedBikes: 'Vergelijkbare fietsen',
    blogCta1: 'Tweedehands fiets kopen — tips & checklist',
    blogCta2: 'Welke fiets past bij mij?',
    blogCta3: 'Fietsinspectie — wat kost dat?',
    navUsedBikes: 'Tweedehands fietsen',
    lifeLabel: 'ONDERWEG',
    lifeTitle: 'Op de fiets — rond Lünen.',
    lifeSub: 'Een gezinstocht langs de Lippe, forenzen naar Dortmund of een avondrondje: wij hebben de juiste fiets voor elk moment.',
    navSizeGuide: 'Welke fietsmaat past?',
    navKidsAge: 'Kinderfiets per leeftijd',
    guideLinksLabel: 'Gidsen:',
    navXmasGift: 'Fiets als kerstcadeau',
    xmasTeaserLabel: 'KERST & OUD EN NIEUW',
    xmasTeaserTitle: 'Een fiets onder de kerstboom?',
    xmasTeaserText: 'Kinderfiets, e-bike of accessoires: onze kerstcadeau-ideeën — nieuw en tweedehands, met persoonlijk advies in Lünen.',
    xmasTeaserCta: 'Cadeau-ideeën bekijken',
  },
};

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private platformId = inject(PLATFORM_ID);
  private document = inject(DOCUMENT);
  private isBrowser = isPlatformBrowser(this.platformId);

  private _currentLanguage = signal<Language>(this.getStoredLanguage());

  currentLanguage = this._currentLanguage.asReadonly();
  translations = computed(() => TRANSLATIONS[this._currentLanguage()]);

  setLanguage(language: Language): void {
    this._currentLanguage.set(language);
    if (this.isBrowser) {
      localStorage.setItem('bikehaus-homepage-language', language);
      this.document.documentElement.lang = language;
    }
  }

  private getStoredLanguage(): Language {
    if (!this.isBrowser) {
      return 'de';
    }

    const stored = localStorage.getItem('bikehaus-homepage-language');
    if (stored && SUPPORTED_LANGUAGES.includes(stored as Language)) {
      return stored as Language;
    }
    const browserLang = navigator.language.substring(0, 2);
    if (SUPPORTED_LANGUAGES.includes(browserLang as Language)) {
      return browserLang as Language;
    }
    return 'de';
  }
}
