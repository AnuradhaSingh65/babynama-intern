'use client';

import React from "react";

const webinars = [
  {
    id: 1,
    title: "Healthy Parenting Habits",
    speaker: "Dr. Sumitra Meena",
    date: "2025-06-15",
  },
  {
    id: 2,
    title: "Child Nutrition Essentials",
    speaker: "Dr. Anjali Verma",
    date: "2025-06-20",
  },
  {
    id: 3,
    title: "Sleep Patterns in Infants",
    speaker: "Dr. Rakesh Sharma",
    date: "2025-06-25",
  },
];

export default function WebinarsPage() {
  const handleViewDetails = (id: number) => {
    console.log(`Viewing details for webinar ID: ${id}`);
  };

  return (
    <main className="min-h-screen bg-gray-50 p-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Upcoming Webinars</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {webinars.map((webinar) => (
          <div
            key={webinar.id}
            className="border rounded-2xl p-6 bg-white shadow hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-2">{webinar.title}</h2>
            <p className="text-gray-600">Speaker: {webinar.speaker}</p>
            <p className="text-gray-500 mb-4">Date: {webinar.date}</p>
            <button
              onClick={() => handleViewDetails(webinar.id)}
              className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
