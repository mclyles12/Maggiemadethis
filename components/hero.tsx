"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28">
      {/* Background Pattern - Halftone dots effect */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle, currentColor 1.5px, transparent 1.5px)`,
            backgroundSize: '16px 16px',
          }}
        />
      </div>

      {/* Decorative Elements - Matching mood board aesthetic */}
      <div className="absolute top-40 left-8 text-6xl opacity-20 rotate-12 hidden lg:block select-none">
        ✿
      </div>
      <div className="absolute bottom-40 right-16 text-5xl opacity-25 -rotate-6 hidden lg:block select-none text-primary">
        ★
      </div>
      <div className="absolute top-1/3 right-12 text-3xl opacity-20 hidden lg:block select-none">
        ♡
      </div>
      <div className="absolute bottom-1/3 left-16 text-4xl opacity-15 rotate-12 hidden lg:block select-none text-secondary">
        ☆
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        {/* Main Content */}
        <div className="max-w-3xl mx-auto">
          <p className="text-xs tracking-[0.3em] text-muted-foreground mb-8">
            y2k vintage surfer girl °☆♡°°
          </p>
          
          <h1 className="text-6xl sm:text-8xl md:text-9xl font-bold tracking-tighter mb-2 leading-[0.85]">
            MAGGIE
          </h1>
          <h1 className="text-6xl sm:text-8xl md:text-9xl font-bold tracking-tighter mb-6 leading-[0.85]">
            MADE THIS
          </h1>

          <p className="text-sm text-muted-foreground max-w-sm mx-auto mb-10 leading-relaxed">
            handmade vintage pieces for the dreamers, 
            the beach lovers, the butterfly chasers. 
            every piece tells a story.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button 
              asChild 
              className="bg-foreground text-background hover:bg-foreground/90 px-8 h-12 text-xs tracking-widest"
            >
              <Link href="#shop">SHOP NOW</Link>
            </Button>
            <Button 
              asChild 
              variant="outline"
              className="border-foreground text-foreground hover:bg-foreground hover:text-background px-8 h-12 text-xs tracking-widest"
            >
              <Link href="#collections">VIEW LOOKBOOK</Link>
            </Button>
          </div>
        </div>

        {/* Mood Board Collage Preview */}
        <div className="mt-20 relative">
          <div className="flex justify-center items-end gap-3 sm:gap-4 max-w-4xl mx-auto px-4">
            {/* Left Image */}
            <div className="w-28 h-36 sm:w-44 sm:h-56 bg-muted border border-foreground/10 -rotate-6 shadow-md overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=500&fit=crop"
                alt="beach vibes"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            
            {/* Center Image - Larger */}
            <div className="w-36 h-48 sm:w-52 sm:h-68 bg-muted border border-foreground/10 shadow-lg overflow-hidden z-10">
              <img 
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=600&fit=crop"
                alt="butterfly wings"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Right Image */}
            <div className="w-28 h-36 sm:w-44 sm:h-56 bg-muted border border-foreground/10 rotate-6 shadow-md overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=500&fit=crop"
                alt="daisies"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
          
          {/* Decorative sticker */}
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1.5 text-[10px] tracking-widest rotate-2 font-medium">
            NEW DROP ★
          </div>
        </div>
      </div>

      {/* Scrolling Marquee */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-foreground/10 bg-background overflow-hidden py-3">
        <div className="animate-marquee whitespace-nowrap flex">
          {[...Array(2)].map((_, i) => (
            <span key={i} className="text-[11px] tracking-[0.15em] text-muted-foreground">
              BUTTERFLIES ✿ DAISIES ✿ BEACH VIBES ✿ Y2K ✿ VINTAGE ✿ HANDMADE ✿ SURFER GIRL ✿ FAIRY CORE ✿ SUNSHINE ✿ ENDLESS SUMMER ✿ {" "}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
