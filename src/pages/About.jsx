import { Utensils, Star, Quote } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-[#C5A880] mb-4">Our Story</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A journey of passion, flavor, and culinary excellence.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1000&auto=format&fit=crop" 
              alt="Chef Laurent" 
              className="rounded-3xl shadow-2xl w-full h-[500px] object-cover border border-white/10"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">A Vision Born from Passion</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Savoria was founded with a simple vision: to create a dining experience that goes beyond just food. We wanted to create a space where every meal is a memory, and every guest feels like family.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Led by Executive Chef Laurent, our team combines traditional techniques with modern innovation, sourcing only the finest local ingredients to create dishes that are as beautiful as they are delicious.
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#151515] border border-white/5 p-10 rounded-3xl text-center hover:border-[#C5A880]/50 transition-colors">
            <div className="w-16 h-16 bg-[#C5A880]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Star className="text-[#C5A880]" size={32} />
            </div>
            <h3 className="text-xl font-serif font-bold mb-3 text-white">Excellence</h3>
            <p className="text-gray-400 text-sm">We strive for perfection in every plate we serve.</p>
          </div>
          <div className="bg-[#151515] border border-white/5 p-10 rounded-3xl text-center hover:border-[#C5A880]/50 transition-colors">
            <div className="w-16 h-16 bg-[#C5A880]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Utensils className="text-[#C5A880]" size={32} />
            </div>
            <h3 className="text-xl font-serif font-bold mb-3 text-white">Quality</h3>
            <p className="text-gray-400 text-sm">Only the freshest, locally sourced ingredients make it to our kitchen.</p>
          </div>
          <div className="bg-[#151515] border border-white/5 p-10 rounded-3xl text-center hover:border-[#C5A880]/50 transition-colors">
            <div className="w-16 h-16 bg-[#C5A880]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Quote className="text-[#C5A880]" size={32} />
            </div>
            <h3 className="text-xl font-serif font-bold mb-3 text-white">Hospitality</h3>
            <p className="text-gray-400 text-sm">We treat every guest like family, ensuring an unforgettable experience.</p>
          </div>
        </div>

      </div>
    </div>
  );
}