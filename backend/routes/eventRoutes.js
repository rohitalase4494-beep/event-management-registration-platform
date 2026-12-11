import express from 'express';
import Event from '../models/Event.js';
import TicketCategory from '../models/TicketCategory.js';
import { protect } from '../middleware/authMiddleware.js';
import Registration from '../models/Registration.js';

const router = express.Router();


const createSlug = (title) => {
  const baseSlug = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `${baseSlug}-${randomSuffix}`;
};


router.post('/', protect, async (req, res) => {
  try {
    const {
      title,
      description,
      bannerUrl,
      startDate,
      endDate,
      venue,
      mode,
      themeColor,
      agenda,
      speakers,
      faqs,
      tickets, // Array: [{ name, price, totalSeats }]
    } = req.body;

    if (!title || !description || !startDate || !endDate || !venue) {
      return res.status(400).json({ message: 'please fill in all requared event details.' });
    }

    const slug = createSlug(title);

    const event = await Event.create({
      organizationId: req.organization._id,
      title,
      slug,
      description,
      bannerUrl: bannerUrl || '',
      startDate,
      endDate,
      venue,
      mode: mode || 'Offline',
      themeColor: themeColor || '#2563eb',
      agenda: agenda || [],
      speakers: speakers || [],
      faqs: faqs || [],
    });

    let createdTickets = [];
    if (tickets && Array.isArray(tickets) && tickets.length > 0) {
      const ticketDocs = tickets.map((t) => ({
        eventId: event._id,
        name: t.name,
        price: Number(t.price) || 0,
        totalSeats: Number(t.totalSeats) || 50,
      }));
      createdTickets = await TicketCategory.insertMany(ticketDocs);
    }

    res.status(201).json({ event, tickets: createdTickets });
  } catch (error) {
    res.status(500).json({ message: 'Event creation failed', error: error.message });
  }
});


router.get('/my-events', protect, async (req, res) => {
  try {
    const events = await Event.find({ organizationId: req.organization._id })
      .sort({ createdAt: -1 })
      .lean();

    const eventsWithTickets = await Promise.all(
      events.map(async (ev) => {
        const tickets = await TicketCategory.find({ eventId: ev._id });
        return { ...ev, tickets };
      })
    );

    res.json(eventsWithTickets);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching events', error: error.message });
  }
});


router.get('/', async (req, res) => {
  try {
    const events = await Event.find({ isPublished: true })
      .populate('organizationId', 'name logoUrl')
      .sort({ startDate: 1 })
      .lean();

    const eventsWithTickets = await Promise.all(
      events.map(async (ev) => {
        const tickets = await TicketCategory.find({ eventId: ev._id });
        return { ...ev, tickets };
      })
    );

    res.json(eventsWithTickets);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching public events', error: error.message });
  }
});


router.get('/:id/registrations', protect, async (req, res) => {
  try {
    const registrations = await Registration.find({ eventId: req.params.id });
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching registrations', error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('organizationId', 'name logoUrl description')
      .lean();

    if (!event) {
      return res.status(404).json({ message: 'Event not found.' });
    }

    const tickets = await TicketCategory.find({ eventId: event._id });
    res.json({ ...event, tickets });
  } catch (error) {
    res.status(500).json({ message: 'Error loading event details', error: error.message });
  }
});


router.put('/:id', protect, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found.' });
    }

    if (event.organizationId.toString() !== req.organization._id.toString()) {
      return res.status(403).json({ message: 'you are not authorized to edit this event.' });
    }

    const updatedEvent = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json(updatedEvent);
  } catch (error) {
    res.status(500).json({ message: 'Error updating event', error: error.message });
  }
});

export default router;

