import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../api/axios";

export default function EventDetails() {
    const { id } = useParams();
    const [event, setEvent] = useState(null);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [phone, setPhone] = useState('')

    useEffect(() => {
        fetchEvent();
    }, [id]);

    const fetchEvent = async () => {
        try {
            const { data } = await API.get(`/events/${id}`);
            setEvent(data);
        } catch (err) {
            setError("Event not found");
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");
        try {
            const { data } = await API.post("/registrations", {
                eventId: id,
                ticketCategoryId: event?.tickets?.[0]?._id,
                attendeeName: name,
                attendeeEmail: email,
                attendeePhone: phone,
                quantity: 1,
            });
            setMessage(
                data.ticketCode
                    ? `Successfully registered! Ticket Code: ${data.ticketCode}`
                    : "Successfully registered for event!"
            );
            setName("");
            setEmail("");
            setPhone("");
            fetchEvent();
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed");
        }
    };

    if (loading) {
        return <p className="p-6">Loading...</p>;
    }

    if (!event) {
        return <p className="p-6 text-red-600">{error || "Event not found"}</p>;
    }

    const totalSeats = event.tickets?.[0]?.totalSeats || event.capacity || 50;
    const soldSeats = event.tickets?.[0]?.soldSeats || 0;

    return (
        <div className="max-w-xl mx-auto mt-8 p-6 bg-white border rounded-xl space-y-4">
            <Link to="/" className="text-sm text-indigo-600 hover:underline">
                ← Back to Events
            </Link>

            <h1 className="text-2xl font-bold text-gray-800">{event.title}</h1>
            <p className="text-sm text-indigo-600 font-medium">
                Organized by: {event.organizationId?.name || "Organization"}
            </p>
            <p className="text-gray-600">{event.description}</p>

            <div className="text-sm text-gray-700 space-y-1 bg-gray-50 p-3 rounded-lg">
                <p>
                    <strong>Date:</strong> {new Date(event.startDate).toLocaleDateString()}
                </p>
                <p>
                    <strong>Venue:</strong> {event.venue}
                </p>
                <p>
                    <strong>Available Seats:</strong> {totalSeats - soldSeats} / {totalSeats}
                </p>
            </div>

            {message && (
                <p className="p-2.5 bg-green-50 border border-green-200 text-green-700 text-sm rounded">
                    {message}
                </p>
            )}
            {error && (
                <p className="p-2.5 bg-red-50 border border-red-200 text-red-600 text-sm rounded">
                    {error}
                </p>
            )}

            <form onSubmit={handleRegister} className="space-y-3 pt-2">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1"> Your Name </label>
                    <input className="w-full p-2 border rounded-lg" type="text" value={name} onChange={(event) => setName(event.target.value)} />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Email</label>
                    <input className="w-full p-2 border rounded-lg" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Phone</label>
                    <input className="w-full p-2 border rounded-lg" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Enter your phone" />
                </div>

                <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 cursor-pointer" type="submit">
                    Confirm Registration
                </button>
            </form>
        </div>
    );
}