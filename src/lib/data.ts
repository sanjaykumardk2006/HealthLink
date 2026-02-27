import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard,
  HeartPulse,
  Stethoscope,
  Calendar,
  Hospital,
  ShieldCheck,
  Baby,
  Brain,
} from 'lucide-react';

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  label?: string;
}

export const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Symptom Checker',
    href: '/symptom-checker',
    icon: HeartPulse,
  },
  {
    title: 'Find a Doctor',
    href: '/doctors',
    icon: Stethoscope,
  },
  {
    title: 'Appointments',
    href: '/appointments',
    icon: Calendar,
  },
];

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  rating: number;
  reviews: number;
  image: string;
  description: string;
};

export const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Chen',
    specialty: 'Cardiology',
    hospital: 'Unity Health Toronto',
    rating: 4.9,
    reviews: 215,
    image: 'doctor-avatar-1',
    description: 'Dr. Chen is a board-certified cardiologist with over 15 years of experience in treating heart conditions.'
  },
  {
    id: '2',
    name: 'Dr. Michael Ramirez',
    specialty: 'Pediatrics',
    hospital: 'SickKids',
    rating: 4.8,
    reviews: 189,
    image: 'doctor-avatar-2',
    description: 'A dedicated pediatrician known for his compassionate care and expertise in child health.'
  },
  {
    id: '3',
    name: 'Dr. Emily Carter',
    specialty: 'Dermatology',
    hospital: 'Women\'s College Hospital',
    rating: 4.9,
    reviews: 302,
    image: 'doctor-avatar-3',
    description: 'Dr. Carter specializes in both medical and cosmetic dermatology, offering cutting-edge treatments.'
  },
  {
    id: '4',
    name: 'Dr. James Patel',
    specialty: 'Neurology',
    hospital: 'Mount Sinai Hospital',
    rating: 4.7,
    reviews: 154,
    image: 'doctor-avatar-4',
    description: 'Expert in diagnosing and treating disorders of the nervous system, including migraines and epilepsy.'
  },
];

export type Hospital = {
  id: string;
  name: string;
  location: string;
  image: string;
};

export const hospitals: Hospital[] = [
    {
        id: '1',
        name: 'Unity Health Toronto',
        location: 'Toronto, ON',
        image: 'https://picsum.photos/seed/hospital1/400/250'
    },
    {
        id: '2',
        name: 'SickKids',
        location: 'Toronto, ON',
        image: 'https://picsum.photos/seed/hospital2/400/250'
    },
    {
        id: '3',
        name: 'Women\'s College Hospital',
        location: 'Toronto, ON',
        image: 'https://picsum.photos/seed/hospital3/400/250'
    },
    {
        id: '4',
        name: 'Mount Sinai Hospital',
        location: 'Toronto, ON',
        image: 'https://picsum.photos/seed/hospital4/400/250'
    }
];


export type Appointment = {
  id: string;
  doctor: Doctor;
  date: string;
  time: string;
  status: 'Upcoming' | 'Past';
  consultationId: string;
};

export const appointments: Appointment[] = [
  {
    id: '1',
    doctor: doctors[0],
    date: '2024-08-15',
    time: '10:30 AM',
    status: 'Upcoming',
    consultationId: 'consult-123'
  },
  {
    id: '2',
    doctor: doctors[2],
    date: '2024-08-20',
    time: '02:00 PM',
    status: 'Upcoming',
    consultationId: 'consult-124'
  },
  {
    id: '3',
    doctor: doctors[1],
    date: '2024-07-22',
    time: '09:00 AM',
    status: 'Past',
    consultationId: 'consult-125'
  },
];

export const specialties = [
  { value: 'all', label: 'All Specialties', icon: Stethoscope },
  { value: 'cardiology', label: 'Cardiology', icon: HeartPulse },
  { value: 'dermatology', label: 'Dermatology', icon: ShieldCheck },
  { value: 'pediatrics', label: 'Pediatrics', icon: Baby },
  { value: 'neurology', label: 'Neurology', icon: Brain },
] as const;
