import { getDictionary, locales, type Locale } from "@/i18n";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { Arsenal } from "@/components/Arsenal";
import { Projects } from "@/components/Projects";
import { Harnesses } from "@/components/Harnesses";
import { Connect } from "@/components/Connect";
import { Footer } from "@/components/Footer";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return (
    <>
      <Header locale={locale as Locale} dict={dict} />
      <main>
        <Hero dict={dict} locale={locale as Locale} />
        <Manifesto dict={dict} />
        <Arsenal dict={dict} />
        <Projects dict={dict} />
        <Harnesses dict={dict} />
        <Connect dict={dict} />
      </main>
      <Footer dict={dict} />
    </>
  );
}
