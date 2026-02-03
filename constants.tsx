
import React from 'react';
import { FacultyMember, CommitteeMember, ProgramSession, Workshop } from './types';

export const COLORS = {
  bg: '#0B0F14',
  surface: '#121826',
  gold: '#C9A24D',
  teal: '#2EC4B6',
  textPrimary: '#E6EAF0',
  textSecondary: '#9AA4B2',
  border: '#1F2937'
};

export const FACULTY: FacultyMember[] = [
  {
    id: 'f1',
    name: 'Dr. Elizabeth Thorne',
    designation: 'Sr. Consultant Gynaecology',
    institution: 'Royal College of Surgeons, UK',
    imageUrl: 'https://picsum.photos/seed/doc1/400/400',
    category: 'Keynote'
  },
  {
    id: 'f2',
    name: 'Dr. Rajesh Khanna',
    designation: 'Professor of OBGYN',
    institution: 'AIIMS, New Delhi',
    imageUrl: 'https://picsum.photos/seed/doc2/400/400',
    category: 'National'
  },
  {
    id: 'f3',
    name: 'Dr. Sarah Chen',
    designation: 'Director of Reproductive Medicine',
    institution: 'National University Hospital, Singapore',
    imageUrl: 'https://picsum.photos/seed/doc3/400/400',
    category: 'International'
  }
];

export const COMMITTEE: CommitteeMember[] = [
  { id: 'c1', name: 'Dr. Anita Desai', role: 'Organizing Chairperson', imageUrl: 'https://picsum.photos/seed/com1/400/400' },
  { id: 'c2', name: 'Dr. Vikram Seth', role: 'Organizing Secretary', imageUrl: 'https://picsum.photos/seed/com2/400/400' },
  { id: 'c3', name: 'Dr. Meera Nair', role: 'Scientific Chairperson', imageUrl: 'https://picsum.photos/seed/com3/400/400' }
];

export const WORKSHOPS: Workshop[] = [
  {
    id: 'w1',
    title: 'Advanced Laparoscopy Masterclass',
    price: 15000,
    description: 'Hands-on training on pelvic anatomy and suturing techniques.',
    slots: 30,
    imageUrl: 'https://picsum.photos/seed/ws1/600/400'
  },
  {
    id: 'w2',
    title: 'Infertility & IVF Management',
    price: 12000,
    description: 'Comprehensive guide to ovarian stimulation and lab protocols.',
    slots: 50,
    imageUrl: 'https://picsum.photos/seed/ws2/600/400'
  }
];

export const PROGRAM: ProgramSession[] = [
  { id: 's1', time: '09:00 AM', topic: 'Keynote: Future of Fetal Medicine', speaker: 'Dr. Elizabeth Thorne', hall: 'Main Hall A' },
  { id: 's2', time: '11:00 AM', topic: 'Debate: Robotic vs Laparoscopic Surgery', speaker: 'Dr. Rajesh Khanna', hall: 'Hall B' },
  { id: 's3', time: '02:00 PM', topic: 'Workshop: High-Risk Pregnancy Protocols', speaker: 'Dr. Sarah Chen', hall: 'Hall C' }
];
