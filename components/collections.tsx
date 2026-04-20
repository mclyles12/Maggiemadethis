"use client"

import Link from "next/link"

const collections = [
  {
    id: 1,
    name: "BUTTERFLY ERA",
    description: "delicate wings and dreamy vibes",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=800&fit=crop",
    itemCount: 12,
  },
  {
    id: 2,
    name: "BEACH BABE",
    description: "surfer girl essentials",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=800&fit=crop",
    itemCount: 18,
  },
  {
    id: 3,
    name: "DAISY CHAIN",
    description: "florals and fairy core",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&h=800&fit=crop",
    itemCount: 15,
  },
]

export function Collections() {
  return (
    <section id="collections" className="py-20 sm:py-28 bg-muted/40">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] text-muted-foreground mb-4">
            shop by vibe ✿
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            COLLECTIONS
          </h2>
        </div>

        {/* Collections Grid */}
        <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={`#${collection.name.toLowerCase().replace(' ', '-')}`}
              className="group relative aspect-[3/4] overflow-hidden bg-muted"
            >
              {/* Background Image */}
              <img
                src={collection.image}
                alt={collection.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6 text-background">
                <p className="text-[10px] tracking-widest mb-1.5 opacity-70">
                  {collection.itemCount} pieces
                </p>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-1">
                  {collection.name}
                </h3>
                <p className="text-xs sm:text-sm opacity-70">
                  {collection.description}
                </p>
                
                {/* Arrow */}
                <div className="mt-3 flex items-center gap-2 text-[10px] tracking-widest opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  EXPLORE
                  <span className="text-base">→</span>
                </div>
              </div>

              {/* Border on Hover */}
              <div className="absolute inset-3 border border-background opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          ))}
        </div>

        {/* Decorative Text */}
        <div className="text-center mt-14">
          <p className="text-xs tracking-[0.3em] text-muted-foreground">
            °☆♡°° curated with love °☆♡°°
          </p>
        </div>
      </div>
    </section>
  )
}
