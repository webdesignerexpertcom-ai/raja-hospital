import mongoose, { Schema, Document } from 'mongoose'

interface IStat { label: string; value: string }

export interface IAbout extends Document {
  heading: string
  description: string[]
  promise: string
  image: string
  stats: IStat[]
  updatedAt: Date
}

const AboutSchema = new Schema<IAbout>({
  heading: { type: String, default: 'Trusted Care for Every Family' },
  description: { type: [String], default: [
    'Raja Hospital (రాజా హాస్పిటల్) has been Hyderabad\'s most trusted healthcare partner for over 15 years.',
    'Our team of 100+ dedicated specialists work around the clock to ensure every patient feels heard, cared for, and confident in their treatment journey.',
  ]},
  promise: { type: String, default: 'Affordable, transparent, and patient-first healthcare — every single day.' },
  image: { type: String, default: '/hospital-hero.jpg' },
  stats: { type: [{ label: String, value: String }], default: [
    { label: 'Years of Service', value: '15+' },
    { label: 'Patients Treated', value: '50,000+' },
    { label: 'Expert Doctors', value: '100+' },
    { label: 'Specialties', value: '20+' },
    { label: 'Deliveries', value: '10,000+' },
    { label: 'Patient Rating', value: '4.9★' },
  ]},
}, { timestamps: true })

export default mongoose.models.About || mongoose.model<IAbout>('About', AboutSchema)
