import mongoose, { Schema, Document } from 'mongoose'

export interface IWhyUs extends Document {
  title: string
  items: { icon: string; title: string; description: string }[]
}

const WhyUsSchema = new Schema<IWhyUs>({
  title: { type: String, default: 'Why Choose Raja Hospital?' },
  items: { type: [{ icon: String, title: String, description: String }], default: [
    { icon: '👨‍⚕️', title: 'Experienced Doctors', description: '100+ specialists with national & international credentials' },
    { icon: '🕐', title: '24/7 Availability', description: 'Always open — emergency, OPD, and lab services round the clock' },
    { icon: '💰', title: 'Affordable Care', description: 'Transparent billing, insurance support, and flexible payment options' },
    { icon: '🔬', title: 'Advanced Diagnostics', description: 'State-of-the-art equipment for precise, rapid diagnoses' },
    { icon: '❤️', title: 'Personalized Treatment', description: 'Every patient is unique — care plans tailored just for you' },
  ]},
}, { timestamps: true })

export default mongoose.models.WhyUs || mongoose.model<IWhyUs>('WhyUs', WhyUsSchema)
