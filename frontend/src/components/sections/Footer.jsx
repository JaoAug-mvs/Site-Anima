import { Boxes, Instagram, Phone, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="relative border-t border-white/10 bg-[#080808] px-5 sm:px-8 pt-16 pb-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <a href="#top" className="inline-flex items-center gap-2">
              <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#FF6B00] to-[#00FF66]">
                <Boxes className="h-4 w-4 text-black" strokeWidth={2.5} />
              </span>
              <span className="font-[Unbounded] text-lg font-bold tracking-tight">
                Anima<span className="text-[#FF6B00]">Softwares</span>
              </span>
            </a>
            <p className="mt-5 text-sm text-gray-400 leading-relaxed max-w-md">
              A 3D software studio engineering high-performance real-time
              experiences, immersive XR products and custom 3D systems for
              ambitious brands worldwide.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com/animasoftwares"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:border-[#FF6B00]/40 hover:bg-white/5 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="tel:+5531999990000"
                data-testid="footer-phone"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:border-[#FF6B00]/40 hover:bg-white/5 transition-all"
                aria-label="Call"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/5531999990000"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-whatsapp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 hover:border-[#00FF66]/40 hover:bg-white/5 transition-all"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="text-xs uppercase tracking-[0.25em] text-gray-500 mb-4">
              Studio
            </div>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Av. Tecnológica, 1234</li>
              <li>Innovation District</li>
              <li>Belo Horizonte · MG · Brazil</li>
              <li className="text-gray-500 mt-3">Mon – Fri · 9 AM – 6 PM</li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="text-xs uppercase tracking-[0.25em] text-gray-500 mb-4">
              Navigate
            </div>
            <ul className="grid grid-cols-2 gap-2 text-sm text-gray-300">
              {[
                ["About", "#about"],
                ["Services", "#services"],
                ["Why Us", "#differentials"],
                ["Reviews", "#reviews"],
                ["Contact", "#contact"],
                ["Get a Quote", "#contact"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="hover:text-white transition-colors"
                    data-testid={`footer-link-${label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} AnimaSoftwares. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            Bringing ideas to life in 3D — Belo Horizonte, MG.
          </p>
        </div>
      </div>
    </footer>
  );
}
