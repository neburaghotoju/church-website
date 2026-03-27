import React from 'react';
import Image from 'next/image';

export const metadata = { title: "About Us | Divine Grace Global Ministry" }

export default function About() {
  return (
    <div className="bg-brand-white py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h1 className="text-5xl sm:text-6xl font-black text-brand-blue tracking-tighter mb-6">About Us</h1>
          <div className="h-1.5 w-32 bg-brand-gold mx-auto rounded-full mb-8"></div>
          <p className="text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light">
            Learn more about our history, our vision, and the passion that drives us to serve God and our community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl font-extrabold text-brand-blue mb-8 border-l-8 border-brand-gold pl-6">Our History</h2>
            <p className="text-gray-600 text-xl leading-loose mb-6">
              Divine Grace Global Ministry started as a small prayer fellowship in 2010. Over the years, by the supreme grace of God, we have grown into a thriving congregation located in Lagos, Nigeria. 
            </p>
            <p className="text-gray-600 text-xl leading-loose">
              We continue to expand our reach, organizing impactful outreach programs, discipleship classes, and crusades to bring the light of the gospel to every dark corner.
            </p>
          </div>
          <div className="order-1 md:order-2 rounded-3xl overflow-hidden shadow-2xl h-[400px] relative bg-brand-gold/10 border-4 border-white">
            {/* Image Placeholder */}
            <Image 
              src="https://images.unsplash.com/photo-1544427508-3aa8c92a9cb9?q=80&w=2070&auto=format&fit=crop"
              alt="Church Congregation Worshiping"
              fill
              className="object-cover transition-transform hover:scale-110 duration-1000"
              unoptimized
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-32">
          <div className="bg-brand-blue text-brand-white p-16 rounded-3xl shadow-xl transform transition-all hover:-translate-y-3 hover:shadow-2xl">
            <div className="text-brand-gold text-5xl mb-8 bg-white/10 w-20 h-20 flex items-center justify-center rounded-2xl">👁️</div>
            <h2 className="text-4xl font-black mb-6">Our Vision</h2>
            <p className="text-gray-300 text-xl leading-relaxed">
              To raise Kingdom Ambassadors who will manifest the power and glory of God in every sphere of life, and to prepare souls for the second coming of Jesus Christ.
            </p>
          </div>
          <div className="bg-brand-gold text-brand-blue p-16 rounded-3xl shadow-xl transform transition-all hover:-translate-y-3 hover:shadow-[0_20px_40px_rgba(253,224,71,0.3)]">
            <div className="text-brand-white text-5xl mb-8 bg-brand-blue/10 w-20 h-20 flex items-center justify-center rounded-2xl">🎯</div>
            <h2 className="text-4xl font-black mb-6">Our Mission</h2>
            <p className="text-brand-blue/80 font-bold text-xl leading-relaxed">
              To spread the unadulterated gospel through massive evangelism, discipleship programs, and demonstrating the unconditional love of Christ through charitable interventions.
            </p>
          </div>
        </div>

        {/* Meet the Pastor */}
        <div className="bg-gray-50 border border-gray-100 p-10 sm:p-16 rounded-[3rem] mb-32 max-w-6xl mx-auto shadow-sm hover:shadow-xl transition-shadow">
          <h2 className="text-4xl font-black text-center text-brand-blue mb-16">Meet Our Lead Pastor</h2>
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-56 h-56 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.1)] relative border-8 border-brand-white bg-brand-gold/20 flex-shrink-0 group">
               <Image 
                src="https://images.unsplash.com/photo-1571210862729-78a52d377b58?q=80&w=2070&auto=format&fit=crop"
                alt="Lead Pastor"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                unoptimized
              />
            </div>
            <div className="flex-1">
              <h3 className="text-4xl font-black text-brand-blue mb-3">Rev. Emmanuel Adebayo</h3>
              <p className="inline-block bg-brand-gold/20 text-brand-gold font-extrabold px-4 py-2 rounded-full mb-8 text-lg">Set Man & Lead Pastor</p>
              <p className="text-gray-600 leading-loose text-xl mb-6">
                Rev. Emmanuel is a seasoned teacher of the Word with a strong apostolic mandate. His ministry is characterized by deep scriptural insights, prophetic accuracy, and diverse manifestations of the Holy Spirit.
              </p>
              <p className="text-gray-600 leading-loose text-xl">
                He is passionately committed to helping believers discover their purpose and maximize their potential in Christ. He is happily married to Pst. (Mrs) Joy Adebayo, and they are blessed with children.
              </p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="text-center">
          <h2 className="text-4xl font-black text-brand-blue mb-16">Our Core Values</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Love", icon: "❤️" },
              { title: "Integrity", icon: "🛡️" },
              { title: "Excellence", icon: "⭐" },
              { title: "Faith", icon: "🙏" },
            ].map((value, idx) => (
              <div key={idx} className="p-12 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 group">
                <div className="text-6xl mb-6 transform group-hover:scale-125 transition-transform">{value.icon}</div>
                <h3 className="text-2xl font-black text-brand-blue">{value.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
