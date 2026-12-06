import { IndustryItem } from '../models/company.model';

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: 'residential-societies',
    title: 'Residential Societies & High-Rise Apartments',
    icon: 'building',
    description: 'Serving large Cooperative Housing Societies (CHS), standalone towers, and gated residential townships with scheduled overhead and underground water tank cleaning.',
    applications: [
      'Twin-compartment underground water sumps',
      'Terrace RCC fire-fighting & domestic header tanks',
      'Periodic bi-annual society maintenance contracts',
      'Water chamber washdown and sediment flushing'
    ],
    image: 'assets/images/industries/residential.jpg'
  },
  {
    id: 'commercial-corporate',
    title: 'Commercial Complexes & IT Business Parks',
    icon: 'briefcase',
    description: 'Providing off-hours and weekend cleaning solutions to corporate towers, commercial tech parks, shopping malls, and multiplexes without water interruption.',
    applications: [
      'Continuous HVAC cooling tower sump cleaning',
      'Multi-floor basement raw & treated water sumps',
      'Rapid turnaround cleaning during low-occupancy windows',
      'Post-cleaning completion & billing documentation'
    ],
    image: 'assets/images/industries/commercial.jpg'
  },
  {
    id: 'industrial-manufacturing',
    title: 'Manufacturing & Heavy Engineering Plants',
    icon: 'factory',
    description: 'Industrial-grade descaling, sediment removal, and heavy reservoir cleaning for manufacturing plants across MIDC zones, automotive hubs, and fabrication factories.',
    applications: [
      'Industrial process water storage reservoirs',
      'Quenching & machine cooling water basins',
      'Heavy silt clarifier and settling pits',
      'Industrial floor grease and grime cleaning'
    ],
    image: 'assets/images/industries/industrial.jpg'
  },
  {
    id: 'chemical-petrochemical',
    title: 'Chemical & Petrochemical Facilities',
    icon: 'flask',
    description: 'Strict protocol cleaning and heavy slurry evacuation with safety-equipped crews for industrial water storage and processing zones.',
    applications: [
      'Industrial washing sumps & process water tanks',
      'Sedimentation basins and holding tanks',
      'High-pressure surface hydro-jetting',
      'Confined space entry with gas detection monitors'
    ],
    image: 'assets/images/industries/chemical.jpg'
  },
  {
    id: 'food-beverage-pharma',
    title: 'Food, Beverage & Pharmaceutical Units',
    icon: 'shield-check',
    description: 'Thorough, zero-harsh-chemical-residue mechanized water storage tank cleaning for food, beverage, and pharmaceutical facilities.',
    applications: [
      'Raw water & process water buffer storage tanks',
      'High-pressure organic scale & sediment removal',
      'Beverage facility water clarification reservoirs',
      'Mechanical vacuum dewatering with clean fresh water rinse'
    ],
    image: 'assets/images/industries/food-pharma.jpg'
  },
  {
    id: 'hospitality-healthcare',
    title: 'Hospitality, Hospitals & Educational Campuses',
    icon: 'heart-pulse',
    description: 'Reliable, thorough water storage tank cleaning for hospitals, hotels, resorts, and educational campuses where clean water infrastructure is essential.',
    applications: [
      'Hospital main overhead & underground water reservoirs',
      'Hotel guest water supply and banquet facility sumps',
      'Swimming pool balance tanks and filtration reservoirs',
      'Hostel and institutional kitchen overhead water tanks'
    ],
    image: 'assets/images/industries/healthcare.jpg'
  }
];
