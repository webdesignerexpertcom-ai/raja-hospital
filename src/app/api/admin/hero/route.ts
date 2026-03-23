import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Hero from '@/lib/models/Hero'

export async function GET() {
  await connectDB()
  const hero = await Hero.findOne()
  return NextResponse.json(hero || {})
}

export async function PUT(request: Request) {
  try {
    await connectDB()
    const body = await request.json()
    
    let hero = await Hero.findOne()
    if (hero) {
      hero = await Hero.findByIdAndUpdate(hero._id, body, { new: true })
    } else {
      hero = await Hero.create(body)
    }
    
    return NextResponse.json(hero)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
