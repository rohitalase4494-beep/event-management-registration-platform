import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { organization } = useAuth();
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [selectedEventTitle, setSelectedEventTitle] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyEvents = async () => {
      try {
        const { data } = await API.get('/events/my-events');
        setEvents(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyEvents();
  }, []);

  const handleViewRegistrations = async (event) => {
    setSelectedEventTitle(event.title);
    try {
      const { data } = await API.get(`/events/${event._id}/registrations`);
      setRegistrations(data);
    } catch (err) {
      setRegistrations([]);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    try {
      await API.delete(`/events/${id}`);
      setEvents(events.filter((ev) => ev._id !== eventId));
    } catch (err) {
      alert(err.response?.data?.message||'Failed to delete event.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-8 p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          {organization?.name || 'Organization'} Dashboard
        </h1>
        <Link
          to="/create-event"
          className="bg-indigo-600 text-white px-4 py-2 rounded text-sm"
        >
          + Create Event
        </Link>
      </div>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : events.length === 0 ? (
        <p className="text-gray-600 bg-white p-6 border rounded">
          No events created yet.{' '}
          <Link to="/create-event" className="text-indigo-600 underline">
            Create one now
          </Link>
        </p>
      ) : (
        <div className="space-y-3">
          {events.map((ev) => (
            <div
              key={ev._id}
              className="p-4 bg-white border rounded flex justify-between items-center"
            >
              <div>
                <h3 className="font-bold text-gray-800">{ev.title}</h3>
                <p className="text-sm text-gray-500">
                  {new Date(ev.startDate).toLocaleDateString()} | {ev.venue} | Capacity: {ev.tickets?.[0]?.totalSeats || ev.capacity || 50}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleViewRegistrations(ev)}
                  className="px-3 py-1 text-sm bg-gray-100 text-gray-800 border rounded"
                >
                  Registrations
                </button>
                <button
                  onClick={() => handleDelete(ev._id)}
                  className="px-3 py-1 text-sm bg-red-600 text-white rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedEventTitle && (
        <div className="mt-6 p-4 bg-white border rounded">
          <h2 className="text-lg font-bold mb-3">
            Registrations: {selectedEventTitle} ({registrations.length})
          </h2>

          {registrations.length === 0 ? (
            <p className="text-sm text-gray-500">No registrations yet.</p>
          ) : (
            <table className="w-full text-left border text-sm">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="p-2">#</th>
                  <th className="p-2">Name</th>
                  <th className="p-2">Email</th>
                  <th className="p-2">Phone</th>
                  <th className="p-2">Ticket Code</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map((reg, index) => (
                  <tr key={reg._id || index} className="border-b">
                    <td className="p-2">{index + 1}</td>
                    <td className="p-2">{reg.attendeeName}</td>
                    <td className="p-2">{reg.attendeeEmail}</td>
                     <td className="p-2">{reg.attendeePhone}</td>
                    <td className="p-2">{reg.ticketCode}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}