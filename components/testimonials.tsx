"use client"

const testimonials = [
  {
    id: 1,
    text: "the mesh butterfly top is literally my favorite thing i own. i get compliments every single time i wear it",
    author: "sarah",
    location: "california",
  },
  {
    id: 2,
    text: "quality is amazing and it feels so special knowing someone actually made this by hand. obsessed forever",
    author: "emma",
    location: "florida",
  },
  {
    id: 3,
    text: "gives me major y2k nostalgia. my mom saw my skirt and said it looked like something from her high school days",
    author: "lily",
    location: "new york",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 sm:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] text-muted-foreground mb-4">
            what they&apos;re saying ♡
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            SUNSHINE CLUB
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-4 sm:gap-5 max-w-5xl mx-auto">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-background p-6 sm:p-8 border border-foreground/5"
            >
              <div className="text-lg sm:text-xl mb-4 text-primary">★★★★★</div>
              <p className="text-sm leading-relaxed mb-6 text-muted-foreground">
                &quot;{testimonial.text}&quot;
              </p>
              <div className="text-xs tracking-widest">
                <span className="font-medium">@{testimonial.author}</span>
                <span className="text-muted-foreground"> / {testimonial.location}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="text-center mt-12">
          <p className="text-xs tracking-[0.3em] text-muted-foreground">
            tag @maggiemadethis to be featured °☆♡°°
          </p>
        </div>
      </div>
    </section>
  )
}
