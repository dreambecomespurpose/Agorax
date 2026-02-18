import { Schema, model } from 'mongoose'

const DebateRoomSchema = new Schema({
  roomId: { type: String, required: true, unique: true },
  topic: { type: String, required: true },
  teamA: {
    code: String,           // e.g. "A87432"
    members: [Object],    // up to 3
    totalScore: { type: Number, default: 0 }
  },
  teamB: {
    code: String,
    members: [Object],
    totalScore: { type: Number, default: 0 }
  },
  currentRound: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ['waiting', 'prep', 'active', 'ended'],
    default: 'waiting'
  },
  rounds: [{
    roundNum: Number,
    transcripts: {
      teamA: String,
      teamB: String
    },
    scores: {
      teamA: Object,  
      teamB: Object
    },
    aiFeedback: String
  }],
  winnerId: { type: String, default: null },
  createdAt: { type: Date, default: Date.now },
  endedAt: Date
})

export default model('DebateRoom', DebateRoomSchema)