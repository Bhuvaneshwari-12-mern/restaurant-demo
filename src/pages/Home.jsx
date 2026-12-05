import { ArrowRight, Star, Utensils, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="overflow-hidden">
      
      {/* HERO SECTION - Split Layout */}
      <section className="relative h-screen flex flex-col lg:flex-row">
        {/* Left Side - Image */}
        <div className="w-full lg:w-1/2 h-1/2 lg:h-full relative">
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop" 
            alt="Restaurant" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 lg:bg-transparent"></div>
        </div>

        {/* Right Side - Content */}
        <div className="w-full lg:w-1/2 h-1/2 lg:h-full bg-[#0a0a0a] flex items-center justify-center p-8 lg:p-20 relative">
          <div className="max-w-lg relative z-10">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-12 h-[1px] bg-[#C5A880]"></span>
              <span className="text-[#C5A880] font-bold tracking-widest uppercase text-sm">Welcome to Savoria</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-[1.1] mb-6">
              Taste the <br />
              <span className="text-[#C5A880] italic">Extraordinary.</span>
            </h1>
            
            <p className="text-gray-400 text-lg mb-10 leading-relaxed font-light">
              Experience a culinary journey where traditional recipes meet modern innovation. Crafted with passion by award-winning chefs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/reserve" className="flex items-center justify-center gap-2 bg-[#C5A880] hover:bg-white text-[#0a0a0a] px-8 py-4 rounded-full font-bold transition-all hover:-translate-y-1">
                Book Your Table <ArrowRight size={20} />
              </Link>
              <Link to="/menu" className="flex items-center justify-center gap-2 border border-white/20 hover:border-[#C5A880] hover:text-[#C5A880] text-white px-8 py-4 rounded-full font-bold transition-all">
                Explore Menu
              </Link>
            </div>
          </div>
          
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5A880]/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        </div>
      </section>

      {/* PHILOSOPHY SECTION */}
      <section className="py-32 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1000&auto=format&fit=crop" 
                alt="Chef" 
                className="rounded-[2rem] shadow-2xl w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-8 -right-8 bg-[#C5A880] p-8 rounded-[2rem] shadow-xl hidden md:block">
                <Utensils size={48} className="text-[#0a0a0a]" />
              </div>
            </div>
            <div>
              <Quote size={48} className="text-[#C5A880]/30 mb-6" />
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight mb-6">
                We believe dining is not just about food. It's about the <span className="text-[#C5A880] italic">memories</span> you create.
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed font-light">
                Every dish we serve is a canvas of flavors, painted with the finest local ingredients and a dash of culinary magic.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#C5A880]">
                  <img src="https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=200&auto=format&fit=crop" alt="Chef" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h5 className="font-bold text-white">Chef Laurent</h5>
                  <p className="text-sm text-[#C5A880]">Executive Chef</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 p-10 rounded-[2rem] hover:bg-white/10 transition-all border border-white/5">
              <div className="w-16 h-16 bg-[#C5A880]/20 rounded-2xl flex items-center justify-center mb-6">
                <Star className="text-[#C5A880]" size={32} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-3 text-white">Michelin Starred</h3>
              <p className="text-gray-400 leading-relaxed">Our chefs bring years of experience from top kitchens to your table.</p>
            </div>
            <div className="bg-[#C5A880] p-10 rounded-[2rem] shadow-xl text-[#0a0a0a] transform md:-translate-y-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <Utensils className="text-[#0a0a0a]" size={32} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-3">Locally Sourced</h3>
              <p className="text-[#0a0a0a]/80 leading-relaxed">We partner with local farmers to bring you the freshest, organic ingredients.</p>
            </div>
            <div className="bg-white/5 p-10 rounded-[2rem] hover:bg-white/10 transition-all border border-white/5">
              <div className="w-16 h-16 bg-[#C5A880]/20 rounded-2xl flex items-center justify-center mb-6">
                <Star className="text-[#C5A880]" size={32} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-3 text-white">Prime Location</h3>
              <p className="text-gray-400 leading-relaxed">Located in the heart of the city, with a beautiful view and easy access.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}