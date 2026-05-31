export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sophia Anderson',
      role: 'Fashion Blogger',
      text: 'The STARLUX hair serum is a game changer. My hair has never felt this smooth and looked this radiant. Truly a luxury experience.',
      stars: 5
    },
    {
      name: 'Marcus Chen',
      role: 'Lifestyle Influencer',
      text: 'I was skeptical about natural deodorants until I tried the STARLUX roll-on. It smells incredible and actually works all day.',
      stars: 5
    },
    {
      name: 'Elena Rodriguez',
      role: 'Yoga Instructor',
      text: 'The perfume miniature collection is my favorite gift to myself. Each scent is a masterpiece. I love the ethical approach of the brand.',
      stars: 5
    },
  ]

  return (
    <section className="py-32 bg-white overflow-hidden relative">
      {/* Decorative quotes graphic */}
      <div className="absolute top-0 right-0 text-[30rem] font-serif font-black text-primary/[0.02] leading-none select-none pointer-events-none -translate-y-1/4 translate-x-1/4">
        &ldquo;
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24 space-y-4">
          <span className="text-accent uppercase tracking-[4px] text-xs font-bold block">
            Testimonials
          </span>
          <h2 className="text-6xl font-serif text-primary leading-tight">
            Voices of <span className="italic">Excellence</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="p-12 rounded-[50px] bg-background border border-primary/5 shadow-2xl shadow-primary/5 space-y-8 relative group hover:bg-primary transition-colors duration-500"
            >
              <div className="flex gap-1 text-accent group-hover:text-white transition-colors">
                {[...Array(t.stars)].map((_, i) => (
                  <span key={i} className="text-xl">★</span>
                ))}
              </div>
              
              <p className="text-primary/70 italic text-lg leading-relaxed group-hover:text-white/80 transition-colors">
                &ldquo;{t.text}&rdquo;
              </p>
              
              <div className="pt-8 border-t border-primary/5 group-hover:border-white/10 transition-colors">
                <h4 className="text-xl font-serif text-primary group-hover:text-white transition-colors">
                  {t.name}
                </h4>
                <p className="text-xs uppercase tracking-widest text-accent font-bold mt-1">
                  {t.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}