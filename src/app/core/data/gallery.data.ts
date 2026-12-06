/**
 * ============================================================================
 * ALFA CLEANING SYSTEMS — PHOTO & VIDEO GALLERY DATA
 * ============================================================================
 * 
 * DEVELOPER INSTRUCTIONS:
 * - To ADD a new photo or video: 
 *     1. Drop your image into public/assets/images/real-photos/
 *     2. Add an entry to REAL_GALLERY_DATA with title, category, and imageUrl.
 * - To DELETE:
 *     Simply remove or comment out the entry below.
 * - Concise "... Cleaning" titles only — no long paragraphs or clutter.
 * ============================================================================
 */

export interface RealGalleryItem {
  id: string;
  title: string;
  category: 'underground' | 'overhead' | 'open-well' | 'plastic' | 'settling' | 'terrace' | 'videos';
  categoryLabel: string;
  imageUrl: string;
  isVideo?: boolean;
  videoUrl?: string;
}

export const REAL_GALLERY_DATA: RealGalleryItem[] = [
  {
    id: 'vid-1',
    title: 'Underground Water Tank Cleaning',
    category: 'videos',
    categoryLabel: 'Video',
    imageUrl: 'assets/images/services/underground-real.jpg',
    isVideo: true,
    videoUrl: 'assets/videos/whatsapp-video-2023-03-02-at-23.45.45.mp4'
  },
  {
    id: 'vid-2',
    title: 'Overhead Water Tank Cleaning',
    category: 'videos',
    categoryLabel: 'Video',
    imageUrl: 'assets/images/services/overhead-real.jpg',
    isVideo: true,
    videoUrl: 'assets/videos/whatsapp-video-2023-03-02-at-23.45.49.mp4'
  },
  {
    id: 'vid-3',
    title: 'Floor Cleaning',
    category: 'videos',
    categoryLabel: 'Video',
    imageUrl: 'assets/images/services/floor-scrubbing-real.jpg',
    isVideo: true,
    videoUrl: 'assets/videos/floor.mp4'
  },
  // Underground Water Tanks
  {
    id: 'ug-01',
    title: 'Underground Tank Cleaning',
    category: 'underground',
    categoryLabel: 'Underground Tank',
    imageUrl: 'assets/images/real-photos/underground.jpg'
  },
  {
    id: 'ug-02',
    title: 'Underground Tank Cleaning',
    category: 'underground',
    categoryLabel: 'Underground Tank',
    imageUrl: 'assets/images/real-photos/underground.jpeg'
  },
  {
    id: 'ug-03',
    title: 'Underground Tank Cleaning',
    category: 'underground',
    categoryLabel: 'Underground Tank',
    imageUrl: 'assets/images/real-photos/underground1.jpeg'
  },
  {
    id: 'ug-04',
    title: 'Underground Tank Cleaning',
    category: 'underground',
    categoryLabel: 'Underground Tank',
    imageUrl: 'assets/images/real-photos/underground-2.jpeg'
  },
  {
    id: 'ug-05',
    title: 'Underground Tank Cleaning',
    category: 'underground',
    categoryLabel: 'Underground Tank',
    imageUrl: 'assets/images/real-photos/underground-2.jpg'
  },
  {
    id: 'ug-06',
    title: 'Underground Tank Cleaning',
    category: 'underground',
    categoryLabel: 'Underground Tank',
    imageUrl: 'assets/images/real-photos/underground-3.jpeg'
  },
  {
    id: 'ug-07',
    title: 'Underground Tank Cleaning',
    category: 'underground',
    categoryLabel: 'Underground Tank',
    imageUrl: 'assets/images/real-photos/underground-3.jpg'
  },
  {
    id: 'ug-08',
    title: 'Underground Tank Cleaning',
    category: 'underground',
    categoryLabel: 'Underground Tank',
    imageUrl: 'assets/images/real-photos/underground-4.jpeg'
  },
  {
    id: 'ug-09',
    title: 'Underground Tank Cleaning',
    category: 'underground',
    categoryLabel: 'Underground Tank',
    imageUrl: 'assets/images/real-photos/underground-5.jpeg'
  },
  {
    id: 'ug-10',
    title: 'Underground Tank Cleaning',
    category: 'underground',
    categoryLabel: 'Underground Tank',
    imageUrl: 'assets/images/real-photos/underground-6.jpeg'
  },
  {
    id: 'ug-11',
    title: 'Underground Tank Cleaning',
    category: 'underground',
    categoryLabel: 'Underground Tank',
    imageUrl: 'assets/images/real-photos/underground-8.jpeg'
  },
  {
    id: 'ug-12',
    title: 'Underground Tank Cleaning',
    category: 'underground',
    categoryLabel: 'Underground Tank',
    imageUrl: 'assets/images/real-photos/underground-9.jpeg'
  },
  {
    id: 'ug-13',
    title: 'Underground Tank Cleaning',
    category: 'underground',
    categoryLabel: 'Underground Tank',
    imageUrl: 'assets/images/real-photos/underground-10.jpeg'
  },
  {
    id: 'ug-14',
    title: 'Underground Tank Cleaning',
    category: 'underground',
    categoryLabel: 'Underground Tank',
    imageUrl: 'assets/images/real-photos/underground-11.jpeg'
  },
  {
    id: 'ug-15',
    title: 'Underground Tank Cleaning',
    category: 'underground',
    categoryLabel: 'Underground Tank',
    imageUrl: 'assets/images/real-photos/underground-12.jpeg'
  },
  {
    id: 'ug-16',
    title: 'Underground Tank Cleaning',
    category: 'underground',
    categoryLabel: 'Underground Tank',
    imageUrl: 'assets/images/real-photos/underground-13.jpeg'
  },
  // Overhead Tanks & Reservoirs
  {
    id: 'oh-01',
    title: 'Overhead Tank Cleaning',
    category: 'overhead',
    categoryLabel: 'Overhead Tank',
    imageUrl: 'assets/images/real-photos/overhead-1.jpg'
  },
  {
    id: 'oh-02',
    title: 'Overhead Tank Cleaning',
    category: 'overhead',
    categoryLabel: 'Overhead Tank',
    imageUrl: 'assets/images/real-photos/overhead.jpeg'
  },
  {
    id: 'oh-03',
    title: 'Overhead Tank Cleaning',
    category: 'overhead',
    categoryLabel: 'Overhead Tank',
    imageUrl: 'assets/images/real-photos/overhead.jpg'
  },
  {
    id: 'oh-04',
    title: 'Overhead Tank Cleaning',
    category: 'overhead',
    categoryLabel: 'Overhead Tank',
    imageUrl: 'assets/images/real-photos/overhead-2.jpeg'
  },
  {
    id: 'oh-05',
    title: 'Overhead Tank Cleaning',
    category: 'overhead',
    categoryLabel: 'Overhead Tank',
    imageUrl: 'assets/images/real-photos/overhead-2.jpg'
  },
  {
    id: 'oh-06',
    title: 'Overhead Tank Cleaning',
    category: 'overhead',
    categoryLabel: 'Overhead Tank',
    imageUrl: 'assets/images/real-photos/overhead-3.jpeg'
  },
  {
    id: 'oh-07',
    title: 'Overhead Tank Cleaning',
    category: 'overhead',
    categoryLabel: 'Overhead Tank',
    imageUrl: 'assets/images/real-photos/overhead-4.jpeg'
  },
  {
    id: 'oh-08',
    title: 'Overhead Tank Cleaning',
    category: 'overhead',
    categoryLabel: 'Overhead Tank',
    imageUrl: 'assets/images/real-photos/overhead-5.jpeg'
  },
  {
    id: 'oh-09',
    title: 'Overhead Tank Cleaning',
    category: 'overhead',
    categoryLabel: 'Overhead Tank',
    imageUrl: 'assets/images/real-photos/overhead-6.jpeg'
  },
  {
    id: 'oh-10',
    title: 'Overhead Tank Cleaning',
    category: 'overhead',
    categoryLabel: 'Overhead Tank',
    imageUrl: 'assets/images/real-photos/overhead-7.jpeg'
  },
  {
    id: 'oh-11',
    title: 'Overhead Tank Cleaning',
    category: 'overhead',
    categoryLabel: 'Overhead Tank',
    imageUrl: 'assets/images/real-photos/overhead-8.jpg'
  },
  {
    id: 'oh-12',
    title: 'Overhead Tank Cleaning',
    category: 'overhead',
    categoryLabel: 'Overhead Tank',
    imageUrl: 'assets/images/real-photos/rcc.jpeg'
  },
  {
    id: 'oh-13',
    title: 'Overhead Tank Cleaning',
    category: 'overhead',
    categoryLabel: 'Overhead Tank',
    imageUrl: 'assets/images/real-photos/rcc-2.jpeg'
  },
  // Open Wells
  {
    id: 'ow-01',
    title: 'Open Well Cleaning',
    category: 'open-well',
    categoryLabel: 'Open Well',
    imageUrl: 'assets/images/real-photos/open-well.jpeg'
  },
  {
    id: 'ow-02',
    title: 'Open Well Cleaning',
    category: 'open-well',
    categoryLabel: 'Open Well',
    imageUrl: 'assets/images/real-photos/open-well-1.jpeg'
  },
  {
    id: 'ow-03',
    title: 'Open Well Cleaning',
    category: 'open-well',
    categoryLabel: 'Open Well',
    imageUrl: 'assets/images/real-photos/open-well-5.jpeg'
  },
  {
    id: 'ow-04',
    title: 'Open Well Cleaning',
    category: 'open-well',
    categoryLabel: 'Open Well',
    imageUrl: 'assets/images/real-photos/open-well-6.jpeg'
  },
  {
    id: 'ow-05',
    title: 'Open Well Cleaning',
    category: 'open-well',
    categoryLabel: 'Open Well',
    imageUrl: 'assets/images/real-photos/open-well-7.jpeg'
  },
  {
    id: 'ow-06',
    title: 'Open Well Cleaning',
    category: 'open-well',
    categoryLabel: 'Open Well',
    imageUrl: 'assets/images/real-photos/open-well-8.jpeg'
  },
  {
    id: 'ow-07',
    title: 'Open Well Cleaning',
    category: 'open-well',
    categoryLabel: 'Open Well',
    imageUrl: 'assets/images/real-photos/open-well-10.jpeg'
  },
  {
    id: 'ow-08',
    title: 'Open Well Cleaning',
    category: 'open-well',
    categoryLabel: 'Open Well',
    imageUrl: 'assets/images/real-photos/open-well-11.jpeg'
  },
  {
    id: 'ow-09',
    title: 'Open Well Cleaning',
    category: 'open-well',
    categoryLabel: 'Open Well',
    imageUrl: 'assets/images/real-photos/open-well-13.jpeg'
  },
  {
    id: 'ow-10',
    title: 'Open Well Cleaning',
    category: 'open-well',
    categoryLabel: 'Open Well',
    imageUrl: 'assets/images/real-photos/well.jpg'
  },
  // Plastic Tanks
  {
    id: 'pl-01',
    title: 'Plastic Tank Cleaning',
    category: 'plastic',
    categoryLabel: 'Plastic Tank',
    imageUrl: 'assets/images/real-photos/plastic.jpeg'
  },
  {
    id: 'pl-02',
    title: 'Plastic Tank Cleaning',
    category: 'plastic',
    categoryLabel: 'Plastic Tank',
    imageUrl: 'assets/images/real-photos/plastic.jpg'
  },
  {
    id: 'pl-03',
    title: 'Plastic Tank Cleaning',
    category: 'plastic',
    categoryLabel: 'Plastic Tank',
    imageUrl: 'assets/images/real-photos/plastic.png'
  },
  {
    id: 'pl-04',
    title: 'Plastic Tank Cleaning',
    category: 'plastic',
    categoryLabel: 'Plastic Tank',
    imageUrl: 'assets/images/real-photos/plastic-2.jpeg'
  },
  {
    id: 'pl-05',
    title: 'Plastic Tank Cleaning',
    category: 'plastic',
    categoryLabel: 'Plastic Tank',
    imageUrl: 'assets/images/real-photos/plastic-2.jpg'
  },
  {
    id: 'pl-06',
    title: 'Plastic Tank Cleaning',
    category: 'plastic',
    categoryLabel: 'Plastic Tank',
    imageUrl: 'assets/images/real-photos/plastic-3.jpeg'
  },
  {
    id: 'pl-07',
    title: 'Plastic Tank Cleaning',
    category: 'plastic',
    categoryLabel: 'Plastic Tank',
    imageUrl: 'assets/images/real-photos/plastic-4.jpeg'
  },
  {
    id: 'pl-08',
    title: 'Plastic Tank Cleaning',
    category: 'plastic',
    categoryLabel: 'Plastic Tank',
    imageUrl: 'assets/images/real-photos/plastic-5.jpeg'
  },
  {
    id: 'pl-09',
    title: 'Plastic Tank Cleaning',
    category: 'plastic',
    categoryLabel: 'Plastic Tank',
    imageUrl: 'assets/images/real-photos/plastic-6.jpeg'
  },
  {
    id: 'pl-10',
    title: 'Plastic Tank Cleaning',
    category: 'plastic',
    categoryLabel: 'Plastic Tank',
    imageUrl: 'assets/images/real-photos/plastic-7.jpeg'
  },
  {
    id: 'pl-11',
    title: 'Plastic Tank Cleaning',
    category: 'plastic',
    categoryLabel: 'Plastic Tank',
    imageUrl: 'assets/images/real-photos/plastic-8.jpeg'
  },
  {
    id: 'pl-12',
    title: 'Plastic Tank Cleaning',
    category: 'plastic',
    categoryLabel: 'Plastic Tank',
    imageUrl: 'assets/images/real-photos/plastic-tank-2.jpeg'
  },
  // Settling Tanks
  {
    id: 'st-01',
    title: 'Settling Tank Cleaning',
    category: 'settling',
    categoryLabel: 'Settling Tank',
    imageUrl: 'assets/images/real-photos/settling.jpg'
  },
  {
    id: 'st-02',
    title: 'Settling Tank Cleaning',
    category: 'settling',
    categoryLabel: 'Settling Tank',
    imageUrl: 'assets/images/real-photos/settling-tank.jpeg'
  },
  {
    id: 'st-03',
    title: 'Settling Tank Cleaning',
    category: 'settling',
    categoryLabel: 'Settling Tank',
    imageUrl: 'assets/images/real-photos/settling-tank-01.jpg'
  },
  {
    id: 'st-04',
    title: 'Settling Tank Cleaning',
    category: 'settling',
    categoryLabel: 'Settling Tank',
    imageUrl: 'assets/images/real-photos/settling-tank-02.jpg'
  },
  {
    id: 'st-05',
    title: 'Settling Tank Cleaning',
    category: 'settling',
    categoryLabel: 'Settling Tank',
    imageUrl: 'assets/images/real-photos/settling-tank-1.jpg'
  },
  {
    id: 'st-06',
    title: 'Settling Tank Cleaning',
    category: 'settling',
    categoryLabel: 'Settling Tank',
    imageUrl: 'assets/images/real-photos/settling-tank-4.jpeg'
  },
  // Terrace & Floor Cleaning
  {
    id: 'tr-01',
    title: 'Floor Cleaning',
    category: 'terrace',
    categoryLabel: 'Floor Cleaning',
    imageUrl: 'assets/images/real-photos/floor-2.jpg'
  },
  {
    id: 'tr-02',
    title: 'Floor Cleaning',
    category: 'terrace',
    categoryLabel: 'Floor Cleaning',
    imageUrl: 'assets/images/real-photos/building.jpg'
  },
  {
    id: 'tr-03',
    title: 'Terrace Cleaning',
    category: 'terrace',
    categoryLabel: 'Terrace Cleaning',
    imageUrl: 'assets/images/real-photos/terrace.jpeg'
  },
  {
    id: 'tr-04',
    title: 'Terrace Cleaning',
    category: 'terrace',
    categoryLabel: 'Terrace Cleaning',
    imageUrl: 'assets/images/real-photos/terrace-1.jpeg'
  },
  {
    id: 'tr-05',
    title: 'Terrace Cleaning',
    category: 'terrace',
    categoryLabel: 'Terrace Cleaning',
    imageUrl: 'assets/images/real-photos/terrace-2.jpeg'
  },
  {
    id: 'tr-06',
    title: 'Terrace Cleaning',
    category: 'terrace',
    categoryLabel: 'Terrace Cleaning',
    imageUrl: 'assets/images/real-photos/terrace-3.jpeg'
  },
  {
    id: 'tr-07',
    title: 'Terrace Cleaning',
    category: 'terrace',
    categoryLabel: 'Terrace Cleaning',
    imageUrl: 'assets/images/real-photos/terrace-4.jpeg'
  },
  {
    id: 'tr-08',
    title: 'Terrace Cleaning',
    category: 'terrace',
    categoryLabel: 'Terrace Cleaning',
    imageUrl: 'assets/images/real-photos/terrace-5.jpeg'
  }
];

export const GALLERY_DATA = REAL_GALLERY_DATA;
