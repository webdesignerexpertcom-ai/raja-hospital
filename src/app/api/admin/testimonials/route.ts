import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Testimonial from '@/lib/models/Testimonial'

export async function GET() {
  await connectDB()
  const testimonials = await Testimonial.find().sort({ createdAt: -1 })
  return NextResponse.json(testimonials)
}

export async function POST(request: Request) {
  try {
    await connectDB()
    const body = await request.json()
    const testimonial = await Testimonial.create(body)
    return NextResponse.json(testimonial)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
