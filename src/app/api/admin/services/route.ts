import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Service from '@/lib/models/Service'

export async function GET() {
  await connectDB()
  const services = await Service.find().sort({ order: 1 })
  return NextResponse.json(services)
}

export async function POST(request: Request) {
  try {
    await connectDB()
    const body = await request.json()
    const service = await Service.create(body)
    return NextResponse.json(service)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
