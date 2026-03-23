import mongoose, { Schema, Document } from 'mongoose'

export interface ISeo extends Document {
  page: string // e.g., 'home', 'about'
  title: string
  description: string
  keywords: string
}

const SeoSchema = new Schema<ISeo>({
  page: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  keywords: { type: String, default: '' },
}, { timestamps: true })

export default mongoose.models.Seo || mongoose.model<ISeo>('Seo', SeoSchema)
