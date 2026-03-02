import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast';
import axios from 'axios';

const BookingsList = () => {
    const [bookings, setBookings] = useState([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate();
    const handleView = (id) => {
  console.log("VIEW CLICKED:", id);
 navigate(`/admin/booking/${id}`);
};

const handleCancel = async (id) => {
  try {
    console.log("CANCEL CLICKED:", id);

    await axios.delete(`/api/admin/bookings/${id}`, {
      withCredentials: true,
    });

    toast.success("Booking cancelled");

    fetchBookings();

  } catch (error) {
    console.log(error);
  }
};
    const fetchBookings = async () => {
        setLoading(true);
        try {
            const { data } = await axios.get(
                "/api/admin/bookings",
                { withCredentials: true }
            );
            console.log(data);
            if (data?.success && Array.isArray(data.bookings)) {
                setBookings(data.bookings);
            } else {
                setBookings([]);
                toast.error("No bookings found");
            }
        } catch (error) {
            setBookings([]);
            console.log(error)
            toast.error(
                error?.response?.data?.message || "Failed to fetch bookings"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings()
    }, [])

    return (
        <div className="bg-white rounded-lg shadow">
            <table className="w-full">
                <thead className="bg-gray-50 border-b">
                    <tr>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Booking ID</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">User</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Provider</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Date</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                                Loading...
                            </td>
                        </tr>
                    ) : bookings.length === 0 ? (
                        <tr>
                            <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                                No bookings found
                            </td>
                        </tr>
                    ) : (
                        bookings.map((booking) => (
                            <tr key={booking.id} className="border-b hover:bg-gray-50">
                                <td className="px-6 py-4 text-sm font-semibold text-gray-900">{booking._id}</td>
                                <td className="px-6 py-4 text-sm text-gray-600">{booking.user.name}</td>
                                <td className="px-6 py-4 text-sm text-gray-600">{booking.provider.name}</td>
                                <td className="px-6 py-4 text-sm text-gray-600">{booking.date}</td>
                                <td className="px-6 py-4 text-sm">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                        booking.status === 'completed'
                                            ? 'bg-green-100 text-green-800'
                                            : booking.status === 'pending'
                                            ? 'bg-yellow-100 text-yellow-800'
                                            : 'bg-red-100 text-red-800'
                                    }`}>
                                        {booking.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm">
                                    <button
  onClick={() => handleView(booking._id)}
  className="text-blue-600 hover:text-blue-900 mr-4"
>
  View
</button>
                                    <button
  onClick={() => handleCancel(booking._id)}
  className="text-red-600 hover:text-red-900"
>
  Cancel
</button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    )
}

export default BookingsList