export interface FaqItem {
  id: string;
  category: 'services' | 'societies' | 'general';
  categoryLabel: string;
  question: string;
  answer: string;
}

export const FAQS_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'societies',
    categoryLabel: 'Housing Societies',
    question: 'How often should residential societies and commercial water tanks be cleaned?',
    answer: 'For clean drinking water storage, potable water storage tanks (both underground sumps and overhead tanks) should be thoroughly cleaned at least once every six months (twice a year) to prevent algae formation, mud settling, and heavy sediment buildup.'
  },
  {
    id: 'faq-2',
    category: 'societies',
    categoryLabel: 'Housing Societies',
    question: 'Will our building\'s water supply be shut down for the whole day during cleaning?',
    answer: 'No. For twin-compartment or compartmentalized tanks, we isolate and clean one section at a time while the other maintains uninterrupted water supply. Even for single tanks, our high-capacity dewatering pumps and rapid mechanized 6-stage process typically complete the work within 2 to 4 hours depending on tank volume.'
  },
  {
    id: 'faq-3',
    category: 'services',
    categoryLabel: 'Cleaning Safety',
    question: 'Does your cleaning process damage tank walls or leave harsh chemical odors?',
    answer: 'No. We do not use crude bleaching powder, corrosive acids, or abrasive wire brushes that scratch tank plaster and leave pungent chemical odors. We rely on calibrated high-pressure water jets, rotary washers, and industrial wet-slurry vacuum extractors to clean tanks thoroughly using water pressure.'
  },
  {
    id: 'faq-4',
    category: 'services',
    categoryLabel: 'Cleaning Process',
    question: 'What is the difference between manual scrubbing and your mechanized process?',
    answer: 'Traditional manual cleaning relies on laborers with wire brushes and cloths who cannot reach ceilings or deep corners and often leave heavy sludge and sediment at the bottom. Alfa Cleaning Systems uses electrical submersible dewatering pumps, high-pressure rotary jet washers, and wet slurry vacuum extractors for complete sediment evacuation.'
  },
  {
    id: 'faq-5',
    category: 'societies',
    categoryLabel: 'Housing Societies',
    question: 'Do you offer Annual Maintenance Contracts (AMC) for housing societies?',
    answer: 'Yes! Alfa Cleaning Systems offers periodic Annual Maintenance Contracts (bi-annual and quarterly cleaning schedules) for housing societies, commercial IT parks, and institutions with scheduled reminders, priority festival bookings, and discounted AMC rates.'
  },
  {
    id: 'faq-6',
    category: 'general',
    categoryLabel: 'Billing & Records',
    question: 'Do you provide formal cleaning completion reports and GST tax invoices?',
    answer: 'Yes. Alfa Cleaning Systems is a fully GST-registered partnership firm (GSTIN: 27AAOFA7537Q2ZK). We issue formal GST tax invoices and post-cleaning completion reports for housing societies, commercial complexes, and industrial facilities.'
  }
];
