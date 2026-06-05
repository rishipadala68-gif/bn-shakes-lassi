import { navLinks } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-charcoal/5 bg-charcoal text-cream">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-mango to-mango-dark text-lg">
                🥤
              </span>
              <div>
                <p className="font-display text-lg font-bold">BN Shakes</p>
                <p className="text-xs text-cream/60">& Lassi</p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              Premium lassi, shakes, juices & snacks — made fresh daily with
              real ingredients and served with a smile.
            </p>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-mango">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream/60 transition-colors hover:text-mango"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-mango">
              Opening Hours
            </p>
            <p className="mt-4 text-sm text-cream/60">
              Monday – Sunday
              <br />
              10:00 AM – 11:00 PM
            </p>
            <p className="mt-4 font-display text-2xl font-bold text-mango">
              Fresh. Cold. Delicious.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 sm:flex-row">
          <p className="text-xs text-cream/40">
            © {year} BN Shakes & Lassi. All rights reserved.
          </p>
          <p className="text-xs text-cream/40">
            Made with 🥭 love
          </p>
        </div>
      </div>
    </footer>
  );
}
