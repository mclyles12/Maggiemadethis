"use client"

import Link from "next/link"
import { Instagram } from "lucide-react"

const footerLinks = {
  shop: [
    { label: "new arrivals", href: "#new" },
    { label: "best sellers", href: "#bestsellers" },
    { label: "all pieces", href: "#shop" },
    { label: "sale", href: "#sale" },
  ],
  help: [
    { label: "shipping info", href: "#shipping" },
    { label: "returns", href: "#returns" },
    { label: "sizing guide", href: "#sizing" },
    { label: "contact", href: "#contact" },
  ],
  about: [
    { label: "our story", href: "#about" },
    { label: "sustainability", href: "#sustainability" },
    { label: "press", href: "#press" },
  ],
}

export function Footer() {
  return (
    <footer id="contact" className="bg-background border-t border-foreground/10">
      <div className="container mx-auto px-4 py-14 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-base sm:text-lg font-bold tracking-tight mb-4">
              MAGGIE MADE THIS
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-5">
              handmade y2k vintage surfer girl clothing. 
              every piece is made with love in los angeles.
            </p>
            <Link 
              href="https://instagram.com" 
              target="_blank"
              className="inline-flex items-center gap-2 text-xs tracking-widest hover:text-primary transition-colors"
            >
              <Instagram size={14} />
              @MAGGIEMADETHIS
            </Link>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="text-xs font-medium tracking-widest mb-4">SHOP</h4>
            <ul className="space-y-2.5">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Links */}
          <div>
            <h4 className="text-xs font-medium tracking-widest mb-4">HELP</h4>
            <ul className="space-y-2.5">
              {footerLinks.help.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About Links */}
          <div>
            <h4 className="text-xs font-medium tracking-widest mb-4">ABOUT</h4>
            <ul className="space-y-2.5">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-foreground/5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-[10px] text-muted-foreground tracking-wide">
            © 2024 maggie made this. all rights reserved.
          </p>
          <p className="text-[10px] text-muted-foreground tracking-wide">
            made with ♡ in los angeles °☆♡°°
          </p>
        </div>
      </div>
    </footer>
  )
}
