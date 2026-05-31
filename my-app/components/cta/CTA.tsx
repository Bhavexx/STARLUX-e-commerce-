export default function CTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background with texture/gradient */}
      <div className="absolute inset-0 dark-gradient opacity-95" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[60px] p-12 md:p-24 text-center">
          <span className="text-accent uppercase tracking-[6px] text-xs font-bold mb-6 block">
            Exclusive Access
          </span>
          
          <h2 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-10">
            Join the <span className="italic text-accent">Starlux</span> <br />
            Inner Circle
          </h2>
          
          <p className="text-white/80 text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            Be the first to experience our new collections, receive beauty tips from experts, and enjoy member-only rewards.
          </p>
          
          <form className="max-w-md mx-auto flex flex-col md:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Your Email Address" 
              className="flex-1 bg-white/10 border border-white/20 rounded-full px-8 py-5 text-white placeholder:text-white/30 focus:outline-none focus:border-accent transition-colors"
            />
            <button className="gold-gradient text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-2xl shadow-accent/20">
              Subscribe
            </button>
          </form>
          
          <p className="text-white/30 text-[10px] uppercase tracking-[3px] mt-8">
            BY SUBSCRIBING, YOU AGREE TO OUR PRIVACY POLICY
          </p>
        </div>
      </div>
    </section>
  )
}