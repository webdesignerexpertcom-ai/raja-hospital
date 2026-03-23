import mongoose, { Schema, Document } from 'mongoose'

export interface IService extends Document {
  title: string
  description: string
  icon: string
  link: string
  linkText: string
  order: number
  active: boolean
}

const ServiceSchema = new Schema<IService>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, default: '🏥' },
  link: { type: String, default: '#contact' },
  linkText: { type: String, default: 'Learn More' },
  order: { type: Number, default: 0 },
  active: { type: Boolean, default: true },
}, { timestamps: true })

export default mongoose.models.Service || mongoose.model<IService>('Service', ServiceSchema)
