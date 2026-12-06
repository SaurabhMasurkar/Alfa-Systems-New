import { ServiceItem } from '../models/company.model';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'underground-rcc-tank-cleaning',
    title: 'Underground RCC Water Tank Cleaning',
    shortTitle: 'Underground Sumps',
    category: 'all',
    targetAudience: 'Residential Societies, Commercial Malls & Industrial Plants',
    shortDescription: 'Comprehensive mechanized dewatering, sludge extraction, and high-pressure jet washing for subterranean concrete water storage sumps.',
    fullDescription: 'Underground concrete sumps accumulate dense sedimentation, surface runoff dirt, and algae buildup over time. Our mechanized service utilizes high-power dewatering submersible pumps, high-pressure rotary water jets, and industrial slurry extraction to restore clean water storage without damaging tank structural plaster.',
    keyFeatures: [
      'Heavy-duty dewatering without wasting serviceable clean water',
      'Industrial wet-slurry vacuum evacuation of dense bottom sludge',
      'High-pressure jet washing of ceiling, walls, and corners',
      'Thorough multi-stage mud, sediment, and algae removal',
      'Twin-compartment non-disruption execution for societies',
      'Post-cleaning visual inspection & completion report'
    ],
    processSteps: [
      'Deep dewatering and residual sediment evacuation',
      'High-pressure rotary wall and floor jetting',
      'Industrial slurry extraction & wet vacuuming',
      'Fresh water pressure rinsing & vacuum mopping',
      'Final clean-tank visual inspection'
    ],
    image: 'assets/images/services/underground-real.jpg',
    badge: 'Society Preferred',
    iconName: 'tank-underground'
  },
  {
    id: 'overhead-rcc-tank-cleaning',
    title: 'Overhead RCC Water Tank Cleaning',
    shortTitle: 'Overhead Tanks',
    category: 'residential',
    targetAudience: 'High-Rise Housing Societies, Hospitals & Institutions',
    shortDescription: 'Systematic cleaning of rooftop concrete tanks with strict safety protocols, zero piping blockage, and thorough descaling.',
    fullDescription: 'Rooftop tanks are exposed to extreme temperature variations, atmospheric dust infiltration, and rapid algal growth. Alfa Cleaning Systems deploys trained personnel equipped with full safety harnesses and high-pressure cleaning equipment to thoroughly wash concrete walls, clear surface buildup, and flush delivery lines to ensure clean, clear tap water across all connected plumbing lines.',
    keyFeatures: [
      'Strict rooftop and confined-space safety compliance',
      'Zero sediment entry into domestic distribution risers',
      'Rotary mechanical scrubbing eliminates stubborn calcium scale',
      'Thorough removal of rooftop algae, silt, and mineral deposit',
      'Zero downtime to ongoing residential water supply schedules'
    ],
    image: 'assets/images/services/overhead-real.jpg',
    badge: 'High-Rise Specialist',
    iconName: 'tank-overhead'
  },
  {
    id: 'settling-tank-cleaning',
    title: 'Industrial Settling Tank & Sludge Evacuation',
    shortTitle: 'Settling Tanks',
    category: 'industrial',
    targetAudience: 'Manufacturing Units, Factories & Industrial Clarifier Plants',
    shortDescription: 'Heavy-duty removal of settled sediment, sludge buildup, and compacted silt from sedimentation sumps and clarifiers.',
    fullDescription: 'Settling tanks and industrial clarifiers suffer from heavy compacted silt and dense sediment layers that reduce retention efficiency. Our specialized industrial team deploys high-solids submersible sludge pumps, high-pressure lances, and vacuum equipment to clear dense sludge beds safely and restore optimal tank capacity.',
    keyFeatures: [
      'Capability to pump and evacuate high-viscosity sludge and heavy slurries',
      'Experienced team equipped with multi-gas detectors and breathing gear',
      'Restores design settling capacity and prevents carryover into filters',
      'Compliant with industrial cleaning & safety protocols'
    ],
    image: 'assets/images/real-photos/settling-tank-4.jpeg',
    badge: 'Heavy Industrial',
    iconName: 'tank-settling'
  },
  {
    id: 'esr-gsr-water-reservoir-cleaning',
    title: 'ESR & GSR Water Reservoir Cleaning',
    shortTitle: 'ESR & GSR Reservoirs',
    category: 'industrial',
    targetAudience: 'Large Residential Townships, Industrial Complexes & Infrastructure Projects',
    shortDescription: 'Large-scale mechanized cleaning for Elevated Storage Reservoirs (ESR) and Ground Storage Reservoirs (GSR) with capacities from 1 Lakh to 50+ Lakh Litres.',
    fullDescription: 'Elevated Storage Reservoirs (ESR) and Ground Storage Reservoirs (GSR) present unique challenges due to immense volume, staging heights, and rapid turnover requirements. Alfa Cleaning Systems deploys high-flow dewatering pumps, pressure jetting equipment, and synchronized cleaning teams to execute thorough reservoir cleaning on schedule.',
    keyFeatures: [
      'High-volume handling (up to 5+ Million Litres reservoir capacity)',
      'High-capacity engine-driven pressure washers & extraction units',
      'Comprehensive safety documentation and trained work-at-height operators',
      'Proven track record across large townships & infrastructure projects',
      'Minimal shutdown duration for continuous water supply'
    ],
    image: 'assets/images/real-photos/overhead-1.jpg',
    badge: 'Large Reservoir Scale',
    iconName: 'tank-reservoir'
  },
  {
    id: 'plastic-sintex-tank-cleaning',
    title: 'Plastic & Sintex Tank Cleaning',
    shortTitle: 'Plastic / PVC Tanks',
    category: 'residential',
    targetAudience: 'Individual Bungalows, Villas, Commercial Offices & Restaurants',
    shortDescription: 'Gentle yet rigorous non-abrasive pressure cleaning for commercial PVC, HDPE, and Sintex multi-layer tanks to prevent wall degradation.',
    fullDescription: 'Plastic storage tanks are susceptible to internal slime and sunlight-induced algae colonization. Using harsh abrasive brushes can scratch the polymeric interior lining. Alfa Cleaning Systems applies specialized non-scratch rotary jet nozzles and thorough pressure washing to clean plastic tanks while preserving their structural integrity.',
    keyFeatures: [
      'Non-abrasive jetting prevents micro-scratches in polyethylene layers',
      'Removal of persistent sediment and yellowing algae deposits',
      'Fast turnaround time (typically under 60-90 minutes per tank)',
      'Inspection of tank lid seals, ball-valves, and overflow strainers'
    ],
    image: 'assets/images/services/plastic-tank-real.jpg',
    badge: 'Rapid Turnaround',
    iconName: 'tank-plastic'
  },
  {
    id: 'open-well-cleaning',
    title: 'Open Well Cleaning & Silt Dredging',
    shortTitle: 'Open Wells',
    category: 'commercial',
    targetAudience: 'Agricultural Estates, Farmhouses, Heritage Sites & Townships',
    shortDescription: 'Deep silt removal, vegetation clearance, water table rejuvenating dewatering, and pressure washing for traditional open community wells.',
    fullDescription: 'Open wells accumulate fallen organic debris, decomposing leaves, surface mud runoff, and deep bottom silt that choke natural underwater recharge aquifers. Alfa Cleaning Systems performs bottom silt dredging, internal sidewall power washing, and debris clearance to revitalize natural groundwater inflow and keep well storage clean.',
    keyFeatures: [
      'Specialized winch and tripod suspension rigging for deep well descent',
      'Bottom silt dredging to reopen natural water-spring recharge veins',
      'Sidewall biological growth removal without damaging stone masonry',
      'Thorough mud and organic debris extraction for cleaner water'
    ],
    image: 'assets/images/real-photos/open-well-6.jpeg',
    badge: 'Deep Specialized',
    iconName: 'well-cleaning'
  },
  {
    id: 'septic-tank-cleaning',
    title: 'Mechanized Septic Tank Cleaning',
    shortTitle: 'Septic Tanks',
    category: 'commercial',
    targetAudience: 'Commercial Buildings, Industrial Estates, Hotels & Residential Complexes',
    shortDescription: 'Vacuum suction, mechanized slurry extraction, and high-pressure jetting to unclog drainage lines and clear septic chambers.',
    fullDescription: 'Our mechanized septic tank cleaning operations utilize high-vacuum suction tankers and high-thrust jetting nozzles to evacuate compacted sludge, break down hardened scum blankets, and clear blocked inlet/outlet baffle pipes with zero open manual handling.',
    keyFeatures: [
      '100% mechanized suction and sealed transfer — zero manual scavenging',
      'High-pressure water jetting clears connecting sewer and drain laterals',
      'Thorough chamber washdown and block clearance',
      'Rapid emergency availability for overflow prevention'
    ],
    image: 'assets/images/real-photos/underground-11.jpeg',
    badge: '100% Mechanized',
    iconName: 'septic-tank'
  },
  {
    id: 'floor-cleaning-scrubbing',
    title: 'Commercial & Industrial Floor Cleaning',
    shortTitle: 'Floor Cleaning',
    category: 'commercial',
    targetAudience: 'Warehouses, Factories, Basements, Commercial Malls & Showrooms',
    shortDescription: 'High-pressure rotary floor washing and scrubbing for epoxy, concrete, and tiled industrial floors, removing oils, tire marks, and grime.',
    fullDescription: 'Industrial and commercial floors undergo heavy traffic, grease accumulation, tire markings, and dust buildup. Alfa Cleaning Systems deploys high-torque rotary cleaning machines and wet-vacuum extractors that restore clean, slip-resistant flooring without halting facility operations.',
    keyFeatures: [
      'High-productivity rotary floor washers for large square-footage',
      'Safe high-pressure cleaning for epoxy, tiles, and concrete floors',
      'Simultaneous wet washing and instant vacuum extraction',
      'Removal of stubborn grime, dust buildup, and tire marks'
    ],
    image: 'assets/images/services/floor-scrubbing-real.jpg',
    badge: 'High Productivity',
    iconName: 'floor-scrubbing'
  },
  {
    id: 'building-terrace-cleaning',
    title: 'Building Terrace Cleaning & Algae Stripping',
    shortTitle: 'Terrace Cleaning',
    category: 'residential',
    targetAudience: 'Housing Societies, Corporate Buildings & Commercial Towers',
    shortDescription: 'High-pressure surface washing of rooftop slabs, parapets, and rainwater drains to eradicate black algae, moss, and moisture-trapping dirt.',
    fullDescription: 'Accumulated moss, lichen, and dirt on building terraces block water flow and leave unsightly stains across roof slabs. Our high-pressure washing strips away stubborn organic growths and unclogs rainwater drain channels, restoring clean, well-drained terrace surfaces.',
    keyFeatures: [
      'High-pressure jetting dislodges embedded lichen and black moss',
      'Complete clearing of rainwater collection gullies and down-pipes',
      'Prevents water stagnation and clogged terrace drains',
      'Thorough rooftop tile and concrete surface washing'
    ],
    image: 'assets/images/real-photos/terrace-2.jpeg',
    badge: 'Monsoon Ready',
    iconName: 'terrace-cleaning'
  }
];
