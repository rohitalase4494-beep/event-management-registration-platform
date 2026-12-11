import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Organization',
      required: true,
    },
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true },
    bannerUrl: { type: String, default: '' },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    venue: { type: String, required: true },
    mode: { type: String, enum: ['Online', 'Offline', 'Hybrid'], default: 'Offline' },
    themeColor: { type: String, default: '#2563eb' },
    agenda: [{ time: String, topic: String, speaker: String }],
    speakers: [{ name: String, role: String, photoUrl: String }],
    faqs: [{ question: String, answer: String }],
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Event = mongoose.model('Event', eventSchema);
export default Event;
