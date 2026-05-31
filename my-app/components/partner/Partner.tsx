export default function Partner() {
  return (
    <section className="py-32 bg-[#FDFCF0]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-primary rounded-[60px] p-12 md:p-24 overflow-hidden relative">
          {/* Decorative graphic */}
          <div className="absolute top-0 right-0 w-1/2 h-full gold-gradient opacity-10 skew-x-12 translate-x-1/4" />
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 text-white">
              <span className="text-accent uppercase tracking-[4px] text-xs font-bold block">
                Partnership
              </span>
              <h2 className="text-6xl font-serif leading-tight">
                Empower Your <br />
                <span className="italic text-accent">Entrepreneurial</span> Journey
              </h2>
              <p className="text-white/60 text-xl leading-relaxed">
                Join our global network of brand partners. We provide the products, the platform, and the support—you bring the passion.
              </p>
              
              <div className="flex flex-wrap gap-8 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-[10px] text-primary">✓</div>
                  <span className="text-sm font-bold uppercase tracking-widest text-white/80">Expert Training</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-[10px] text-primary">✓</div>
                  <span className="text-sm font-bold uppercase tracking-widest text-white/80">Premium Rewards</span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
               <div className="aspect-square rounded-[40px] bg-white/5 border border-white/10 flex flex-col items-center justify-center p-8 text-center group hover:bg-accent transition-colors duration-500">
                  <p className="text-4xl font-serif text-accent group-hover:text-primary mb-2 transition-colors italic">500+</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 group-hover:text-primary/70 transition-colors">Global Partners</p>
               </div>
               <div className="aspect-square rounded-[40px] bg-white/5 border border-white/10 flex flex-col items-center justify-center p-8 text-center mt-12 group hover:bg-accent transition-colors duration-500">
                  <p className="text-4xl font-serif text-accent group-hover:text-primary mb-2 transition-colors italic">24/7</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 group-hover:text-primary/70 transition-colors">Support System</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}