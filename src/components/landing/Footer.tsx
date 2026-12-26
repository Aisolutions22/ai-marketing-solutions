import { Link } from "react-router-dom";
import { useLang } from "@/lib/lang";
import { COMPANY_URL, EMAIL, FACEBOOK_URL, PHONE_DISPLAY, PORTFOLIO_URL, whatsappUrl } from "@/lib/site";

const Footer = () => {
  const { t } = useLang();
  const f = t.footer;
  const link = "text-sm text-muted-foreground transition-colors hover:text-primary";

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display font-bold" dir="ltr">AI Solutions Egypt</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.about}</p>
        </div>
        <div>
          <p className="text-sm font-semibold">{f.links}</p>
          <ul className="mt-3 space-y-2">
            <li><a className={link} href={COMPANY_URL} target="_blank" rel="noopener noreferrer">{f.company}</a></li>
            <li><a className={link} href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">{f.portfolio}</a></li>
            <li><a className={link} href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">Facebook</a></li>
            <li><Link className={link} to="/blog/ecommerce-seo-automation">{f.guide}</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">{f.contact}</p>
          <ul className="mt-3 space-y-2">
            <li>
              <a className={link} href={whatsappUrl(t.final.whatsappText)} target="_blank" rel="noopener noreferrer">
                WhatsApp: <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>
            </li>
            <li><a className={link} href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-border px-4 pb-24 pt-5 text-center text-xs leading-relaxed text-muted-foreground md:pb-5">
        © 2026 AI Solutions Egypt. {f.note}
      </p>
    </footer>
  );
};

export default Footer;
