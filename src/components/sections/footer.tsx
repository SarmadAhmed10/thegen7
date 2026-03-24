"use client"

import { Globe, Mail, Link2, CircleDot, Camera } from "lucide-react"

const footerLinks = {
  navigation: [
    { name: "Home", href: "#hero" },
    { name: "Studio", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Services", href: "#services" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
  ],
  resources: [
    { name: "Blog", href: "#" },
    { name: "Case Studies", href: "#" },
    { name: "Careers", href: "#" },
  ],
  legal: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
  ],
}

const socials = [
  { name: "Instagram", icon: Camera, href: "#" },
  { name: "Twitter", icon: Globe, href: "#" },
  { name: "LinkedIn", icon: Link2, href: "#" },
  { name: "Dribbble", icon: CircleDot, href: "#" },
  { name: "Email", icon: Mail, href: "#" },
]

export function Footer() {
  return (
    <footer className="bg-neutral-950 text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#hero" className="inline-flex items-center gap-1 mb-6">
              <span className="text-2xl font-bold tracking-tighter text-white">
                THEGEN7
              </span>
              <span className="text-[8px] text-brand font-medium align-super">®</span>
            </a>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              Design-driven agency crafting brands and digital experiences for
              ambitious companies worldwide.
            </p>
            <p className="text-white/20 text-xs">© 2026 TheGen7. All rights reserved.</p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 hover:text-brand transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-6">
              Resources
            </h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 hover:text-brand transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-6 mt-8">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 hover:text-brand transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-6">
              Connect
            </h4>
            <div className="flex flex-wrap gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand/20 hover:text-brand transition-all"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">
            Crafted with precision by TheGen7 Studio
          </p>
          <p className="text-xs text-white/20">
            Chicago, USA &bull; Den Haag, Netherlands
          </p>
        </div>
      </div>
    </footer>
  )
}
