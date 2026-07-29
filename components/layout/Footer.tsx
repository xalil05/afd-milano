import Link from "next/link";

const footerLinks = {
  "AFD MILANO": [
    { href: "/a-propos", label: "Notre histoire" },
    { href: "/blog", label: "Journal" },
    { href: "/contact", label: "Contact" },
  ],
  "Service Client": [
    { href: "/guide-des-tailles", label: "Guide des tailles" },
    { href: "/livraison-retours", label: "Livraison & Retours" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Nous contacter" },
  ],
  Légal: [
    { href: "/mentions-legales", label: "Mentions légales" },
    { href: "/cgv", label: "CGV" },
    { href: "/politique-confidentialite", label: "Confidentialité" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-24">
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <Link href="/" className="text-xl font-bold tracking-tight">
            AFD MILANO
          </Link>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            Élégance italienne accessible. Des pièces intemporelles inspirées par le style milanais.
          </p>
        </div>

        {/* Links */}
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h4 className="font-semibold text-sm mb-4">{title}</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} AFD MILANO. Tous droits réservés.
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <span>🇫🇷 France</span>
            <span>€ EUR</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
