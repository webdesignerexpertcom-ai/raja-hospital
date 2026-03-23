import mongoose, { Schema, Document } from 'mongoose'

export interface IAdminUser extends Document {
  email: string
  passwordHash: string
  name: string
}

const AdminUserSchema = new Schema<IAdminUser>({
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  name: { type: String, default: 'Admin' },
}, { timestamps: true })

export default mongoose.models.AdminUser || mongoose.model<IAdminUser>('AdminUser', AdminUserSchema)
