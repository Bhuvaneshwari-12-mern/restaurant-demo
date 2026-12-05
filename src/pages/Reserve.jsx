import { useState } from 'react';
import { Calendar, Clock, Users, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Reserve() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-32 pb-24 text-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4">Book a Table</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Reserve your spot for an unforgettable dining experience.</p>
        </div>

        {submitted ? (
          <div className="bg-[#151515] border border-[#C5A880]/30 p-12 rounded-3xl text-center shadow-2xl animate-fade-in-up">
            <div className="w-20 h-20 bg-[#C5A880]/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="text-[#C5A880]" size={48} />
            </div>
            <h2 className="text-3xl font-serif font-bold text-white mb-2">Reservation Confirmed!</h2>
            <p className="text-gray-400">Thank you. We have received your booking and will send a confirmation email shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-[#151515] border border-white/5 p-8 md:p-12 rounded-3xl shadow-2xl space-y-6 animate-fade-in-up">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">Full Name</label>
                <input type="text" required placeholder="John Doe" className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/10 rounded-xl focus:outline-none focus:border-[#C5A880] text-white" />
              </div>
              
              {/* PHONE INPUT WITH COUNTRY CODE */}
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">Phone Number</label>
                <div className="flex gap-2">
                  <select className="w-24 px-3 py-3 bg-[#0a0a0a] border border-white/10 rounded-xl focus:outline-none focus:border-[#C5A880] text-white cursor-pointer">
                    <option value="+1">🇺🇸 +1</option>
                    <option value="+44">🇬🇧 +44</option>
                    <option value="+91">🇮🇳 +91</option>
                    <option value="+61">🇦🇺 +61</option>
                    <option value="+81">🇯🇵 +81</option>
                  </select>
                  <input 
                    type="tel" 
                    required 
                    placeholder="555 000 0000" 
                    className="flex-1 px-4 py-3 bg-[#0a0a0a] border border-white/10 rounded-xl focus:outline-none focus:border-[#C5A880] text-white" 
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-300 mb-2">Email Address</label>
              <input type="email" required placeholder="john@example.com" className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/10 rounded-xl focus:outline-none focus:border-[#C5A880] text-white" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">Date</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input type="date" required className="w-full pl-12 pr-4 py-3 bg-[#0a0a0a] border border-white/10 rounded-xl focus:outline-none focus:border-[#C5A880] text-white [color-scheme:dark]" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">Time</label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <input type="time" required className="w-full pl-12 pr-4 py-3 bg-[#0a0a0a] border border-white/10 rounded-xl focus:outline-none focus:border-[#C5A880] text-white [color-scheme:dark]" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">Guests</label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                  <select required className="w-full pl-12 pr-4 py-3 bg-[#0a0a0a] border border-white/10 rounded-xl focus:outline-none focus:border-[#C5A880] text-white appearance-none">
                    <option value="1">1 Person</option>
                    <option value="2">2 People</option>
                    <option value="3">3 People</option>
                    <option value="4">4 People</option>
                    <option value="5">5+ People</option>
                  </select>
                </div>
              </div>
            </div>

            <button type="submit" className="w-full bg-[#C5A880] hover:bg-white text-[#0a0a0a] font-bold py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 text-lg mt-4 shadow-lg shadow-[#C5A880]/20">
              Confirm Reservation <ArrowRight size={20} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}