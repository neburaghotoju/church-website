"use client";
import React, { useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;

    const { error: insertError } = await supabase
      .from('contacts')
      .insert([{ name, email, message, created_at: new Date().toISOString() }]);

    setLoading(false);

    if (insertError) {
      console.error("Error inserting contact:", insertError);
      setError("Something went wrong. Please try again.");
      alert("Something went wrong. Please try again.");
      return;
    }

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
    // Optional: could reset the form here
  };

  return (
    <div className="bg-brand-white py-24 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h1 className="text-5xl sm:text-6xl font-black text-brand-blue tracking-tighter mb-6">Get In Touch</h1>
          <div className="h-1.5 w-32 bg-brand-gold mx-auto rounded-full mb-8"></div>
          <p className="text-2xl text-gray-600 max-w-3xl mx-auto font-light leading-relaxed">
            We would love to hear from you. Reach out for prayers, counseling, or general inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="bg-white p-12 rounded-[2rem] shadow-2xl border border-gray-100 relative overflow-hidden">
            <h2 className="text-3xl font-black text-brand-blue mb-8">Send us a message</h2>
            {submitted ? (
              <div className="bg-green-50 text-green-700 border-l-8 border-green-500 p-8 rounded-2xl flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left shadow-sm h-[400px] justify-center animate-[fade-in_0.5s_ease-out]">
                <span className="text-6xl sm:mr-6 mb-4 sm:mb-0">✅</span>
                <p className="text-2xl font-bold leading-relaxed">Message sent successfully!<br/><span className="text-lg font-medium text-green-600">We will get back to you shortly.</span></p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8 animate-[fade-in_0.5s_ease-out]">
                <style>{`@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }`}</style>
                
                {error && (
                  <div className="p-4 rounded-xl bg-red-50 text-red-600 border border-red-200 font-medium">
                    {error}
                  </div>
                )}
                
                <div>
                  <label htmlFor="name" className="block text-sm font-extrabold text-brand-blue mb-2 uppercase tracking-wide">Full Name</label>
                  <input type="text" id="name" name="name" required className="w-full border-2 border-gray-200 rounded-xl px-6 py-4 focus:ring-4 focus:ring-brand-gold/30 focus:border-brand-gold outline-none transition-all text-lg font-medium" placeholder="Your Name" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-extrabold text-brand-blue mb-2 uppercase tracking-wide">Email Address</label>
                  <input type="email" id="email" name="email" required className="w-full border-2 border-gray-200 rounded-xl px-6 py-4 focus:ring-4 focus:ring-brand-gold/30 focus:border-brand-gold outline-none transition-all text-lg font-medium" placeholder="you@example.com" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-extrabold text-brand-blue mb-2 uppercase tracking-wide">Your Message</label>
                  <textarea id="message" name="message" rows={5} required className="w-full border-2 border-gray-200 rounded-xl px-6 py-4 focus:ring-4 focus:ring-brand-gold/30 focus:border-brand-gold outline-none transition-all text-lg font-medium resize-none" placeholder="How can we help you?"></textarea>
                </div>
                <button type="submit" disabled={loading} className="w-full bg-brand-blue text-brand-white font-black text-xl py-6 rounded-xl hover:bg-brand-blue/90 shadow-[0_10px_20px_rgba(0,31,63,0.3)] hover:shadow-[0_15px_30px_rgba(0,31,63,0.4)] hover:-translate-y-1 transition-all uppercase tracking-wider disabled:opacity-70 disabled:hover:-translate-y-0 disabled:cursor-not-allowed">
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>

          <div className="flex flex-col gap-10">
            <div className="bg-brand-blue text-white p-12 rounded-[2rem] shadow-2xl">
              <h2 className="text-3xl font-black mb-10 pb-4 border-b-2 border-brand-gold/30">Contact Information</h2>
              <ul className="space-y-8 text-lg font-medium">
                <li className="flex items-start group">
                  <span className="bg-brand-gold/20 text-brand-gold p-4 rounded-2xl mr-6 group-hover:bg-brand-gold group-hover:text-white transition-colors text-2xl">📍</span>
                  <div className="mt-1">
                    <p className="font-bold text-xl text-brand-gold mb-1">Our Address</p>
                    <p className="text-gray-300">123 Kingdom Avenue, Ikeja,<br/>Lagos, Nigeria</p>
                  </div>
                </li>
                <li className="flex items-start group">
                  <span className="bg-brand-gold/20 text-brand-gold p-4 rounded-2xl mr-6 group-hover:bg-brand-gold group-hover:text-white transition-colors text-2xl">📞</span>
                  <div className="mt-1">
                    <p className="font-bold text-xl text-brand-gold mb-1">Phone Number</p>
                    <a href="tel:+2348000000000" className="hover:text-brand-white text-gray-300 transition-colors">+234 (0) 800 000 0000</a>
                  </div>
                </li>
                <li className="flex items-start group">
                  <span className="bg-brand-gold/20 text-brand-gold p-4 rounded-2xl mr-6 group-hover:bg-brand-gold group-hover:text-white transition-colors text-2xl">✉️</span>
                  <div className="mt-1">
                    <p className="font-bold text-xl text-brand-gold mb-1">Email</p>
                    <a href="mailto:info@divinegraceglobal.org" className="hover:text-brand-white text-gray-300 transition-colors">info@divinegraceglobal.org</a>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-gray-200 rounded-[2rem] overflow-hidden shadow-2xl aspect-w-16 aspect-h-9 flex-1 min-h-[300px] border-8 border-white">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15852.179374092496!2d3.3333333333333335!3d6.583333333333333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b9228fa2a3999%3A0xd7a8324bddbba1f0!2sIkeja%2C%20Lagos%2C%20Nigeria!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{border: 0}} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
