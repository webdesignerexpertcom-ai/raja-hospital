import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Enquiry from '@/lib/models/Enquiry'

export async function POST(request: Request) {
  try {
    await connectDB()
    const body = await request.json()
    
    // Simple validation
    if (!body.name || !body.phone || !body.message) {
      return NextResponse.json({ error: 'Name, phone and message are required' }, { status: 400 })
    }
    
    const enquiry = await Enquiry.create({
      ...body,
      status: 'new'
    })
    
    return NextResponse.json({ message: 'Enquiry submitted successfully', id: enquiry._id })
  } catch (error: any) {
    console.error('Enquiry submission error:', error)
    return NextResponse.json({ error: 'Failed to submit enquiry' }, { status: 500 })
  }
}
