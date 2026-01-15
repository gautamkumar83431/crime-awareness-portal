import mongoose from 'mongoose';

const crimeSchema = new mongoose.Schema(
  {
    crimeType: { type: String, required: true }, // renamed from `type`
    description: { type: String, required: true },
    location: { type: String, required: true },
    severity: { type: String, enum: ['low', 'medium', 'high'], default: 'low' },
    anonymous: { type: Boolean, default: false },
    reporter: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    verified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Crime', crimeSchema);
