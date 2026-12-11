import mongoose from 'mongoose';

const ticketCategorySchema = new mongoose.Schema(
  {
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
    },
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0, default: 0 },
    totalSeats: { type: Number, required: true, min: 1 },
    soldSeats: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const TicketCategory = mongoose.model('TicketCategory', ticketCategorySchema);
export default TicketCategory;