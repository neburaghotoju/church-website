"use client";
import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export default function Visitor() {
  const [step, setStep] = useState(0);
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setFormError(null);

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const first_time = formData.get('first-time') as string;

    const { error: insertError } = await supabase
      .from('visitors')
      .insert([{ name, email, phone, first_time }]);

    setLoading(false);

    if (insertError) {
      console.error("Supabase visitor insert error:", insertError);
      setFormError("Something went wrong. Please try again.");
      alert("Something went wrong. Please try again.");
      return;
    }

    setStep(1);
    setVisibleSteps([1]);
  };

  useEffect(() => {
    if (step === 1) {
      const timer1 = setTimeout(() => {
        setStep(2);
        setVisibleSteps(prev => [...prev, 2]);
      }, 3000);
      const timer2 = setTimeout(() => {
        setStep(3);
        setVisibleSteps(prev => [...prev, 3]);
      }, 5000);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [step]);

  return (
    <div className="bg-brand-white py-24 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-96 bg-brand-blue/5 -z-10 rounded-b-[100px]"></div>
      
      <div className="max-w-3xl w-full mx-auto relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-5xl sm:text-7xl font-black text-brand-blue tracking-tighter mb-4">New Here?</h1>
          <div className="h-1.5 w-32 bg-brand-gold mx-auto rounded-full mb-6"></div>
          <p className="text-xl sm:text-2xl text-gray-500 font-light max-w-2xl mx-auto">
            We are so glad you are considering visiting us. Please fill out the form below so we can connect with you.
          </p>
        </div>

        <div className="bg-white p-10 sm:p-16 rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.1)] border border-gray-100 relative overflow-hidden transition-all duration-500">
          <style>{`
            @keyframes slide-up { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
            @keyframes pop-in { 0% { opacity: 0; transform: scale(0.8); } 70% { transform: scale(1.1); } 100% { opacity: 1; transform: scale(1); } }
            
            .anim-slide-up { animation: slide-up 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
            .anim-pop-in { animation: pop-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
          `}</style>
          
          {step === 0 && (
            <form onSubmit={handleSubmit} className="space-y-8 anim-slide-up">
              
              {formError && (
                <div className="p-4 rounded-xl bg-red-50 text-red-600 border border-red-200 font-medium">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="sm:col-span-2">
                  <label htmlFor="name" className="block text-sm font-extrabold text-brand-blue mb-2 uppercase tracking-wide">Full Name</label>
                  <input type="text" id="name" name="name" required className="w-full border-2 border-gray-200 rounded-2xl px-6 py-5 focus:ring-4 focus:ring-brand-gold/30 focus:border-brand-gold outline-none transition-all text-lg font-medium bg-gray-50 focus:bg-white" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-extrabold text-brand-blue mb-2 uppercase tracking-wide">Email Address</label>
                  <input type="email" id="email" name="email" required className="w-full border-2 border-gray-200 rounded-2xl px-6 py-5 focus:ring-4 focus:ring-brand-gold/30 focus:border-brand-gold outline-none transition-all text-lg font-medium bg-gray-50 focus:bg-white" placeholder="john@example.com" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-extrabold text-brand-blue mb-2 uppercase tracking-wide">Phone Number</label>
                  <input type="tel" id="phone" name="phone" required className="w-full border-2 border-gray-200 rounded-2xl px-6 py-5 focus:ring-4 focus:ring-brand-gold/30 focus:border-brand-gold outline-none transition-all text-lg font-medium bg-gray-50 focus:bg-white" placeholder="+234..." />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="first-time" className="block text-sm font-extrabold text-brand-blue mb-2 uppercase tracking-wide">Is this your first time?</label>
                  <select id="first-time" name="first-time" className="w-full border-2 border-gray-200 rounded-2xl px-6 py-5 focus:ring-4 focus:ring-brand-gold/30 focus:border-brand-gold outline-none transition-all text-lg font-medium bg-gray-50 focus:bg-white appearance-none cursor-pointer">
                    <option value="yes">Yes, this is my first time</option>
                    <option value="no">No, I've been here before</option>
                  </select>
                </div>
              </div>
              <button type="submit" disabled={loading} className="w-full bg-brand-gold text-brand-blue font-black text-2xl py-6 rounded-2xl hover:bg-brand-lightgold shadow-[0_10px_20px_rgba(253,224,71,0.3)] hover:shadow-[0_15px_30px_rgba(253,224,71,0.5)] transform hover:-translate-y-1 transition-all uppercase tracking-widest mt-8 disabled:opacity-70 disabled:hover:-translate-y-0 disabled:cursor-not-allowed">
                {loading ? 'Submitting...' : 'Connect With Us'}
              </button>
            </form>
          )}

          {step > 0 && (
            <div className="text-center py-6 space-y-8 flex flex-col items-center min-h-[400px]">
              
              <div className="w-28 h-28 bg-green-100 text-green-500 rounded-full flex items-center justify-center text-5xl mb-6 shadow-inner border-4 border-green-50 anim-pop-in">
                🎉
              </div>
              
              <div className="bg-gray-50 w-full p-8 rounded-3xl border border-gray-100 shadow-sm anim-slide-up" style={{animationDelay: "0.2s", opacity: 0}}>
                <h2 className="text-3xl font-black text-brand-blue mb-4">Welcome! Your information has been received.</h2>
                <p className="text-xl text-gray-700 font-medium">
                  Welcome to Divine Grace Church! We are excited to have you. Join us this Sunday!
                </p>
              </div>

              {visibleSteps.includes(2) && (
                <div className="bg-brand-blue w-full p-8 text-left sm:text-center rounded-3xl shadow-[0_20px_40px_rgba(0,31,63,0.3)] anim-slide-up">
                  <p className="text-xl sm:text-2xl text-brand-white font-bold flex flex-col sm:flex-row items-center justify-center">
                    <span className="text-4xl sm:mr-4 mb-4 sm:mb-0 text-brand-gold">🙏</span> 
                    <span>A member of our team will reach out to you. Stay blessed!</span>
                  </p>
                </div>
              )}

              {visibleSteps.includes(3) && (
                <div className="bg-brand-gold/10 w-full p-8 text-brand-blue font-bold rounded-2xl border-2 border-brand-gold border-dashed anim-slide-up flex flex-col items-center">
                  <p className="flex flex-col sm:flex-row items-center justify-center text-lg">
                    <span className="text-3xl sm:mr-4 mb-2 sm:mb-0">📧</span> 
                    A welcome email has been sent to your inbox. 
                  </p>
                  <span className="mt-4 text-xs font-black bg-white px-4 py-2 rounded-lg text-gray-500 uppercase tracking-widest shadow-md">Automation Simulation Active</span>
                </div>
              )}

              {visibleSteps.includes(3) && (
                <button onClick={() => { setStep(0); setVisibleSteps([]); }} className="text-gray-500 font-bold hover:text-brand-blue hover:underline mt-8 transition-colors anim-slide-up text-lg">
                  Submit another form
                </button>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
