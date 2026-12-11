import { useEffect, useState } from "react"
import API from "../api/axios"
import { Link } from "react-router-dom"

function Home() {
    const [events, setEvents] = useState('')
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const { data } = await API.get('/events')
                setEvents(data)
            } catch (err) {
                console.log("Error fetching events:", err);
            } finally {
                setLoading(false)
            }
        }
        fetchEvents()
    }, [])
    const filterEvents = Array.isArray(events)
        ? events.filter(
            (ev) =>
                ev.title?.toLowerCase().includes(search.toLowerCase()) ||
                ev.venue?.toLowerCase().includes(search.toLowerCase())
        )
        : [];
    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-2">Upcoming Events</h1>
                <input
                    type="text"
                    placeholder="Search events by name or city..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded"
                />
            </div>

            {loading ? (
                <p className="text-gray-500">Loading events...</p>
            ) : filterEvents.length === 0 ? (
                <p className="text-gray-500">No events found.</p>
            ) : (
                <div className="grid md:grid-cols-2 gap-4">
                    {filterEvents.map((event) => (
                        <div key={event._id} className="bg-white p-4 border border-gray-200 rounded-lg">
                            <p className="text-xs text-indigo-600 font-semibold">
                                {event.organization?.name || 'Organization'}
                            </p>
                            <h3 className="text-lg font-bold text-gray-800 mt-1">{event.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">{event.description}</p>

                            <div className="text-sm text-gray-500 mt-3 space-y-1">
                                <p>Date: {new Date(event.startDate).toLocaleDateString()}</p>
                                <p>Venue: {event.venue}</p>
                                <p>Capacity: {event.tickets?.[0]?.totalSeats || event.capacity || 50}</p>
                            </div>

                            <Link
                                to={`/events/${event._id}`}
                                className="mt-4 block text-center bg-indigo-600 text-white py-2 rounded text-sm hover:bg-indigo-700"
                            >
                                View & Register
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
export default Home