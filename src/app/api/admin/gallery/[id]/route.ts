import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import GalleryImage from '@/lib/models/GalleryImage'

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    await connectDB()
    const deleted = await GalleryImage.findByIdAndDelete(params.id)
    if (!deleted) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json({ message: 'Deleted successfully' })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
