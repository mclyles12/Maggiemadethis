"use client"

import { useState } from "react"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

const products = [
  {
    id: 1,
    name: "BUTTERFLY MESH TOP",
    description: "vintage mesh with butterfly print",
    price: 48,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=600&fit=crop",
    tag: "BESTSELLER",
  },
  {
    id: 2,
    name: "ASYMMETRIC DENIM SKIRT",
    description: "handkerchief hem with star cutouts",
    price: 65,
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aeec?w=500&h=600&fit=crop",
    tag: null,
  },
  {
    id: 3,
    name: "FLORAL HALTER DRESS",
    description: "y2k floral print with tie back",
    price: 72,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&h=600&fit=crop",
    tag: "NEW",
  },
  {
    id: 4,
    name: "STRAWBERRY BABY TEE",
    description: "fitted crop with strawberry graphics",
    price: 38,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500&h=600&fit=crop",
    tag: null,
  },
  {
    id: 5,
    name: "SURF PRINT SARONG",
    description: "vintage tropical wrap skirt",
    price: 42,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=600&fit=crop",
    tag: null,
  },
  {
    id: 6,
    name: "DAISY CHAIN CARDIGAN",
    description: "crochet with daisy embroidery",
    price: 58,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&h=600&fit=crop",
    tag: "LIMITED",
  },
]

export function FeaturedProducts() {
  const [favorites, setFavorites] = useState<number[]>([])

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    )
  }

  return (
    <section id="shop" className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] text-muted-foreground mb-4">
            °☆♡°° shop the collection
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            NEW ARRIVALS
          </h2>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {products.map((product) => (
            <div key={product.id} className="group">
              {/* Image Container */}
              <div className="relative aspect-[3/4] bg-muted overflow-hidden mb-3 border border-foreground/5">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Tag */}
                {product.tag && (
                  <div className="absolute top-2 left-2 bg-foreground text-background px-2 py-0.5 text-[10px] tracking-widest">
                    {product.tag}
                  </div>
                )}

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-2 right-2 p-1.5 bg-background/80 backdrop-blur-sm hover:bg-background transition-colors"
                  aria-label="Add to favorites"
                >
                  <Heart
                    size={14}
                    className={
                      favorites.includes(product.id)
                        ? "fill-primary text-primary"
                        : "text-foreground"
                    }
                  />
                </button>

                {/* Quick Add - Shows on Hover */}
                <div className="absolute inset-x-0 bottom-0 p-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <Button className="w-full bg-foreground text-background hover:bg-foreground/90 text-[10px] tracking-widest h-10">
                    ADD TO BAG
                  </Button>
                </div>
              </div>

              {/* Product Info */}
              <div className="text-center">
                <h3 className="text-xs sm:text-sm font-medium tracking-wide mb-0.5">
                  {product.name}
                </h3>
                <p className="text-[10px] sm:text-xs text-muted-foreground mb-1">
                  {product.description}
                </p>
                <p className="text-xs sm:text-sm font-medium">${product.price}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            className="border-foreground text-foreground hover:bg-foreground hover:text-background px-8 h-11 text-xs tracking-widest"
          >
            VIEW ALL PIECES
          </Button>
        </div>
      </div>
    </section>
  )
}
