import mongoose, { Schema, Document } from 'mongoose'

export interface IHero extends Document {
  title: string
  titleHighlight: string
  subtitle: string
  bgImage: string
  cta1Text: string
  cta1Link: string
  cta2Text: string
  cta2Link: string
  badge: string
  updatedAt: Date
}

const HeroSchema = new Schema<IHero>({
  title: { type: String, default: 'Compassionate Care' },
  titleHighlight: { type: String, default: 'You Can Trust' },
  subtitle: { type: String, default: '24/7 multi-specialty healthcare in Hyderabad — where expert medicine meets heartfelt compassion.' },
  bgImage: { type: String, default: '/hospital-hero.jpg' },
  cta1Text: { type: String, default: '📅 Book Appointment' },
  cta1Link: { type: String, default: '#contact' },
  cta2Text: { type: String, default: '📞 Call Now' },
  cta2Link: { type: String, default: 'tel:+914012345678' },
  badge: { type: String, default: '🚑 24/7 Emergency Care Available' },
}, { timestamps: true })

export default mongoose.models.Hero || mongoose.model<IHero>('Hero', HeroSchema)
