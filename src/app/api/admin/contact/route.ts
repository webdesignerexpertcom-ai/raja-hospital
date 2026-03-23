import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import ContactInfo from '@/lib/models/ContactInfo'

export async function GET() {
  await connectDB()
  const info = await ContactInfo.findOne()
  return NextResponse.json(info || {})
}

export async function PUT(request: Request) {
  try {
    await connectDB()
    const body = await request.json()
    let info = await ContactInfo.findOne()
    
    if (info) {
      info = await ContactInfo.findByIdAndUpdate(info._id, body, { new: true })
    } else {
      info = await ContactInfo.create(body)
    }
    
    return NextResponse.json(info)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
