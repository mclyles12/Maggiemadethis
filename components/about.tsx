"use client"

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-6xl mx-auto">
          {/* Image Collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3">
                <div className="aspect-square bg-muted border border-foreground/5 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1523359346063-d879354c0ea5?w=400&h=400&fit=crop"
                    alt="vintage fabric"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/5] bg-muted border border-foreground/5 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=500&fit=crop"
                    alt="butterfly wings"
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
              </div>
              <div className="space-y-3 pt-6">
                <div className="aspect-[4/5] bg-muted border border-foreground/5 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=500&fit=crop"
                    alt="wildflowers"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square bg-muted border border-foreground/5 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=400&fit=crop"
                    alt="ocean waves"
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
              </div>
            </div>

            {/* Decorative Sticker */}
            <div className="absolute -bottom-3 -right-2 sm:-right-3 bg-secondary text-secondary-foreground px-3 py-1.5 text-[10px] tracking-widest rotate-6 font-medium">
              HANDMADE ✿
            </div>
          </div>

          {/* Text Content */}
          <div>
            <p className="text-xs tracking-[0.3em] text-muted-foreground mb-4">
              the story behind the stitches
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
              HI, I&apos;M MAGGIE
            </h2>
            
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                i started this brand in my bedroom with a sewing machine, a pile of vintage fabrics, 
                and way too many early 2000s fashion magazines. every piece here is handmade by me 
                with so much love.
              </p>
              <p>
                growing up, i was obsessed with the y2k aesthetic - the butterfly clips, 
                the low rise everything, the surf brand graphics. now i get to bring that 
                nostalgia back to life, one piece at a time.
              </p>
              <p>
                i source vintage fabrics, upcycle thrift finds, and create pieces that feel like 
                they belong in a 2003 delia&apos;s catalog. if you remember flipping through those 
                pages and dreaming, these are for you.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-3 gap-3 mt-8 pt-8 border-t border-foreground/10">
              <div className="text-center">
                <div className="text-xl sm:text-2xl mb-1.5">✿</div>
                <p className="text-[10px] tracking-widest">HANDMADE</p>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl mb-1.5">♻</div>
                <p className="text-[10px] tracking-widest">UPCYCLED</p>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl mb-1.5">♡</div>
                <p className="text-[10px] tracking-widest">WITH LOVE</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
