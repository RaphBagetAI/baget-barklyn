import { NextResponse } from 'next/server';

// In-memory representation of vetted walkers (demo data)
const vettedWalkers = [
  {
    id: 'walker_1',
    name: 'Jesse Thompson',
    rating: 4.9,
    completedWalks: 124,
    bio: 'Experienced Brooklyn native with love for dogs and GPS savvy.',
    verified: true
  },
  {
    id: 'walker_2',
    name: 'Maria Lopez',
    rating: 4.8,
    completedWalks: 98,
    bio: 'Certified animal care specialist and neighborhood dog lover.',
    verified: true
  },
  {
    id: 'walker_3',
    name: 'Ethan Kim',
    rating: 4.7,
    completedWalks: 150,
    bio: 'Top-rated with stellar GPS-tracking and communication skills.',
    verified: true
  }
];

export async function GET() {
  return NextResponse.json(vettedWalkers);
}