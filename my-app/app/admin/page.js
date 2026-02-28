"use client";

import { useState } from 'react';
import { places as initialPlaces } from '@/lib/data';
import Button from '@/components/ui/Button';

export default function AdminPage() {
    // Simulate admin state initialized with data
    const [places, setPlaces] = useState(initialPlaces.filter(p => p.status === 'Pending'));
    const [approvedCount, setApprovedCount] = useState(0);

    const handleAction = (id, action) => {
        // In a real app, this would call an API
        if (action === 'approve') {
            setApprovedCount(prev => prev + 1);
        }
        // Remove from pending list
        setPlaces(prev => prev.filter(p => p.id !== id));
    };

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
                        <p className="text-muted mt-1">Manage submitted tourist places</p>
                    </div>
                    <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-border">
                        <span className="text-sm font-medium text-gray-500">Session Approvals: </span>
                        <span className="text-lg font-bold text-green-600">{approvedCount}</span>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-md border border-border overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-100/50 border-b border-gray-200">
                                    <th className="p-5 font-semibold text-gray-600 text-sm">Place Name</th>
                                    <th className="p-5 font-semibold text-gray-600 text-sm">Location</th>
                                    <th className="p-5 font-semibold text-gray-600 text-sm">Submitted</th>
                                    <th className="p-5 font-semibold text-gray-600 text-sm text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {places.length > 0 ? (
                                    places.map((place) => (
                                        <tr key={place.id} className="hover:bg-gray-50/80 transition-colors">
                                            <td className="p-5">
                                                <div className="font-medium text-foreground">{place.name}</div>
                                                <div className="text-xs text-muted mt-0.5 md:hidden">{place.location}</div>
                                            </td>
                                            <td className="p-5 text-gray-600 hidden md:table-cell">{place.location}</td>
                                            <td className="p-5">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                                    {place.status}
                                                </span>
                                            </td>
                                            <td className="p-5 text-right">
                                                <div className="flex justify-end gap-3">
                                                    <Button
                                                        onClick={() => handleAction(place.id, 'approve')}
                                                        size="sm"
                                                        variant="success"
                                                    >
                                                        Approve
                                                    </Button>
                                                    <Button
                                                        onClick={() => handleAction(place.id, 'reject')}
                                                        size="sm"
                                                        variant="danger"
                                                    >
                                                        Reject
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="p-10 text-center text-muted">
                                            No pending submissions. Good job!
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
