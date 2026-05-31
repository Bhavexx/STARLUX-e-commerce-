import Image from 'next/image'

export default function Products() {
  const products = [
    {
      name: 'Luxury Roll-on Deodorant',
      category: 'Fragrance',
      image: '/brand/deodorant.jpg',
      price: '$45.00',
      tag: 'Best Seller'
    },
    {
      name: 'Anti-Fizz Hair Serum',
      category: 'Hair Care',
      image: '/brand/serum.jpg',
      price: '$38.00',
      tag: 'New'
    },
    {
      name: 'Gray Hair Cover Up Balm',
      category: 'Styling',
      image: '/brand/balm.jpg',
      price: '$29.00',
      tag: 'Essential'
    },
    {
      name: 'Shikakai Premium Shampoo',
      category: 'Hair Care',
      image: '/brand/shampoo.jpg',
      price: '$32.00',
      tag: 'Natural'
    },
  ]

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-accent uppercase tracking-[4px] text-xs font-bold mb-4 block">
              Curated Selection
            </span>
            <h2 className="text-6xl font-serif text-primary leading-tight">
              The <span className="italic">Signature</span> <br />
              Collection
            </h2>
          </div>
          <button className="text-primary font-bold uppercase tracking-widest text-sm border-b-2 border-accent pb-2 hover:text-accent transition-colors">
            View All Products
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {products.map((product, index) => (
            <div
              key={index}
              className="group cursor-pointer"
            >
              <div className="relative h-[450px] rounded-[40px] overflow-hidden mb-8 bg-[#F8F9FA] border border-primary/5 shadow-sm group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-500">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {product.tag && (
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary shadow-lg">
                    {product.tag}
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <button className="w-full bg-white text-primary py-4 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-accent hover:text-white transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="space-y-2 px-2">
                <p className="text-[10px] uppercase tracking-[3px] text-accent font-bold">
                  {product.category}
                </p>
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-serif text-primary group-hover:text-accent transition-colors">
                    {product.name}
                  </h3>
                  <p className="font-bold text-primary">{product.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}