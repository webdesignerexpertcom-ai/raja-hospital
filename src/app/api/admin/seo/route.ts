import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Seo from '@/lib/models/Seo'

export async function GET(request: Request) {
  await connectDB()
  const { searchParams } = new URL(request.url)
  const page = searchParams.get('page') || 'home'
  const seo = await Seo.findOne({ page })
  return NextResponse.json(seo || {})
}

export async function PUT(request: Request) {
  try {
    await connectDB()
    const body = await request.json()
    const { page, ...rest } = body
    
    const updated = await Seo.findOneAndUpdate({ page }, { ...rest }, { new: true, upsert: true })
    return NextResponse.json(updated)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
