import mongoose, { Schema, Document } from 'mongoose'

export interface IContactInfo extends Document {
  phone: string
  whatsapp: string
  email: string
  address: string
  mapEmbed: string
}

const ContactInfoSchema = new Schema<IContactInfo>({
  phone: { type: String, default: '+91-40-1234-5678' },
  whatsapp: { type: String, default: '+91-40-1234-5678' },
  email: { type: String, default: 'info@rajahospital.in' },
  address: { type: String, default: 'Raja Hospital, Hyderabad, Telangana' },
  mapEmbed: { type: String, default: '' },
}, { timestamps: true })

export default mongoose.models.ContactInfo || mongoose.model<IContactInfo>('ContactInfo', ContactInfoSchema)
