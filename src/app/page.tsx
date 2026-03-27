import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-[600px] sm:h-[800px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-brand-blue/80 z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2073&auto=format&fit=crop')" }}
        />
        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-brand-white tracking-tighter mb-6 leading-tight drop-shadow-lg">
            Welcome to <span className="text-brand-gold block mt-2 drop-shadow-md">Divine Grace</span>
          </h1>
          <p className="text-xl sm:text-3xl text-gray-200 mb-12 max-w-3xl font-light tracking-wide drop-shadow">
            Raising Kingdom Ambassadors
          </p>
          <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
            <Link 
              href="/visitor"
              className="px-10 py-5 bg-brand-gold text-brand-blue font-extrabold rounded-full hover:bg-brand-lightgold shadow-[0_0_20px_rgba(253,224,71,0.4)] hover:shadow-[0_0_30px_rgba(253,224,71,0.6)] transform hover:-translate-y-1 transition-all text-lg tracking-wide uppercase"
            >
              Join Us This Sunday
            </Link>
            <Link 
              href="/sermons"
              className="px-10 py-5 bg-transparent border-2 border-brand-white text-brand-white font-extrabold rounded-full hover:bg-brand-white hover:text-brand-blue transform hover:-translate-y-1 transition-all text-lg tracking-wide uppercase"
            >
              Watch Sermons
            </Link>
          </div>
        </div>
      </section>

      {/* Service Times */}
      <section className="py-20 bg-brand-white md:-mt-24 z-30 relative mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row border-t-8 border-brand-gold">
          <div className="flex-1 p-12 flex flex-col justify-center border-b md:border-b-0 md:border-r border-gray-100 hover:bg-gray-50 transition-colors">
            <h3 className="text-3xl font-bold text-brand-blue mb-3">Sunday Service</h3>
            <p className="text-gray-500 mb-6 text-lg">Join us for a powerful time of worship and the undiluted word.</p>
            <div className="flex items-center text-brand-gold font-bold text-xl bg-brand-gold/10 w-fit px-4 py-2 rounded-full">
              <span className="mr-3">🕒</span> Every Sunday, 8:30 AM
            </div>
          </div>
          <div className="flex-1 p-12 flex flex-col justify-center bg-gray-50/50 hover:bg-gray-100 transition-colors">
            <h3 className="text-3xl font-bold text-brand-blue mb-3">Midweek Service</h3>
            <p className="text-gray-500 mb-6 text-lg">Dig deeper into the word during our interactive midweek study.</p>
            <div className="flex items-center text-brand-gold font-bold text-xl bg-brand-gold/10 w-fit px-4 py-2 rounded-full">
              <span className="mr-3">🕒</span> Every Wednesday, 7:00 PM
            </div>
          </div>
        </div>
      </section>

      {/* Latest Sermon highlight */}
      <section className="py-24 bg-brand-blue text-brand-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl mb-4">Latest Sermon</h2>
              <div className="h-1.5 w-24 bg-brand-gold rounded-full mb-6"></div>
              <p className="text-xl text-gray-300">
                Be blessed by the latest teaching from our lead pastor.
              </p>
            </div>
            <Link href="/sermons" className="hidden md:inline-flex items-center text-brand-gold hover:text-white transition-colors font-bold text-lg group">
              View All Sermons <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
          <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-4">
            <div className="aspect-w-16 aspect-h-[8] md:aspect-h-[7] relative pb-[56.25%] rounded-2xl overflow-hidden">
              <iframe 
                src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                title="Latest Sermon" 
                className="absolute top-0 left-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
            <div className="p-8 pb-4">
              <h3 className="text-3xl font-bold text-white mb-2">The Power Of His Resurrection</h3>
              <p className="text-brand-gold font-medium text-lg">Preacher: Rev. Emmanuel Adebayo • Mar 15, 2026</p>
            </div>
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link href="/sermons" className="inline-flex items-center text-brand-gold hover:text-white transition-colors font-bold text-lg">
              View All Sermons →
            </Link>
          </div>
        </div>
      </section>

      {/* Upcoming Events highlight */}
      <section className="py-28 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold tracking-tight text-brand-blue sm:text-5xl">Upcoming Events</h2>
            <div className="mt-6 h-1.5 w-24 bg-brand-gold mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: "Outreach: Fishing with Jesus", date: "April 10, 2026", desc: "A street evangelism initiative to spread the gospel message to our immediate community." },
              { title: "An Evening with Jesus Crusade", date: "April 25, 2026", desc: "A powerful night of signs, wonders, and diverse miracles at the City Stadium." },
              { title: "Food and Emergency Bank Day", date: "Every Last Saturday", desc: "Providing essentials and food supplies to families in the community in need." }
            ].map((evt, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-10 shadow-lg hover:shadow-2xl transition-all border border-gray-100 group hover:-translate-y-2">
                <div className="w-16 h-16 bg-brand-gold/10 rounded-2xl flex items-center justify-center text-brand-gold text-3xl mb-8 group-hover:bg-brand-gold group-hover:scale-110 group-hover:text-brand-white transition-all">
                  📅
                </div>
                <h3 className="text-2xl font-bold text-brand-blue mb-3 leading-tight">{evt.title}</h3>
                <p className="text-brand-gold font-bold mb-5">{evt.date}</p>
                <p className="text-gray-600 mb-8 text-lg leading-relaxed">{evt.desc}</p>
                <Link href="/events" className="text-brand-blue font-extrabold hover:text-brand-gold inline-flex items-center group/btn">
                  Learn more <span className="ml-2 text-xl transform group-hover/btn:translate-x-2 transition-transform">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Give Section */}
      <section className="py-28 bg-brand-blue/5 border-y border-gray-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 bg-brand-gold rounded-full flex items-center justify-center mx-auto mb-8 text-white text-3xl shadow-lg">
            💝
          </div>
          <h2 className="text-4xl font-extrabold text-brand-blue mb-6">Partner With Us</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Your generous giving supports the work of God, helping us reach more souls and impact lives positively in our community.
          </p>
          <Link href="/give" className="inline-block px-12 py-5 bg-brand-blue text-white font-bold text-lg rounded-full hover:bg-brand-gold hover:scale-105 transition-all shadow-xl">
            Give Online Now
          </Link>
        </div>
      </section>
    </div>
  );
}
