import Head from "next/head";
import { useEffect } from "react";
import { useRouter } from "next/router";

import "../styles/globals.css";
import { t } from "../lib/i18n";

function MyApp({ Component, pageProps }) {
  const { locale } = useRouter();
  // _document sets these on first load; keep them right after switching language in the page.
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = t(locale).dir;
  }, [locale]);

  return (
    <>
      <PageHead />
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;

function PageHead() {
  const { locale } = useRouter();
  const s = t(locale);
  return (
    <Head>
      <script async src="https://cdn.splitbee.io/sb.js"></script>
      <title>{s.title}</title>
      <meta property="og:title" content={s.title} />
      <meta property="og:description" content={s.description} />
      <link rel="alternate" hrefLang="ar" href="https://ta3arof.telickers.net/" />
      <link rel="alternate" hrefLang="en" href="https://ta3arof.telickers.net/en" />
    </Head>
  );
}
