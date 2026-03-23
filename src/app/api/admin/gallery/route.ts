import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import GalleryImage from '@/lib/models/GalleryImage'

export async function GET() {
  await connectDB()
  const images = await GalleryImage.find().sort({ order: 1 })
  return NextResponse.json(images)
}

export async function POST(request: Request) {
  try {
    await connectDB()
    const body = await request.json()
    const image = await GalleryImage.create(body)
    return NextResponse.json(image)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
