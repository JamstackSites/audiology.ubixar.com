import type { Day } from '../lib/hours.ts';
type Clinician = { id: string; name: string; role: string; qualifications: string; focus: string; languages: string[]; clinicDays: Day[] };
const audiologist = 'Audiologist';
export const team: Clinician[] = [
  { id: 'maren-okafor', name: 'Dr Maren Okafor', role: 'Principal audiologist', qualifications: 'AuD, MAudA (CCP)', focus: 'Tinnitus and complex hearing loss', languages: ['English'], clinicDays: ['Monday', 'Tuesday', 'Thursday'] },
  { id: 'tomas-reyes', name: 'Tomás Reyes', role: audiologist, qualifications: 'MClinAud, MAudA (CCP)', focus: 'Hearing aid fitting and fine-tuning', languages: ['English', 'Spanish'], clinicDays: ['Tuesday', 'Wednesday', 'Thursday', 'Saturday'] },
  { id: 'priya-nandakumar', name: 'Priya Nandakumar', role: audiologist, qualifications: 'MAud, MAudA (CCP)', focus: "Children's hearing and earwax microsuction", languages: ['English', 'Tamil'], clinicDays: ['Monday', 'Wednesday', 'Friday'] },
];
