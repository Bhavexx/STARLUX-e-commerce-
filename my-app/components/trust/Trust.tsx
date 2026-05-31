export default function Trust() {
  const features = [
    {
      title: 'Premium Quality',
      desc: 'Formulated with the highest grade ingredients for maximum efficacy.',
      icon: '✧'
    },
    {
      title: 'Luxury Design',
      desc: 'Elegant packaging that complements your vanity and lifestyle.',
      icon: '✦'
    },
    {
      title: 'Ethical Sourcing',
      desc: 'Sustainable practices and fair-trade partnerships worldwide.',
      icon: '❀'
    },
    {
      title: 'Clinical Results',
      desc: 'Scientifically proven formulas that deliver visible improvements.',
      icon: '⚛'
    },
  ]

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-10 rounded-[40px] bg-white border border-primary/5 shadow-xl shadow-primary/5 hover:shadow-accent/10 hover:-translate-y-2 transition-all duration-500"
            >
              <div className="w-16 h-16 gold-gradient rounded-2xl flex items-center justify-center text-white text-3xl mb-8 group-hover:rotate-12 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-serif text-primary mb-4">
                {feature.title}
              </h3>
              <p className="text-primary/60 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}