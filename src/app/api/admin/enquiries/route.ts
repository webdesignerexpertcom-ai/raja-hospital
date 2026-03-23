import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Enquiry from '@/lib/models/Enquiry'

export async function GET() {
  await connectDB()
  const enquiries = await Enquiry.find().sort({ createdAt: -1 })
  return NextResponse.json(enquiries)
}

export async function PUT(request: Request) {
  try {
    await connectDB()
    const { id, status } = await request.json()
    const updated = await Enquiry.findByIdAndUpdate(id, { status }, { new: true })
    return NextResponse.json(updated)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    await connectDB()
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    await Enquiry.findByIdAndDelete(id)
    return NextResponse.json({ message: 'Deleted' })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
