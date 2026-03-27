import React from 'react';

export const metadata = { title: "Sermons | Divine Grace Global Ministry" }

const SERMONS = [
  { id: 1, title: "The Power Of His Resurrection", preacher: "Rev. Emmanuel Adebayo", date: "Mar 15, 2026", videoId: "dQw4w9WgXcQ" },
  { id: 2, title: "Walking in Divine Favor", preacher: "Pst. Joy Adebayo", date: "Mar 8, 2026", videoId: "bOjgQbZ2n-M" },
  { id: 3, title: "Faith for the Impossible", preacher: "Rev. Emmanuel Adebayo", date: "Mar 1, 2026", videoId: "tV1c-E78o9I" },
  { id: 4, title: "The Holy Spirit: Our Comforter", preacher: "Pst. Mark Olusegun", date: "Feb 22, 2026", videoId: "jNQXAC9IVRw" },
  { id: 5, title: "Overcoming Life's Battles", preacher: "Rev. Emmanuel Adebayo", date: "Feb 15, 2026", videoId: "M7lc1UVf-VE" },
  { id: 6, title: "The Master's Touch", preacher: "Evang. Samuel O.", date: "Feb 8, 2026", videoId: "Wch3gJG2IG4" },
];

export default function Sermons() {
  return (
    <div className="bg-gray-50 py-24 px-4 sm:px-6 lg:px-8 min-h-screen border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-5xl sm:text-6xl font-black text-brand-blue tracking-tighter mb-6">Sermon Library</h1>
          <div className="h-1.5 w-32 bg-brand-gold mx-auto rounded-full mb-8"></div>
          <p className="text-2xl text-gray-500 max-w-4xl mx-auto font-light leading-relaxed">
            Listen, watch, and be blessed by inspired messages that will build your faith and transform your life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {SERMONS.map((sermon) => (
            <div key={sermon.id} className="bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col group hover:-translate-y-2">
              <div className="aspect-w-16 aspect-h-9 relative bg-gray-200">
                <iframe 
                  src={`https://www.youtube.com/embed/${sermon.videoId}`} 
                  title={sermon.title}
                  className="w-full h-full absolute top-0 left-0 border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-center mb-6 text-sm">
                  <span className="text-brand-gold font-black bg-brand-gold/10 px-4 py-1.5 rounded-full uppercase tracking-wider text-xs">Message</span>
                  <span className="text-gray-400 font-bold">{sermon.date}</span>
                </div>
                <h3 className="text-2xl font-black text-brand-blue mb-4 group-hover:text-brand-gold transition-colors leading-tight">{sermon.title}</h3>
                <p className="text-gray-500 mt-auto font-bold text-base border-t border-gray-100 pt-5 flex items-center">
                  <span className="text-xl mr-2">🎤</span> {sermon.preacher}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-gray-500 text-lg">Looking for older sermons? Visit our <a href="#" className="text-brand-gold hover:underline font-bold">YouTube Channel</a>.</p>
        </div>
      </div>
    </div>
  );
}
