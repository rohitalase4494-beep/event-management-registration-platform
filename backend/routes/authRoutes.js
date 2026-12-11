import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Organization from '../models/Organization.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

//  Organization Sign-up (POST /api/auth/register)
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password, logoUrl, description } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: 'Please fill allrequired details.' });
    }

    const existingOrg = await Organization.findOne({ email });
    if (existingOrg) {
      return res.status(400).json({ message: 'this email is alredy registerd.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const organization = await Organization.create({
      name,
      email,
      phone,
      password: hashedPassword,
      logoUrl: logoUrl || '',
      description: description || '',
    });

    res.status(201).json({
      _id: organization._id,
      name: organization.name,
      email: organization.email,
      phone: organization.phone,
      logoUrl: organization.logoUrl,
      description: organization.description,
      token: generateToken(organization._id),
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});


router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const organization = await Organization.findOne({ email });
    if (!organization) {
      return res.status(401).json({ message: 'Email and password both are wrong.' });
    }

    const isMatch = await bcrypt.compare(password, organization.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Email and password both are wrong.' });
    }

    res.json({
      _id: organization._id,
      name: organization.name,
      email: organization.email,
      phone: organization.phone,
      logoUrl: organization.logoUrl,
      description: organization.description,
      token: generateToken(organization._id),
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});


router.get('/me', protect, async (req, res) => {
  res.json(req.organization);
});

export default router;