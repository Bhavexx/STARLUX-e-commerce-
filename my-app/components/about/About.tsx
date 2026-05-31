import Image from 'next/image'

export default function About() {
  return (
    <section className="py-32 bg-primary text-white relative overflow-hidden">
      {/* Decorative background text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-serif font-black text-white/[0.03] whitespace-nowrap pointer-events-none select-none">
        STARLUX EST 2026
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-[60px] overflow-hidden border-2 border-accent/20 relative">
               <Image 
                src="/brand/serum.jpg"
                alt="Brand Story"
                fill
                className="object-cover opacity-80"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
            </div>
            
            {/* Overlay card */}
            <div className="absolute -bottom-10 -right-10 bg-accent p-10 rounded-[40px] shadow-2xl max-w-xs hidden md:block">
              <p className="text-4xl font-serif mb-2 italic">100%</p>
              <p className="text-sm uppercase tracking-widest font-bold opacity-80">Cruelty Free & Vegan Certified</p>
            </div>
          </div>

          <div className="space-y-8">
            <span className="text-accent uppercase tracking-[4px] text-xs font-bold block">
              Our Philosophy
            </span>
            <h2 className="text-6xl font-serif leading-tight">
              Crafting <span className="italic text-accent">Excellence</span> <br />
              In Every Drop.
            </h2>

            <p className="text-white/90 leading-relaxed text-xl">
              At STARLUX, we believe that true beauty stems from confidence and self-care. Our journey began with a simple mission: to create luxury cosmetics that don&apos;t just look good, but feel good on your skin.
            </p>

            <div className="grid grid-cols-2 gap-10 pt-8">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
                  <span className="text-accent text-2xl">✧</span>
                </div>
                <h4 className="text-lg font-serif text-white">Pure Ingredients</h4>
                <p className="text-sm text-white/70 leading-relaxed">Sourced from the finest botanical gardens worldwide.</p>
              </div>
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
                  <span className="text-accent text-2xl">✦</span>
                </div>
                <h4 className="text-lg font-serif text-white">Scientific Innovation</h4>
                <p className="text-sm text-white/70 leading-relaxed">Backed by years of dermatological research.</p>
              </div>
            </div>

            <button className="gold-gradient text-white px-12 py-5 rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-all mt-8">
              Read Our Story
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}