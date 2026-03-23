import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import About from '@/lib/models/About'

export async function GET() {
  await connectDB()
  const about = await About.findOne()
  return NextResponse.json(about || {})
}

export async function PUT(request: Request) {
  try {
    await connectDB()
    const body = await request.json()
    let about = await About.findOne()
    
    if (about) {
      about = await About.findByIdAndUpdate(about._id, body, { new: true })
    } else {
      about = await About.create(body)
    }
    
    return NextResponse.json(about)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
