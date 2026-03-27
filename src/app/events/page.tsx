import React from 'react';

export const metadata = { title: "Events | Divine Grace Global Ministry" }

const EVENTS = [
  { 
    id: 1, 
    title: "Fishing with Jesus (Outreach)", 
    date: "April 10, 2026", 
    time: "10:00 AM",
    location: "City Streets, Lagos Phase 1",
    desc: "A massive street evangelism initiative to spread the gospel message to our immediate community. Join us as we go out to win souls for the kingdom." 
  },
  { 
    id: 2, 
    title: "An Evening with Jesus Crusade", 
    date: "April 25, 2026", 
    time: "4:00 PM",
    location: "City Central Stadium",
    desc: "A powerful night of signs, wonders, and diverse miracles at the City Stadium. Bring the sick, the oppressed, and those seeking an encounter with God." 
  },
  { 
    id: 3, 
    title: "Food and Emergency Bank Day", 
    date: "May 1, 2026", 
    time: "9:00 AM",
    location: "Church Main Auditorium",
    desc: "Providing essentials and food supplies to families in the community in need. We believe in demonstrating God's love practically." 
  },
  { 
    id: 4, 
    title: "Youth Fire Conference", 
    date: "May 15-16, 2026", 
    time: "10:00 AM Daily",
    location: "Youth Chapel",
    desc: "Two days of intense spiritual awakening for the youths. Theme: 'Set Ablaze'. Prepare for an outpouring of the supernatural." 
  }
];

export default function Events() {
  return (
    <div className="bg-brand-white py-24 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-24">
          <h1 className="text-5xl sm:text-6xl font-black text-brand-blue tracking-tighter mb-6">Upcoming Events</h1>
          <div className="h-1.5 w-32 bg-brand-gold mx-auto rounded-full mb-8"></div>
          <p className="text-2xl text-gray-600 max-w-4xl mx-auto font-light leading-relaxed">
            Join us in our upcoming programs designed to bless you and the community. Mark your calendars!
          </p>
        </div>

        <div className="space-y-12">
          {EVENTS.map((evt) => (
            <div key={evt.id} className="bg-white rounded-[2rem] p-10 shadow-xl border border-gray-100 flex flex-col md:flex-row gap-10 hover:shadow-2xl hover:border-brand-gold/50 transition-all duration-300 group hover:-translate-y-2">
              <div className="bg-brand-blue rounded-[1.5rem] w-full md:w-64 flex flex-col items-center justify-center p-8 text-white flex-shrink-0 shadow-inner group-hover:bg-brand-gold transition-colors duration-500">
                <span className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-500">📅</span>
                <span className="font-bold text-center text-xl group-hover:text-brand-blue">{evt.date}</span>
                <span className="text-brand-gold font-black mt-3 text-lg group-hover:text-white bg-black/20 px-4 py-1.5 rounded-full">{evt.time}</span>
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="text-3xl font-black text-brand-blue mb-4 leading-tight">{evt.title}</h3>
                <p className="text-gray-500 text-xl leading-relaxed mb-8 font-medium">{evt.desc}</p>
                <div className="flex items-center text-brand-blue font-bold text-lg bg-gray-50 px-5 py-3 w-fit rounded-full border border-gray-200">
                  <span className="mr-3 text-2xl">📍</span> {evt.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
