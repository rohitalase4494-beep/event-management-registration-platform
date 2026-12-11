import express from 'express';
import Event from '../models/Event.js';
import TicketCategory from '../models/TicketCategory.js';
import Registration from '../models/Registration.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();


const generateTicketCode = () => {
  return 'EVT-' + Math.floor(100000 + Math.random() * 900000);
};


router.post('/', async (req, res) => {
  try {
    const {
      eventId,
      ticketCategoryId,
      attendeeName,
      attendeeEmail,
      attendeePhone,
      quantity,
    } = req.body;

    const qty = Number(quantity) || 1;

    if (!eventId || !ticketCategoryId || !attendeeName || !attendeeEmail || !attendeePhone) {
      return res.status(400).json({ message: 'please fill in all required details.' });
    }

    const ticketCategory = await TicketCategory.findById(ticketCategoryId);
    if (!ticketCategory) {
      return res.status(404).json({ message: 'ticket category not found.' });
    }

    const availableSeats = ticketCategory.totalSeats - ticketCategory.soldSeats;
    if (availableSeats < qty) {
      return res.status(400).json({
        message:`only${availableSeats}seats are available.`,
      });
    }

    const totalAmount = ticketCategory.price * qty;

    const registration = await Registration.create({
      eventId,
      ticketCategoryId,
      attendeeName,
      attendeeEmail,
      attendeePhone,
      quantity: qty,
      totalAmount,
      ticketCode: generateTicketCode(),
    });

    
    ticketCategory.soldSeats += qty;
    await ticketCategory.save();

    const populatedReg = await Registration.findById(registration._id)
      .populate('eventId', 'title startDate venue mode')
      .populate('ticketCategoryId', 'name price');

    res.status(201).json(populatedReg);
  } catch (error) {
    res.status(500).json({ message: 'Registration failed', error: error.message });
  }
});
router.get('/event/:eventId', protect, async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);
    if (!event) {
      return res.status(404).json({ message: 'event not found.' });
    }

    if (event.organizationId.toString() !== req.organization._id.toString()) {
      return res.status(403).json({ message: 'you are not authorized to view this data.' });
    }

    const registrations = await Registration.find({ eventId: req.params.eventId })
      .populate('ticketCategoryId', 'name price')
      .sort({ createdAt: -1 });

    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching registrations', error: error.message });
  }
});

router.get('/ticket/:ticketCode', async (req, res) => {
  try {
    const registration = await Registration.findOne({
      ticketCode: req.params.ticketCode.toUpperCase(),
    })
      .populate('eventId', 'title startDate endDate venue mode bannerUrl')
      .populate('ticketCategoryId', 'name price');

    if (!registration) {
      return res.status(404).json({ message: 'Ticket not found.' });
    }

    res.json(registration);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching ticket', error: error.message });
  }
});

export default router