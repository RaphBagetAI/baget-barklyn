import { NextResponse } from 'next/server';

// In-memory store for walks (for MVP/demo purposes).
// Each walk: {id, ownerId, walkerId, status, startTime, endTime, gpsTrack: [{lat, lng, timestamp}], report}
let walks = [];

export async function GET(request) {
  // List all walks - in real app, filter by user, add pagination
  return NextResponse.json(walks);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { ownerId, walkerId, startTime, endTime, gpsTrack, report } = body;

    if (!ownerId || !walkerId || !startTime || !endTime || !gpsTrack) {
      return NextResponse.json({ error: 'Missing required walk fields' }, { status: 400 });
    }

    // Basic validation on GPS track shape
    if (!Array.isArray(gpsTrack) || gpsTrack.length === 0) {
      return NextResponse.json({ error: 'GPS track must be a non-empty array' }, { status: 400 });
    }

    const walkId = `walk_${Date.now()}`;
    const newWalk = {
      id: walkId,
      ownerId,
      walkerId,
      status: 'completed',
      startTime: new Date(startTime).toISOString(),
      endTime: new Date(endTime).toISOString(),
      gpsTrack,
      report: report || '',
    };

    walks.push(newWalk);
    return NextResponse.json(newWalk, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: 'Invalid JSON or server error' }, { status: 500 });
  }
}