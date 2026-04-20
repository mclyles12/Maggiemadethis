"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
    }
  }

  return (
    <section className="py-20 sm:py-28 bg-foreground text-background">
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] opacity-50 mb-4">
            join the sunshine club °☆♡°°
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            BE THE FIRST TO KNOW
          </h2>
          <p className="text-sm opacity-50 mb-8 max-w-md mx-auto">
            get early access to new drops, exclusive discounts, 
            and behind-the-scenes peeks at what i&apos;m making
          </p>

          {isSubscribed ? (
            <div className="bg-background/10 p-6 sm:p-8">
              <div className="text-2xl mb-2">♡</div>
              <p className="text-xs sm:text-sm tracking-widest">
                YOU&apos;RE IN! check your inbox for a welcome gift
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-background/10 border-background/20 text-background placeholder:text-background/40 flex-1 h-11"
              />
              <Button 
                type="submit"
                className="bg-background text-foreground hover:bg-background/90 h-11 px-6 text-xs tracking-widest"
              >
                SUBSCRIBE
              </Button>
            </form>
          )}

          <p className="text-[10px] opacity-30 mt-6 tracking-wide">
            no spam, just good vibes and pretty clothes
          </p>
        </div>
      </div>
    </section>
  )
}
