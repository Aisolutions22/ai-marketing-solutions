import { useState } from "react";
import { Menu, X, Languages, MessageCircle } from "lucide-react";
import logoAsset from "@/assets/ai-solutions-egypt.png.asset.json";
import { useLang } from "@/lib/lang";
import { scrollToId, whatsappUrl } from "@/lib/site";

const Header = () => {
  const { t, toggle } = useLang();
  const [open, setOpen] = useState(false);

  const links = [
    { id: "how", label: t.nav.how },
    { id: "calculator", label: t.nav.calculator },
    { id: "services", label: t.nav.services },
    { id: "faq", label: t.nav.faq },
  ];

  const go = (id: string) => {
    setOpen(false);
    // Wait for the mobile menu to close so the target position is final.
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex min-w-0 items-center gap-2 sm:gap-2.5"
        >
          <img src={logoAsset.url} alt="" width="40" height="40" className="h-10 w-10 shrink-0 rounded-lg bg-ink object-contain" />
          <span className="whitespace-nowrap text-start leading-tight" dir="ltr">
            <span className="block font-display text-xs font-bold sm:text-sm">AI Solutions Egypt</span>
            <span className="hidden text-[11px] text-muted-foreground min-[360px]:block">{t.nav.brandTag}</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <button key={l.id} type="button" onClick={() => go(l.id)} className="nav-link">
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" onClick={toggle} className="nav-link inline-flex items-center gap-1.5">
            <Languages className="h-4 w-4 max-[359px]:hidden" />
            {t.nav.other}
          </button>
          <a
            href={whatsappUrl(t.final.whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden !px-4 !py-2 text-sm md:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            {t.nav.cta}
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={t.nav.menu}
            className="rounded-lg p-2 lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background px-4 py-3 lg:hidden">
          {links.map((l) => (
            <button key={l.id} type="button" onClick={() => go(l.id)} className="nav-link block w-full !py-3 text-start">
              {l.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
