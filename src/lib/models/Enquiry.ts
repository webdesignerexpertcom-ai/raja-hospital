import mongoose, { Schema, Document } from 'mongoose'

export interface IEnquiry extends Document {
  name: string
  phone: string
  email: string
  service: string
  message: string
  status: 'new' | 'read' | 'resolved'
  createdAt: Date
}

const EnquirySchema = new Schema<IEnquiry>({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, default: '' },
  service: { type: String, default: '' },
  message: { type: String, required: true },
  status: { type: String, enum: ['new', 'read', 'resolved'], default: 'new' },
}, { timestamps: true })

export default mongoose.models.Enquiry || mongoose.model<IEnquiry>('Enquiry', EnquirySchema)
