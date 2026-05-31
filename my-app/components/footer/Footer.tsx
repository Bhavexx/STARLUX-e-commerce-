import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-5 gap-16 mb-24">
        <div className="lg:col-span-2 space-y-8">
          <div className="flex flex-col">
            <h2 className="text-4xl font-serif font-black tracking-tighter uppercase text-white">
              STARLUX
            </h2>
            <span className="text-xs tracking-[5px] uppercase text-accent font-bold mt-1">
              Cosmetics
            </span>
          </div>
          <p className="text-white/80 text-lg leading-relaxed max-w-sm">
            Defining the future of luxury beauty and wellness. Experience the essence of perfection with our curated collections.
          </p>
          <div className="flex gap-4">
            {['FB', 'IG', 'TW', 'LI'].map((social) => (
              <a key={social} href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-accent hover:border-accent transition-all text-white/80 hover:text-white">
                <span className="text-[10px] font-bold">{social}</span>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-accent mb-8">
            Shop
          </h3>
          <ul className="space-y-4 text-white/80">
            <li><a href="#" className="hover:text-white transition-colors">Skin Care</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Hair Care</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Fragrance</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Wellness</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Gift Sets</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-accent mb-8">
            Company
          </h3>
          <ul className="space-y-4 text-white/80">
            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-accent mb-8">
            Support
          </h3>
          <ul className="space-y-4 text-white/80">
            <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-white/30 text-[10px] font-bold uppercase tracking-widest">
        <p>© 2026 STARLUX COSMETICS. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Use</a>
          <a href="#" className="hover:text-white">Cookie Settings</a>
        </div>
      </div>
    </footer>
  )
}