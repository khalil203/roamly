import { Link } from "react-router-dom";
import { HelpCircle } from "lucide-react";
import { useApp } from "../store/AppContext";
import { PageHero, Accordion } from "../components/ui";

export default function FAQ() {
  const { t } = useApp();
  const items = Array.from({ length: 10 }, (_, i) => ({
    q: (t.faqPage as Record<string, string>)[`q${i + 1}`],
    a: (t.faqPage as Record<string, string>)[`a${i + 1}`]
  }));

  return (
    <div>
      <PageHero eyebrow={t.faqPage.kicker} title={t.faqPage.title} sub={t.faqPage.subtitle}
        image={`${import.meta.env.BASE_URL}images/dest/phuket.webp`}
        crumbs={[{ label: t.nav.home, to: "/" }, { label: t.footer.faq }]} />
      <section className="container-x py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <Accordion items={items} />
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl bg-white p-6 text-center sm:flex-row sm:text-start">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold-3"><HelpCircle size={20} /></span>
              <div>
                <p className="text-sm font-bold text-navy">{t.contactPage.kicker}</p>
                <p className="text-xs text-slate-soft">{t.contactPage.subtitle}</p>
              </div>
            </div>
            <Link to="/contact" className="btn-navy btn-sm shrink-0">{t.nav.contact}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
