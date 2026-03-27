import React from 'react';

export const metadata = { title: "Give | Divine Grace Global Ministry" }

export default function Give() {
  return (
    <div className="bg-brand-white py-24 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-5xl sm:text-6xl font-black text-brand-blue tracking-tighter mb-6">Support the Work of God</h1>
          <div className="h-1.5 w-32 bg-brand-gold mx-auto rounded-full mb-8"></div>
          <p className="text-2xl text-gray-500 max-w-4xl mx-auto font-light leading-relaxed mb-12 italic">
            "Give, and it will be given to you. A good measure, pressed down, shaken together and running over, will be poured into your lap." — Luke 6:38
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto mb-20">
          <div className="bg-white p-12 rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-gray-100 hover:-translate-y-2 transition-transform duration-500">
            <h3 className="text-2xl font-black text-brand-blue mb-8 pb-4 border-b-4 border-brand-gold/30">Naira Account Details</h3>
            
            <div className="mb-8">
              <p className="text-gray-500 font-bold mb-2 uppercase text-sm tracking-widest">Bank Name</p>
              <p className="text-2xl font-black text-brand-blue">Guaranty Trust Bank (GTB)</p>
            </div>
            
            <div className="mb-8">
              <p className="text-gray-500 font-bold mb-2 uppercase text-sm tracking-widest">Account Name</p>
              <p className="text-2xl font-black text-brand-blue">Divine Grace Global Ministry</p>
            </div>
            
            <div>
              <p className="text-gray-500 font-bold mb-2 uppercase text-sm tracking-widest">Account Number</p>
              <p className="text-4xl font-black text-brand-gold tracking-wider font-mono bg-brand-gold/10 inline-block px-4 py-2 rounded-xl border border-brand-gold/20">0123456789</p>
            </div>
          </div>

          <div className="bg-brand-blue text-white p-12 rounded-[2rem] shadow-[0_20px_50px_rgba(0,31,63,0.4)] hover:-translate-y-2 transition-transform duration-500 border border-brand-blue md:scale-105">
            <div className="absolute -top-4 -right-4 bg-brand-gold text-brand-blue font-black text-xs px-4 py-2 rounded-full uppercase tracking-wider shadow-lg transform rotate-6">International</div>
            <h3 className="text-2xl font-black text-brand-white mb-8 pb-4 border-b-4 border-brand-gold/50">USD Account Details</h3>
            
            <div className="mb-8">
              <p className="text-brand-gold font-bold mb-2 uppercase text-sm tracking-widest">Bank Name</p>
              <p className="text-2xl font-black text-white">Zenith Bank Plc</p>
            </div>
            
            <div className="mb-8">
              <p className="text-brand-gold font-bold mb-2 uppercase text-sm tracking-widest">Account Name</p>
              <p className="text-2xl font-black text-white">Divine Grace Global Ministry</p>
            </div>
            
            <div>
              <p className="text-brand-gold font-bold mb-2 uppercase text-sm tracking-widest">Account Number</p>
              <p className="text-4xl font-black text-brand-gold tracking-wider font-mono bg-black/20 inline-block px-4 py-2 rounded-xl border border-brand-gold/20">5098765432</p>
            </div>
          </div>
        </div>

        <div className="bg-brand-gold/10 p-12 rounded-[2rem] text-center border-2 border-brand-gold/20 max-w-3xl mx-auto shadow-sm">
          <h3 className="text-3xl font-black text-brand-blue mb-6">Need Assistance?</h3>
          <p className="text-xl text-gray-700 mb-8 font-medium">
            If you need help making a transfer or have questions about partnership, please reach out to us directly on WhatsApp.
          </p>
          <a href="https://wa.me/2348000000000" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-10 py-5 bg-[#25D366] text-white font-extrabold text-xl rounded-full hover:bg-[#128C7E] shadow-[0_10px_20px_rgba(37,211,102,0.3)] hover:shadow-[0_15px_30px_rgba(37,211,102,0.4)] hover:-translate-y-1 transition-all">
            <span className="mr-3 text-3xl">💬</span> Contact us on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
