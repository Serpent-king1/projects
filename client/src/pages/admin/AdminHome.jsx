import React, { useState } from 'react'
import UsersList from './UsersList'
import BookingsList from './BookingsList'

const AdminHome = () => {
    const [activeTab, setActiveTab] = useState('users')

    return (
        <div className="w-full max-w-6xl mx-auto">
            {/* Tab Navigation */}
            <div className="flex gap-4 border-b border-gray-200 mb-6">
                <button
                    onClick={() => setActiveTab('users')}
                    className={`px-6 py-3 font-semibold transition-colors ${
                        activeTab === 'users'
                            ? 'text-blue-600 border-b-2 border-blue-600'
                            : 'text-gray-600 hover:text-gray-900'
                    }`}
                >
                    Users
                </button>
                <button
                    onClick={() => setActiveTab('bookings')}
                    className={`px-6 py-3 font-semibold transition-colors ${
                        activeTab === 'bookings'
                            ? 'text-blue-600 border-b-2 border-blue-600'
                            : 'text-gray-600 hover:text-gray-900'
                    }`}
                >
                    Bookings
                </button>
            </div>

            {/* Tab Content */}
            <div className="w-full">
                {activeTab === 'users' && <UsersList />}
                {activeTab === 'bookings' && <BookingsList />}
            </div>
        </div>
    )
}

export default AdminHome