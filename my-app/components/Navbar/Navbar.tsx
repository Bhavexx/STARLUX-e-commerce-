import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 glass border-b border-accent/10">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-3xl font-serif font-black tracking-tighter text-primary uppercase">
            STARLUX
          </h1>
          <span className="text-[10px] tracking-[4px] uppercase text-accent font-bold -mt-1 ml-0.5">
            Cosmetics
          </span>
        </div>

        <nav className="hidden md:flex gap-10 text-sm font-semibold tracking-wide uppercase text-primary/80">
          <Link href="/" className="hover:text-accent transition-colors">Home</Link>
          <a href="#" className="hover:text-accent transition-colors">Shop</a>
          <a href="#" className="hover:text-accent transition-colors">Our Story</a>
          <Link href="/contact" className="hover:text-accent transition-colors">Contact</Link>
        </nav>

        <button className="gold-gradient text-white px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest shadow-xl shadow-accent/20 hover:scale-105 transition-transform">
          Shop Now
        </button>
      </div>
    </header>
  )
}