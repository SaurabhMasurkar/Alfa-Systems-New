import { ProcessStageItem } from '../models/company.model';

export const PROCESS_STAGES_DATA: ProcessStageItem[] = [
  {
    stageNumber: 1,
    title: 'Stage I — Mechanized De-Watering',
    shortDesc: 'Controlled dewatering using high-capacity electrical pumps without wasting clean water.',
    description: 'The tank is safely isolated. High-volume electrical submersible pumps swiftly evacuate existing water without backflow into the building supply line, isolating heavy bottom sediments.',
    icon: 'water-pump'
  },
  {
    stageNumber: 2,
    title: 'Stage II — Access Lid & Surroundings Cleaning',
    shortDesc: 'High-pressure washer cleaning removes surface dirt, algae, and debris around tank entry.',
    description: 'The access manhole lid and immediate tank exterior surroundings are thoroughly stripped of dirt, mud, and algae using a calibrated high-pressure washer before internal cleaning begins.',
    icon: 'pressure-spray'
  },
  {
    stageNumber: 3,
    title: 'Stage III — Sludge & Slurry Suction',
    shortDesc: 'Specialized sludge pump and industrial wet vacuum cleaner completely evacuate bottom mud.',
    description: 'Dense bottom mud, settled silt, and loose slime are extracted using high-suction sludge pumps and industrial wet vacuum cleaners with zero manual scavenging.',
    icon: 'vacuum'
  },
  {
    stageNumber: 4,
    title: 'Stage IV — High-Pressure Wall & Soffit Washing',
    shortDesc: 'Deep hydro-jet washing removes stubborn mineral scale and algae from concrete surfaces.',
    description: 'The internal tank ceiling, walls, and corners are blasted with high-pressure rotary water jets, stripping algae and sediment buildup without scratching or eroding structural plaster.',
    icon: 'pressure-spray'
  },
  {
    stageNumber: 5,
    title: 'Stage V — High-Pressure Fresh Water Rinse',
    shortDesc: 'Comprehensive fresh water jet rinsing flushes out loosened scale and suspended particles.',
    description: 'All internal walls, pillars, and floor corners undergo a thorough fresh water rinse using calibrated pressure lances to flush remaining sediment traces toward the sump pit.',
    icon: 'water-pump'
  },
  {
    stageNumber: 6,
    title: 'Stage VI — Vacuum Mopping & Final Inspection',
    shortDesc: 'Complete extraction of wash water, dry floor mopping, and post-cleaning inspection.',
    description: 'All residual rinse water is vacuumed out leaving the tank floor clean and dry. A visual walk-through and post-cleaning completion report are handed over to the client.',
    icon: 'cleaning-mop'
  }
];
