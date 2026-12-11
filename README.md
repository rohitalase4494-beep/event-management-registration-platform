Event Management & Registration Platform

A full-stack Event Management and Registration web application built with the MERN stack (MongoDB, Express.js, React.js, and Node.js). The platform enables organizations to create, manage, and track events while allowing attendees to browse events, book seats, and receive unique registration ticket codes.

Features

For Organizations (Admin / Organizers)

Authentication & Authorization: Secure organization registration and login with JWT-based route protection (authMiddleware).

Event Management: Create new events with ticket categories, seat capacities, and schedules, and delete existing events.

Organizer Dashboard: View created events, monitor real-time seat availability, and track attendee registrations.

For Attendees (Users)

Explore Events: Browse all upcoming public events with details and seat availability.

Seamless Seat Booking: Register for events using Name, Email, and Phone number without friction.

Instant Ticket Generation: Automatically generates a unique ticket reference code (e.g., EVT-XXXXXX) upon confirmation and updates available seat counts in real time.

Tech Stack

Frontend: React.js (Vite), React Router, Axios, Tailwind CSS, Lucide Icons

Backend: Node.js, Express.js, JSON Web Tokens (JWT), bcryptjs

Database: MongoDB & Mongoose

Project Structure

event-management-registration-platform/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Event.js
│   │   ├── Organization.js
│   │   ├── Registration.js
│   │   └── TicketCategory.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── eventRoutes.js
│   │   └── registrationRoutes.js
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── api/
    │   │   └── axios.js
    │   ├── components/
    │   │   └── Navbar.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── CreateEvent.jsx
    │   │   ├── Dashbord.jsx
    │   │   ├── EventDetails.jsx
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   └── Register.jsx
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── vite.config.js


Getting Started (Local Setup)

1. Clone the Repository

git clone https://github.com/rohitalase4494-beep/event-management-registration-platform.git
cd event-management-registration-platform


2. Backend Setup

Navigate to the backend directory and install dependencies:

cd backend
npm install


Create a .env file inside the backend folder and add your environment variables:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key


Start the backend server:

npm start


3. Frontend Setup

Open a new terminal, navigate to the frontend directory, and install dependencies:

cd frontend
npm install


Start the Vite development server:

npm run dev


Open http://localhost:5173 in your browser.

API Endpoints Overview

Method

Endpoint

Description

Access

POST

/api/auth/register

Register a new organization

Public

POST

/api/auth/login

Login organization & get JWT token

Public

GET

/api/events

Fetch all available events

Public

POST

/api/events

Create a new event

Protected

DELETE

/api/events/:id

Delete an event

Protected

POST

/api/registrations

Register attendee & book seat

Public

Author

Rohit Dadaso Alase

GitHub: @rohitalase4494-beep
