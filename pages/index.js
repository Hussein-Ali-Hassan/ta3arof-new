import Link from "next/link";
import { useRouter } from "next/router";

import Content from "./../components/Accordion";
import { t } from "../lib/i18n";

export default function Home() {
  const { locale } = useRouter();
  const s = t(locale);

  return (
    <div dir={s.dir} lang={locale} className="page">
      <div className="hero">
        <Link href="/" locale={s.switchTo}>
          <a className="lang-switch" lang={s.switchTo} aria-label={s.switchAria}>
            {s.switchLabel}
          </a>
        </Link>
        <h1>{s.title}</h1>
        <span>{s.intro}</span>
      </div>
      <main>
        <span style={{ display: "block", textAlign: "center" }}>{s.hint}</span>
        <Content key={locale} data={s.data} />
      </main>
    </div>
  );
}
