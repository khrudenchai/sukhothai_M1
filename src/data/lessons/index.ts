import type { LessonData } from '../../types';
import { lessons1to3 } from './lessons1to3';
import { lessons4to6 } from './lessons4to6';
import { lessons7to9 } from './lessons7to9';

export const ALL_LESSONS: LessonData[] = [
  ...lessons1to3,
  ...lessons4to6,
  ...lessons7to9,
];

export function getLessonById(id: number): LessonData | undefined {
  return ALL_LESSONS.find((lesson) => lesson.id === id);
}

export const PHRA_RUANG_KINGS = [
  { order: 1, name: 'พ่อขุนศรีอินทราทิตย์', reign: 'ราว พ.ศ. 1792 – ไม่แน่ชัด' },
  { order: 2, name: 'พ่อขุนบานเมือง', reign: 'สิ้นสุดรัชกาล พ.ศ. 1822' },
  { order: 3, name: 'พ่อขุนรามคำแหงมหาราช', reign: 'พ.ศ. 1822 – ราว พ.ศ. 1841' },
  { order: 4, name: 'พระยาเลอไทย', reign: 'ราว พ.ศ. 1841 – ไม่แน่ชัด' },
  { order: 5, name: 'พระยางั่วนำถม', reign: 'สิ้นสุดรัชกาล พ.ศ. 1890' },
  { order: 6, name: 'พระมหาธรรมราชาที่ 1 (ลิไทย)', reign: 'พ.ศ. 1890 – ระหว่าง พ.ศ. 1911–1917' },
  { order: 7, name: 'พระมหาธรรมราชาที่ 2', reign: 'ระหว่าง พ.ศ. 1911–1917 – พ.ศ. 1942' },
  { order: 8, name: 'พระมหาธรรมราชาที่ 3 (ไสลือไทย)', reign: 'พ.ศ. 1942 – พ.ศ. 1962' },
  { order: 9, name: 'พระมหาธรรมราชาที่ 4 (บรมปาล)', reign: 'พ.ศ. 1962 – พ.ศ. 1981' },
];
