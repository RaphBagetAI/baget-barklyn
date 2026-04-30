import { NextResponse } from 'next/server';

// In-memory user store (demo only)
const users = [
  { id: 'user_1', name: 'Linda Parks', role: 'owner', email: 'linda.parks@example.com' },
  { id: 'user_2', name: 'Tom Reynolds', role: 'walker', email: 'tom.reynolds@example.com' }
];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (id) {
    const user = users.find(u => u.id === id);
    if (user) {
      return NextResponse.json(user);
    } else {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
  }
  return NextResponse.json(users);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, role } = body;
    if (!name || !email || !role) {
      return NextResponse.json({ error: 'Missing required user fields' }, { status: 400 });
    }
    const newUser = {
      id: `user_${Date.now()}`,
      name,
      email,
      role
    };
    users.push(newUser);
    return NextResponse.json(newUser, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid JSON or server error' }, { status: 500 });
  }
}