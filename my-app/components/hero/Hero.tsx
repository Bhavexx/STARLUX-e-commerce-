import Image from 'next/image'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-40 pb-12 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/2 -left-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full border border-accent/20">
            <span className="w-2 h-2 bg-accent rounded-full animate-ping" />
            <span className="text-accent uppercase tracking-[3px] text-[10px] font-bold">
              Pure • Premium • Personal
            </span>
          </div>

          <h1 className="text-7xl font-serif leading-[1.1] text-primary">
            Elevate Your <br />
            <span className="italic text-accent">Self-Care</span> Routine
          </h1>

          <p className="text-primary/70 leading-relaxed text-xl max-w-lg">
            Discover the art of luxury cosmetics with STARLUX. Our scientifically crafted formulas bring out your natural radiance with every application.
          </p>

          <div className="flex flex-wrap gap-5">
            <button className="gold-gradient text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest shadow-2xl shadow-accent/30 hover:scale-105 transition-all">
              Explore Collection
            </button>

            <button className="border-2 border-primary/10 text-primary px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-primary/5 transition-all">
              Our Vision
            </button>
          </div>

          <div className="pt-10 flex gap-12 border-t border-primary/5">
            <div>
              <p className="text-3xl font-serif text-primary">25k+</p>
              <p className="text-xs text-primary/50 uppercase tracking-widest mt-1">Happy Clients</p>
            </div>
            <div>
              <p className="text-3xl font-serif text-primary">100%</p>
              <p className="text-xs text-primary/50 uppercase tracking-widest mt-1">Natural Ingredients</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-accent/10 rounded-[50px] rotate-3 -z-10 scale-105 blur-sm" />
          <div className="relative h-[650px] w-full rounded-[50px] overflow-hidden shadow-2xl border-8 border-white">
            <Image
              src="/brand/perfume-set.jpg"
              alt="STARLUX Perfume Collection"
              fill
              className="object-cover hover:scale-110 transition-transform duration-1000"
              priority
            />
          </div>
          
          {/* Floating Badge */}
          <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-2xl flex items-center gap-4 border border-accent/10 animate-bounce">
            <div className="w-12 h-12 gold-gradient rounded-full flex items-center justify-center text-white font-bold">
              ★
            </div>
            <div>
              <p className="text-sm font-bold text-primary">Award Winning</p>
              <p className="text-[10px] text-primary/50 uppercase">Beauty Brand 2026</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}