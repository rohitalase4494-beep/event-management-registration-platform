import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from '../api/axios'
export default function CreateEvent() {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [startDate, setStartDate] = useState('')
    const [endDate, setEndDate] = useState('' )
    const [mode, setMode] = useState('')
    const [venue, setVenue] = useState('')
    const [capacity, setCapacity] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
     const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const payload = {
      title,
      description,
      startDate,
      endDate,
      venue,
      mode,
      tickets: [
        {
          name: 'General Pass',
          price: 0,
          totalSeats: Number(capacity)
        },
      ],
    };

    console.log('Sending payload:', payload);

    try {
      await API.post('/events', payload);
      navigate('/dashboard');
    } catch (err) {
      console.error('Create Event Error:', err.response?.data || err);
      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Failed to create event.'
      );
    } finally {
      setLoading(false);
    }
  };
    return (
        <div className="max-w-lg mx-auto mt-10 p-6 bg-white border rounded-xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-1">Create New Event</h2>
            <p className="text-sm text-gray-500 mb-5">Fill in the details to publish your event</p>
            {error && (
                <p className="mb-4 p-2.5 bg-red-50 border border-red-200 text-red-600 text-sm rounded">{error}</p>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Event Title</label>
                    <input className="w-full p-2 border rounded-lg" type="text" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g Roborace Workshop 2026" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <input className="w-full p-2 border rounded-lg" type="text" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Describe what attendees will learn or exprience.." />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                    <input className="w-full p-2 border rounded-lg" type="text" value={startDate} onChange={(event) => setStartDate(event.target.value)} placeholder="start date" />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                    <input className="w-full p-2 border rounded-lg" type="text" value={endDate} onChange={(event) => setEndDate(event.target.value)} placeholder="end date" />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">total seat</label>
                    <input className="w-full p-2 border rounded-lg" type="number" value={capacity} onChange={(event) =>setCapacity(event.target.value)} placeholder="enter capacity e.g.100" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Venue</label>
                    <input className="w-full p-2 border rounded-lg" type="text" value={venue} onChange={(event)=>setVenue(event.target.value)} placeholder="enter city e.g. pune" />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Event Mode</label>
                    <select
                        value={mode}
                        onChange={(e) => setMode(e.target.value)}
                        className="w-full p-2 border rounded-lg bg-white"
                    >
                        <option value="Offline">Offline</option>
                        <option value="Online">Online</option>
                        <option value="Hybrid">Hybrid</option>
                    </select>
                </div>
                <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 cursor-pointer" type="submit" disabled={loading}>
                    {loading ? 'publishing...' : 'Publish Event '}
                </button>
            </form>
        </div>
    )
}