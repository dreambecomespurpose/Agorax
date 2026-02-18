import { Schema, model } from 'mongoose'

const UserSchema = new Schema({
  displayName: String,
  email: { type: String, unique: true },
  passwordHash: String,
  role: { type: String, enum: ['participant', 'admin'], default: 'participant' },
  stats: {
    wins: { type: Number, default: 0 },
    losses: { type: Number, default: 0 },
    avgScore: { type: Number, default: 0 }
  },
  createdAt: { type: Date, default: Date.now }
})
export default model('User', UserSchema)