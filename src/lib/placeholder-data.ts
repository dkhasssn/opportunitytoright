import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string): ImagePlaceholder | undefined => PlaceHolderImages.find(img => img.id === id);

export type Story = {
  id: string;
  author: string;
  title: string;
  image: ImagePlaceholder;
  excerpt: string;
  storyText: string;
};

export const stories: Story[] = [
  {
    id: '1',
    author: 'John Doe',
    title: 'A Second Chance at Life',
    image: getImage('story-1')!,
    excerpt: 'For years, I wandered the streets with no hope. Your support gave me a roof over my head and a reason to keep going. It was more than just shelter; it was a promise of a new beginning.',
    storyText: `For years, I wandered the streets with no hope. Every day was a battle for survival, a search for a warm meal and a safe place to rest. The world seemed to have forgotten about people like me. Then, I found this community. Your support gave me a roof over my head and a reason to keep going. It was more than just shelter; it was a promise of a new beginning. I started taking vocational classes, and now I have a steady job. I can finally see a future for myself, one where I can stand on my own two feet. Thank you for believing in me when I couldn't believe in myself.`,
  },
  {
    id: '2',
    author: 'Asha Devi',
    title: 'Clean Water for Our Village',
    image: getImage('story-2')!,
    excerpt: 'Our children used to fall sick so often because of the contaminated water. The new well your donations built has transformed our lives. It’s not just water; it’s health, time, and hope.',
    storyText: `In our village, the closest water source was a murky river miles away. Every morning, my children and I would walk for hours to fetch water that we knew could make us sick. Our children used to fall ill so often, and we spent what little money we had on medicine. The new well your donations built has transformed our lives. It’s not just water; it’s health, time, and hope. Our kids can now attend school regularly, and we can use our time for farming and other productive work. The laughter of healthy children has returned to our village, and for that, we are eternally grateful.`,
  },
  {
    id: '3',
    author: 'Samuel Green',
    title: 'The Power of a Pen',
    image: getImage('story-3')!,
    excerpt: 'Living on the streets, I felt invisible. My thoughts and stories were trapped inside me. Receiving a simple notebook and pen allowed me to reclaim my identity and share my voice with the world.',
    storyText: `Living on the streets, I felt invisible. People would walk past me without a second glance, as if I were a ghost. My thoughts, my dreams, my stories were all trapped inside me, with no way to escape. One day, a volunteer from your organization handed me a simple notebook and a pen. It might seem like a small thing, but to me, it was everything. I started writing down my memories, my poems, my hopes. It was a way to process my pain and to dream of a better future. Writing allowed me to reclaim my identity and share my voice. I am not invisible anymore. I am a writer.`,
  },
  {
    id: '4',
    author: 'Maria Garcia',
    title: 'From Fields to Classroom',
    image: getImage('story-4')!,
    excerpt: 'My family has been farming for generations, but we never had enough to send our children to school. Your support provided scholarships that are helping my daughter become the first in our family to graduate.',
    storyText: `My family has been farming this small plot of land for generations. We work from sunrise to sunset, but we never had enough to dream beyond survival, let alone send our children to school. My daughter, Elena, is bright and curious, always asking questions I couldn't answer. Thanks to your support, she received a scholarship. Now, she goes to school every day, her face beaming with excitement. She wants to become a teacher and help other children in our village. You are not just educating one girl; you are uplifting an entire community and breaking the cycle of poverty.`,
  },
];

export type ImpactLocation = {
  id: string;
  name: string;
  position: { top: string; left: string };
  image: ImagePlaceholder;
  description: string;
};

export const impactLocations: ImpactLocation[] = [
  {
    id: '1',
    name: 'New York, USA',
    position: { top: '35%', left: '23%' },
    image: getImage('impact-1')!,
    description: 'Provided 1,000+ warm meals and shelter during the winter.',
  },
  {
    id: '2',
    name: 'Rural India',
    position: { top: '45%', left: '62%' },
    image: getImage('impact-2')!,
    description: 'Built a new well, providing clean water to over 500 people.',
  },
  {
    id: '3',
    name: 'Nairobi, Kenya',
    position: { top: '55%', left: '52%' },
    image: getImage('impact-1')!,
    description: 'Funded educational materials for 100 children.',
  },
  {
    id: '4',
    name: 'São Paulo, Brazil',
    position: { top: '65%', left: '33%' },
    image: getImage('impact-2')!,
    description: 'Supported a vocational training program for 50 adults.',
  },
];
